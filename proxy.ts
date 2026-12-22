import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin-auth";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  if (pathname === "/admin") return NextResponse.next();

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(token)) return NextResponse.next();

  return NextResponse.redirect(new URL("/admin", request.url));
}

export const config = {
  matcher: ["/admin/:path*"],
};
