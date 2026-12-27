import "server-only";

import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { adminDb } from "@/lib/firebase-admin";

type RateLimitOptions = {
  headers: Headers;
  scope: string;
  limit: number;
  windowMs: number;
};

type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

function getSigningKey(): string {
  const configuredSecret = process.env.ADMIN_SESSION_SECRET;
  if (configuredSecret) {
    if (configuredSecret.length < 32) {
      throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
    }
    return configuredSecret;
  }

  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!privateKey) {
    throw new Error("A server-side signing secret is required for rate limiting.");
  }
  return privateKey;
}

function getClientAddress(headers: Headers): string {
  const realAddress = headers.get("x-real-ip")?.trim();
  if (realAddress && isIP(realAddress) !== 0) return realAddress;

  const forwardedFor = headers.get("x-forwarded-for") || "";
  const addresses = forwardedFor
    .split(",")
    .map((address) => address.trim())
    .filter((address) => isIP(address) !== 0);

  return addresses.at(-1) || "unknown";
}

function getRateLimitDocumentId(scope: string, address: string): string {
  return createHmac("sha256", getSigningKey())
    .update(`portfolio-rate-limit-v1:${scope}:${address}`)
    .digest("hex");
}

export async function checkRateLimit({
  headers,
  scope,
  limit,
  windowMs,
}: RateLimitOptions): Promise<RateLimitResult> {
  if (!/^[a-z0-9-]{1,60}$/.test(scope) || limit < 1 || windowMs < 1) {
    throw new Error("Invalid rate limit policy.");
  }

  const now = Date.now();
  const address = getClientAddress(headers);
  const documentId = getRateLimitDocumentId(scope, address);
  const reference = adminDb.collection("rateLimits").doc(documentId);

  return adminDb.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(reference);
    const data = snapshot.data();
    const windowStartedAt =
      typeof data?.windowStartedAt === "number" ? data.windowStartedAt : 0;
    const count = typeof data?.count === "number" ? data.count : 0;

    if (
      !snapshot.exists ||
      !Number.isSafeInteger(windowStartedAt) ||
      now < windowStartedAt ||
      now - windowStartedAt >= windowMs
    ) {
      transaction.set(reference, { windowStartedAt: now, count: 1 });
      return { allowed: true, retryAfterSeconds: 0 };
    }

    if (count >= limit) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((windowStartedAt + windowMs - now) / 1_000)
        ),
      };
    }

    transaction.update(reference, { count: count + 1 });
    return { allowed: true, retryAfterSeconds: 0 };
  });
}
