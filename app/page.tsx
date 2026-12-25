import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { pageSeoData, siteConfig } from "@/lib/siteMetadata";
import { withSocial } from "@/lib/seo";

export const metadata: Metadata = withSocial({
  title: pageSeoData.home.title,
  description:
    "Portfolio of Muhammad Mohsin Shahzad - Full Stack & AI Developer specializing in Next.js, React, TypeScript, and Python.",
  alternates: { canonical: siteConfig.url },
});

export default function Page() {
  return <HomeClient />;
}
