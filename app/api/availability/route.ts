import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase-admin";

export const dynamic = "force-dynamic";
const DEFAULT_AVAILABILITY = { available: true, label: "Available for new projects" };

export async function GET() {
  try {
    const snapshot = await adminDb.collection("site_settings").doc("availability").get();
    const data = snapshot.data();
    const availability = {
      available: typeof data?.available === "boolean" ? data.available : DEFAULT_AVAILABILITY.available,
      label: typeof data?.label === "string" && data.label.trim()
        ? data.label.trim().slice(0, 80)
        : DEFAULT_AVAILABILITY.label,
    };

    return NextResponse.json(availability, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    });
  } catch {
    return NextResponse.json(DEFAULT_AVAILABILITY, {
      headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" },
    });
  }
}
