import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Business ROI & Growth Calculator | Mohsin Shahzad",
  description:
    "Estimate potential revenue growth from website traffic, conversion rate, SEO improvements, and custom web application investments.",
  alternates: {
    canonical: "/calculator",
  },
});

export default function CalculatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}