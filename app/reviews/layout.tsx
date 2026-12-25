import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Client Reviews & Testimonials | Mohsin Shahzad",
  description:
    "Read client feedback and testimonials about web development, WordPress, SaaS, and AI application projects by Mohsin Shahzad.",
  alternates: {
    canonical: "/reviews",
  },
});

export default function ReviewsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}