import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mohsin Shahzad | Digital Contact Card",
  description:
    "View Mohsin Shahzad's digital contact card with professional information, portfolio, resume, and direct contact links.",
  alternates: {
    canonical: "/digital-card",
  },
  robots: { index: false, follow: true },
};

export default function DigitalCardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
