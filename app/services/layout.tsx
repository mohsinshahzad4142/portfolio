import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Hire Next.js Developer",
  description: "Hire a Next.js developer for full-stack apps, SaaS dashboards, AI integrations, eCommerce, APIs, and remote web development.",
  path: "/services",
});

export default function ServicesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
