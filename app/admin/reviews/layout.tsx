import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Review Moderation",
  description: "Moderate client reviews shown on the portfolio website.",
  robots: { index: false, follow: false },
};

export default function AdminReviewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
