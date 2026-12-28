import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

export { COOKIE_NAME, SESSION_DURATION_SECONDS };

export function getAdminEmail(): string {
  const email = (process.env.ADMIN_EMAIL || process.env.NEXT_PUBLIC_ADMIN_EMAIL || "")
    .trim()
    .toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("ADMIN_EMAIL is not configured with a valid address.");
  }

  return email;
}

function getSessionSecret(): Buffer {
  const configuredSecret = process.env.ADMIN_SESSION_SECRET;
  if (configuredSecret) {
    if (configuredSecret.length < 32) {
      throw new Error("ADMIN_SESSION_SECRET must contain at least 32 characters.");
    }
    return createHash("sha256").update(configuredSecret).digest();
  }

  const firebasePrivateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!firebasePrivateKey) {
    throw new Error("Firebase signing credentials are required for admin sessions.");
  }

  return createHmac("sha256", firebasePrivateKey)
    .update("portfolio-admin-session-v1")
    .digest();
}

function sign(payload: string): string {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("hex");
}

export function createAdminSessionToken(email: string): string {
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail !== getAdminEmail()) {
    throw new Error("This account is not authorized for administration.");
  }

  const issuedAt = Math.floor(Date.now() / 1000);
  const encodedEmail = Buffer.from(normalizedEmail).toString("base64url");
  const payload = `${issuedAt}.${encodedEmail}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminSessionToken(token?: string): boolean {
  if (!token) return false;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;

    const [issuedAtValue, encodedEmail, suppliedSignature] = parts;
    if (
      !/^\d+$/.test(issuedAtValue) ||
      !/^[A-Za-z0-9_-]+$/.test(encodedEmail) ||
      !/^[a-f0-9]{64}$/i.test(suppliedSignature)
    ) {
      return false;
    }

    const issuedAt = Number(issuedAtValue);
    const now = Math.floor(Date.now() / 1000);
    if (
      !Number.isSafeInteger(issuedAt) ||
      issuedAt > now + 60 ||
      now - issuedAt > SESSION_DURATION_SECONDS
    ) {
      return false;
    }

    const email = Buffer.from(encodedEmail, "base64url").toString("utf8");
    if (email !== getAdminEmail()) return false;

    const payload = `${issuedAtValue}.${encodedEmail}`;
    const expectedSignature = Buffer.from(sign(payload), "hex");
    const actualSignature = Buffer.from(suppliedSignature, "hex");

    return (
      actualSignature.length === expectedSignature.length &&
      timingSafeEqual(actualSignature, expectedSignature)
    );
  } catch {
    return false;
  }
}
