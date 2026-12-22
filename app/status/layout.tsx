import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Infrastructure Status Center | Mohsin Shahzad",
  description:
    "Check current availability and operational status for Muhammad Mohsin Shahzad's portfolio services.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/status" },
  robots: {
    index: false,
    follow: true,
  },
};

export default function StatusLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
