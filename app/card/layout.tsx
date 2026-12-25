import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Mohsin Shahzad | Digital Business Card",
  description:
    "Connect with Mohsin Shahzad through his digital business card. Explore his web development portfolio, professional profiles, contact details, and resume.",
  alternates: {
    canonical: "/card",
  },
});

export default function CardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
