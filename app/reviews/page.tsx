import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { getApprovedReviews } from "@/lib/publicReviews";
import ReviewsClient from "./ReviewsClient";

export const dynamic = "force-dynamic";

const title = "Client Reviews & Testimonials | Mohsin Shahzad";
const description = "Read approved client feedback about web development projects and professional collaboration with Muhammad Mohsin Shahzad.";

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await getApprovedReviews();
  if (!reviews?.length) {
    return {
      title,
      description,
      alternates: { canonical: "https://mohsinshahzad.vercel.app/reviews" },
      robots: { index: false, follow: true },
    };
  }

  return createSeoMetadata({ title, description, path: "/reviews" });
}

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews();

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Client Reviews", url: "https://mohsinshahzad.vercel.app/reviews" },
      ]} />
      <ReviewsClient initialReviews={reviews ?? []} loadError={reviews === null} />
    </>
  );
}
