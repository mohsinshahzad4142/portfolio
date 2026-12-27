import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Hire a Remote Web Developer",
  description: "Hire a remote web developer for Next.js, SaaS, eCommerce, APIs, or AI features. Share your project goals to discuss scope and next steps.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
