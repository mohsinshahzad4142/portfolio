import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Business ROI & Growth Calculator | Mohsin Shahzad",
  description: "Estimate potential revenue growth from website traffic, conversion rate, SEO improvements, and custom web application investments.",
  path: "/calculator",
});

export default function CalculatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
