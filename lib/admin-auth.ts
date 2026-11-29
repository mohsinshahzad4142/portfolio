import "server-only";

import { createHmac, createHash, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

export { COOKIE_NAME, SESSION_DURATION_SECONDS };

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET is missing or too short.");
  }

  return secret;
}

export function verifyAdminPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected || !input) return false;

  const inputHash = createHash("sha256").update(input).digest();
  const expectedHash = createHash("sha256").update(expected).digest();

  return timingSafeEqual(inputHash, expectedHash);
}

export function createAdminSessionToken(): string {
  const issuedAt = Math.floor(Date.now() / 1000);
  const payload = String(issuedAt);

  const signature = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");

  return `${payload}.${signature}`;
}

export function verifyAdminSessionToken(token?: string): boolean {
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payload, suppliedSignature] = parts;

  if (!/^\d+$/.test(payload) || !/^[a-f0-9]{64}$/i.test(suppliedSignature)) {
    return false;
  }

  const issuedAt = Number(payload);
  const now = Math.floor(Date.now() / 1000);

  if (
    !Number.isSafeInteger(issuedAt) ||
    issuedAt > now + 60 ||
    now - issuedAt > SESSION_DURATION_SECONDS
  ) {
    return false;
  }

  try {
    const expectedSignature = createHmac("sha256", getSessionSecret())
      .update(payload)
      .digest();

    const actualSignature = Buffer.from(suppliedSignature, "hex");

    return (
      actualSignature.length === expectedSignature.length &&
      timingSafeEqual(actualSignature, expectedSignature)
    );
  } catch {
    return false;
  }
}
