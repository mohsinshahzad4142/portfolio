import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Digital Business Card | Muhammad Mohsin Shahzad",
  description: "Save Muhammad Mohsin Shahzad's contact details: digital business card with QR sharing, portfolio links, email and a one-tap CV download.",
  path: "/card",
  index: false,
});

export default function CardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
