import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Muhammad Mohsin Shahzad | Full-Stack & AI Developer",
  description: "Muhammad Mohsin Shahzad is a full-stack developer building SaaS products, AI web apps and APIs with Next.js, React and Python FastAPI.",
  path: "/about",
  index: false,
});

export default function MohsinLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
