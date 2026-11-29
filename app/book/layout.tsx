import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consultation Booking | Mohsin Shahzad",
  description:
    "View consultation time slots for discussing your web development, SaaS, and AI project requirements.",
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