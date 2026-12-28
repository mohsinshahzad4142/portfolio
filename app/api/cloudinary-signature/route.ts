import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  COOKIE_NAME,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPLOAD_FOLDERS = {
  blog: "portfolio/blog",
  projects: "portfolio/projects",
} as const;

type UploadFolder = keyof typeof UPLOAD_FOLDERS;

function getFolder(value: unknown): UploadFolder | null {
  return value === "blog" || value === "projects" ? value : null;
}

function getConfig() {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const uploadPreset = process.env.CLOUDINARY_SIGNED_UPLOAD_PRESET?.trim();

  if (!cloudName || !apiKey || !apiSecret || !uploadPreset) return null;

  return { cloudName, apiKey, apiSecret, uploadPreset };
}

function isAdmin(request: NextRequest) {
  return verifyAdminSessionToken(request.cookies.get(COOKIE_NAME)?.value);
}

function jsonError(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } }
  );
}

function hasSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === request.nextUrl.origin;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  if (!isAdmin(request)) return jsonError("Admin sign-in required.", 401);

  const folder = getFolder(request.nextUrl.searchParams.get("folder"));
  if (!folder) return jsonError("Invalid upload destination.", 400);

  const config = getConfig();
  if (!config) {
    return jsonError(
      "Signed Cloudinary uploads need the API key, API secret, and signed upload preset configured.",
      503
    );
  }

  return NextResponse.json(
    {
      cloudName: config.cloudName,
      apiKey: config.apiKey,
      uploadPreset: config.uploadPreset,
      folder: UPLOAD_FOLDERS[folder],
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) return jsonError("Admin sign-in required.", 401);
  if (!hasSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const config = getConfig();
  if (!config) {
    return jsonError(
      "Signed Cloudinary uploads need the API key, API secret, and signed upload preset configured.",
      503
    );
  }

  const bodyText = await request.text();
  if (Buffer.byteLength(bodyText, "utf8") > 4_096) {
    return jsonError("Request is too large.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonError("Invalid signature request.", 400);
  }

  const record = body as Record<string, unknown>;
  const folder = getFolder(record.folder);
  const params = record.paramsToSign;
  if (!folder || !params || typeof params !== "object" || Array.isArray(params)) {
    return jsonError("Invalid signature request.", 400);
  }

  const uploadParams = params as Record<string, unknown>;
  const allowedKeys = ["folder", "timestamp", "upload_preset"];
  if (
    Object.keys(uploadParams).length !== allowedKeys.length ||
    Object.keys(uploadParams).some((key) => !allowedKeys.includes(key))
  ) {
    return jsonError("Unsupported upload parameters.", 400);
  }

  const timestamp = String(uploadParams.timestamp ?? "");
  const timestampNumber = Number(timestamp);
  const now = Math.floor(Date.now() / 1_000);
  if (
    !/^\d{10}$/.test(timestamp) ||
    !Number.isSafeInteger(timestampNumber) ||
    Math.abs(now - timestampNumber) > 60 * 60
  ) {
    return jsonError("Upload signature timestamp is invalid or expired.", 400);
  }

  if (
    uploadParams.folder !== UPLOAD_FOLDERS[folder] ||
    uploadParams.upload_preset !== config.uploadPreset
  ) {
    return jsonError("Upload destination is not allowed.", 400);
  }

  const canonicalParams = {
    folder: UPLOAD_FOLDERS[folder],
    timestamp,
    upload_preset: config.uploadPreset,
  };
  const stringToSign = Object.keys(canonicalParams)
    .sort()
    .map((key) => `${key}=${canonicalParams[key as keyof typeof canonicalParams]}`)
    .join("&");
  const signature = createHash("sha1")
    .update(`${stringToSign}${config.apiSecret}`)
    .digest("hex");

  return NextResponse.json(
    { signature },
    { headers: { "Cache-Control": "no-store" } }
  );
}
