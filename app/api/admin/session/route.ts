import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  return NextResponse.json(
    { authenticated: verifyAdminSessionToken(token) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
