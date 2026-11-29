import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website & AI ROI Calculator | Mohsin Shahzad",
  description:
    "Estimate potential revenue gains from website conversion improvements using this interactive website and AI ROI calculator.",
  alternates: {
    canonical: "/tools/calculator",
  },
};

export default function CalculatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}