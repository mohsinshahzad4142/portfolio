import {
  createHash,
  createHmac,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";
import { getPublicProjects } from "@/lib/publicProjects";
import {
  ENGAGEMENT_TARGET_IDS,
  isValidEngagementTarget,
} from "@/lib/engagement";

export const dynamic = "force-dynamic";
async function getAllowedEngagementTargets(): Promise<Set<string>> {
  const projects = await getPublicProjects();

  const dynamicTargets = projects.flatMap((project) => [
    project.slug,
    project.id,
  ]);

  return new Set(
    [...ENGAGEMENT_TARGET_IDS, ...dynamicTargets]
      .filter(isValidEngagementTarget)
  );
}

const COOKIE_NAME = "portfolio_visitor";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const VIEW_COOLDOWN_MS = 24 * 60 * 60 * 1000;

function getVisitorSigningKey(): Buffer {
  const configuredSecret = process.env.ADMIN_SESSION_SECRET;
  if (configuredSecret) {
    if (configuredSecret.length < 32) {
      throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
    }
    return createHmac("sha256", configuredSecret)
      .update("portfolio-engagement-visitor-v1")
      .digest();
  }

  const firebasePrivateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!firebasePrivateKey) {
    throw new Error("Firebase signing credentials are required for visitor cookies.");
  }

  return createHmac("sha256", firebasePrivateKey)
    .update("portfolio-engagement-visitor-v1")
    .digest();
}

function signVisitorPayload(payload: string): string {
  return createHmac("sha256", getVisitorSigningKey())
    .update(payload)
    .digest("hex");
}

function createVisitorToken(): string {
  const visitorId = randomUUID();
  const issuedAt = Math.floor(Date.now() / 1_000);
  const payload = `${visitorId}.${issuedAt}`;
  return `${payload}.${signVisitorPayload(payload)}`;
}

function isValidVisitorToken(token: string): boolean {
  const [visitorId, issuedAtValue, suppliedSignature, extraPart] = token.split(".");
  if (
    extraPart !== undefined ||
    !visitorId ||
    !issuedAtValue ||
    !suppliedSignature ||
    !/^[a-f0-9-]{36}$/i.test(visitorId) ||
    !/^\d{10}$/.test(issuedAtValue) ||
    !/^[a-f0-9]{64}$/i.test(suppliedSignature)
  ) {
    return false;
  }

  const issuedAt = Number(issuedAtValue);
  const now = Math.floor(Date.now() / 1_000);
  if (
    !Number.isSafeInteger(issuedAt) ||
    issuedAt > now + 60 ||
    now - issuedAt > COOKIE_MAX_AGE
  ) {
    return false;
  }

  try {
    const payload = `${visitorId}.${issuedAtValue}`;
    const expected = Buffer.from(signVisitorPayload(payload), "hex");
    const supplied = Buffer.from(suppliedSignature, "hex");
    return supplied.length === expected.length && timingSafeEqual(supplied, expected);
  } catch {
    return false;
  }
}

function getVisitorToken(request: NextRequest) {
  const existing = request.cookies.get(COOKIE_NAME)?.value;

  if (existing && isValidVisitorToken(existing)) {
    return { token: existing, isNew: false };
  }

  return { token: createVisitorToken(), isNew: true };
}

function hashVisitor(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function jsonResponse(
  data: Record<string, unknown>,
  visitorToken: string,
  status = 200,
  isNewVisitor = false
) {
  const response = NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

  if (isNewVisitor) {
    response.cookies.set(COOKIE_NAME, visitorToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    });
  }

  return response;
}

type StoredStats = { views: number | null; likes: number | null };

function toStoredCount(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return null;
  }

  return Math.floor(value);
}

async function readStoredStats(target: string): Promise<StoredStats> {
  const snapshot = await adminDb.collection("engagementStats").doc(target).get();

  if (!snapshot.exists) {
    return { views: null, likes: null };
  }

  const data = snapshot.data() ?? {};

  return {
    views: toStoredCount(data.views),
    likes: toStoredCount(data.likes),
  };
}

export async function GET(request: NextRequest) {
  try {
    const rawTargets = request.nextUrl.searchParams.get("targets") || "";
    const targets = [...new Set(rawTargets.split(",").filter(Boolean))];

    if (
      targets.length === 0 ||
      targets.length > 30 ||
      !targets.every(isValidEngagementTarget)
    ) {
      return NextResponse.json(
        { error: "Invalid engagement targets." },
        { status: 400 }
      );
    }

    const allowedTargets = await getAllowedEngagementTargets();

    if (!targets.every((target) => allowedTargets.has(target))) {
      return NextResponse.json(
        { error: "Unknown engagement target." },
        { status: 400 }
      );
    }

    const visitor = getVisitorToken(request);
    const visitorHash = hashVisitor(visitor.token);

    const stats: Record<string, StoredStats> = {};
    const liked: Record<string, boolean> = {};

    for (const target of targets) {
      const [currentStats, visitorSnapshot] = await Promise.all([
        readStoredStats(target),
        adminDb
          .collection("engagementVisitors")
          .doc(`${visitorHash}_${target}`)
          .get(),
      ]);

      stats[target] = currentStats;
      liked[target] = visitorSnapshot.data()?.liked === true;
    }

    return jsonResponse(
      { stats, liked },
      visitor.token,
      200,
      visitor.isNew
    );
  } catch (error) {
    console.error(
      "[engagement] Failed to load engagement statistics:",
      error instanceof Error ? error.message : error
    );

    return NextResponse.json(
      { error: "Unable to load engagement statistics." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    const action = body?.action;
    const target = body?.target;

    if (
      !isValidEngagementTarget(target) ||
      !["view", "like", "toggleLike"].includes(action) ||
      (action === "toggleLike" && target !== "portfolio-site")
    ) {
      return NextResponse.json(
        { error: "Invalid engagement request." },
        { status: 400 }
      );
    }


    const allowedTargets = await getAllowedEngagementTargets();

    if (!allowedTargets.has(target)) {
      return NextResponse.json(
        { error: "Unknown engagement target." },
        { status: 400 }
      );
    }

    const visitor = getVisitorToken(request);
    const visitorHash = hashVisitor(visitor.token);

    const statsRef = adminDb.collection("engagementStats").doc(target);
    const visitorRef = adminDb
      .collection("engagementVisitors")
      .doc(`${visitorHash}_${target}`);

    const result = await adminDb.runTransaction(async (transaction) => {
      const statsSnapshot = await transaction.get(statsRef);
      const visitorSnapshot = await transaction.get(visitorRef);

      const currentStats = statsSnapshot.exists ? statsSnapshot.data()! : {};

      const visitorData = visitorSnapshot.data() || {};

      let views = toStoredCount(currentStats.views) ?? 0;
      let likes = toStoredCount(currentStats.likes) ?? 0;
      let liked = visitorData.liked === true;

      const visitorUpdate: Record<string, unknown> = {
        updatedAt: FieldValue.serverTimestamp(),
      };

      if (action === "view") {
        const lastViewedAt =
          typeof visitorData.lastViewedAt?.toMillis === "function"
            ? visitorData.lastViewedAt.toMillis()
            : 0;

        const canCountView =
          !lastViewedAt || Date.now() - lastViewedAt >= VIEW_COOLDOWN_MS;

        if (canCountView) {
          views += 1;
          visitorUpdate.lastViewedAt = FieldValue.serverTimestamp();
        }
      }

      if (action === "like" && !liked) {
        likes += 1;
        liked = true;
        visitorUpdate.liked = true;
      }

      if (action === "toggleLike") {
        liked = !liked;
        likes = Math.max(0, likes + (liked ? 1 : -1));
        visitorUpdate.liked = liked;
      }

      transaction.set(
        statsRef,
        {
          views,
          likes,
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      transaction.set(visitorRef, visitorUpdate, { merge: true });

      return { views, likes, liked };
    });

    return jsonResponse(
      { success: true, stats: result },
      visitor.token,
      200,
      visitor.isNew
    );
  } catch (error) {
    console.error(
      "[engagement] Failed to update engagement:",
      error instanceof Error ? error.message : error
    );

    return NextResponse.json(
      { error: "Unable to update engagement." },
      { status: 500 }
    );
  }
}
