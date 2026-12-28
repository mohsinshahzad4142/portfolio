import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Consultation Booking | Mohsin Shahzad",
  description:
    "Manage appointment details and consultation scheduling for prospective web development, SaaS, and AI projects.",
  path: "/book",
  index: false,
});

export default function BookLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
