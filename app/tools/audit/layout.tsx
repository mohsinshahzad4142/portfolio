import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Free AI SEO & Performance Audit Tool | Mohsin Shahzad",
  description: "Check website SEO, technical performance, metadata coverage, and structured data readiness with this free AI SEO audit tool.",
  path: "/tools/audit",
});

export default function AuditLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
