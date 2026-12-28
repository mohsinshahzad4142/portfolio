import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Website Changelog & Product Updates | Mohsin Shahzad",
  description: "Explore website releases, platform improvements, development updates, and new features from Mohsin Shahzad.",
  path: "/changelog",
});

export default function ChangelogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
