import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Next.js & Full Stack Development Services",
  description: "Compare fixed-scope Next.js, full stack, SaaS, e-commerce, WordPress and AI development services with transparent starting prices.",
  path: "/services",
});

export default function ServicesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
