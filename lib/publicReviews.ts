import "server-only";
import { adminDb } from "@/lib/firebase-admin";

export type PublicReview = {
  id: string;
  author: string;
  comment: string;
  platform: string;
  rating: number;
  verified: boolean;
};

export async function getApprovedReviews(): Promise<PublicReview[] | null> {
  try {
    const snapshot = await adminDb
      .collection("reviews")
      .where("approved", "==", true)
      .get();

    return snapshot.docs.map((document) => {
      const data = document.data();
      return {
        id: document.id,
        author: typeof data.name === "string"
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
  } catch (error) {
    console.error(
      "[reviews] Firestore reviews could not be loaded:",
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
