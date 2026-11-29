import { NextResponse } from "next/server";
import { getPublicProjects } from "@/lib/publicProjects";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const projects = await getPublicProjects();

    return NextResponse.json(
      { projects },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("Public projects API error:", error);

    return NextResponse.json(
      { error: "Unable to load projects." },
      { status: 500 }
    );
  }
}
