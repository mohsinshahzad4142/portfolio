import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Technical SEO & Performance Review | Mohsin Shahzad",
  description: "How a technical SEO and performance review is scoped: crawlability, metadata, structured data and Core Web Vitals checks.",
  path: "/tools/audit",
  index: false,
});

export default function AuditLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
