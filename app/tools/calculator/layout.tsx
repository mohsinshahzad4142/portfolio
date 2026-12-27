import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Website & AI ROI Calculator | Mohsin Shahzad",
  description: "Estimate potential revenue gains from website conversion improvements using this interactive website and AI ROI calculator.",
  path: "/tools/calculator",
});

export default function CalculatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
