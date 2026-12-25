import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: "Free AI SEO & Performance Audit Tool | Mohsin Shahzad",
  description:
    "Check website SEO, technical performance, metadata coverage, and structured data readiness with this free AI SEO audit tool.",
  alternates: {
    canonical: "/tools/audit",
  },
});

export default function AuditLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}