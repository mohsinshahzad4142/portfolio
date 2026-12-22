import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultation Booking | Mohsin Shahzad",
  description:
    "Manage appointment details and consultation scheduling for prospective web development, SaaS, and AI projects.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/book" },
  robots: {
    index: false,
    follow: true,
  },
};

export default function BookLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
