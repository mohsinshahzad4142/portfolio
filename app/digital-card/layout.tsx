import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Mohsin Shahzad | Digital Contact Card",
  description:
    "View Mohsin Shahzad's digital contact card with professional information, portfolio, resume, and direct contact links.",
  alternates: {
    canonical: "/card",
  },
});

export default function DigitalCardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
