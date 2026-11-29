import { NextResponse } from "next/server";
import { getPublishedBlogs } from "@/lib/publicBlogs";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const blogs = await getPublishedBlogs();

    return NextResponse.json(
      { blogs },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("Public blog API error:", error);

    return NextResponse.json(
      { error: "Unable to load published articles." },
      { status: 500 }
    );
  }
}