import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Developer Resources | Mohsin Shahzad",
  description: "Browse practical development guides, templates, and checklists for Next.js, full-stack web development, and technical SEO.",
  path: "/resources",
  index: false,
});

export default function ResourcesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
