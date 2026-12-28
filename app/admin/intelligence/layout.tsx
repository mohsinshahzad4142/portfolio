import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Intelligence",
  description: "Review business and portfolio analytics in the private administration area.",
  robots: { index: false, follow: false },
};

export default function AdminIntelligenceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
