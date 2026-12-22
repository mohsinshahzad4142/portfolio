import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase-admin";
import {
  COOKIE_NAME,
  SESSION_DURATION_SECONDS,
  createAdminSessionToken,
  getAdminEmail,
} from "@/lib/admin-auth";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const FIREBASE_SIGN_IN_URL = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword";

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (!origin || origin !== new URL(request.url).origin) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 8192) {
      return NextResponse.json(
        { success: false, error: "Invalid sign-in request." },
        { status: 413, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rateLimit = await checkRateLimit({
      headers: request.headers,
      scope: "admin-login",
      limit: 5,
      windowMs: 15 * 60 * 1_000,
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: "Too many sign-in attempts. Try again later." },
        {
          status: 429,
          headers: {
            "Cache-Control": "no-store",
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const allowedEmail = getAdminEmail();

    if (
      email !== allowedEmail ||
      !email ||
      email.length > 254 ||
      !password ||
      password.length > 1024
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid account or password." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "Authentication is not configured." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    const firebaseResponse = await fetch(`${FIREBASE_SIGN_IN_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!firebaseResponse.ok) {
      return NextResponse.json(
        { success: false, error: "Invalid account or password." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const firebasePayload = await firebaseResponse.json();
    const idToken = typeof firebasePayload?.idToken === "string" ? firebasePayload.idToken : "";
    if (!idToken) {
      return NextResponse.json(
        { success: false, error: "Invalid account or password." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const decodedToken = await adminAuth.verifyIdToken(idToken, true);
    if (
      typeof decodedToken.email !== "string" ||
      decodedToken.email.trim().toLowerCase() !== allowedEmail ||
      decodedToken.email_verified !== true
    ) {
      return NextResponse.json(
        { success: false, error: "Use the verified administrator account." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const token = createAdminSessionToken(decodedToken.email);
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_DURATION_SECONDS,
    });

    return NextResponse.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Authentication service is unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
