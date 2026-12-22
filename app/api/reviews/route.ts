import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase-admin";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const snapshot = await adminDb
      .collection("reviews")
      .where("approved", "==", true)
      .get();

    const reviews = snapshot.docs.map((document) => {
      const data = document.data();

      return {
        id: document.id,
        author:
          typeof data.name === "string"
            ? data.name
            : typeof data.author === "string"
              ? data.author
              : typeof data.clientName === "string"
                ? data.clientName
                : typeof data.fullName === "string"
                  ? data.fullName
                  : "",
        comment: typeof data.comment === "string" ? data.comment : "",
        platform: typeof data.platform === "string" ? data.platform : "",
        rating: typeof data.rating === "number" ? data.rating : 0,
        verified: data.verified === true,
      };
    });

    return NextResponse.json(
      { reviews },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("Public reviews API error:", error);

    return NextResponse.json(
      { error: "Unable to load client reviews." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const rateLimit = await checkRateLimit({
      headers: request.headers,
      scope: "review-submit",
      limit: 3,
      windowMs: 60 * 60 * 1_000,
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many review submissions. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();

    // Honeypot field for basic automated-spam protection.
    if (typeof body?.honeypot === "string" && body.honeypot.trim()) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const author = typeof body?.author === "string" ? body.author.trim() : "";
    const comment = typeof body?.comment === "string" ? body.comment.trim() : "";
    const platform = typeof body?.platform === "string" ? body.platform.trim() : "";
    const rating = body?.rating;

    if (!author || !comment || !platform || !Number.isInteger(rating)) {
      return NextResponse.json(
        { error: "Name, platform, rating and feedback are required." },
        { status: 400 }
      );
    }

    if (
      author.length > 100 ||
      comment.length < 5 ||
      comment.length > 2000 ||
      platform.length > 60 ||
      rating < 1 ||
      rating > 5
    ) {
      return NextResponse.json(
        { error: "Please check the length of your details and rating." },
        { status: 400 }
      );
    }

    const document = await adminDb.collection("reviews").add({
      name: author,
      author,
      comment,
      platform,
      rating,
      approved: false,
      verified: false,
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your feedback has been submitted for review.",
        id: document.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Review submission error:", error);

    return NextResponse.json(
      { error: "Unable to submit your feedback. Please try again." },
      { status: 500 }
    );
  }
}
