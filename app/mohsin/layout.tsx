import type { Metadata } from "next";
import { ogImage } from "@/lib/seo";
import { getPersonSchema, siteConfig } from "@/lib/siteMetadata";

const title = "Muhammad Mohsin Shahzad | Full-Stack & AI Developer";
const description =
  "Muhammad Mohsin Shahzad is a Pakistan-based full-stack developer building SaaS products, AI-powered web applications and APIs with Next.js, React, TypeScript and Python FastAPI.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/mohsin",
  },
  openGraph: {
    title,
    description,
    url: "https://mohsinshahzad.vercel.app/mohsin",
    siteName: "Muhammad Mohsin Shahzad Portfolio",
    type: "profile",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
  },
};

export default function MohsinLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": `${siteConfig.url}/mohsin#profile`,
            url: `${siteConfig.url}/mohsin`,
            name: title,
            mainEntity: getPersonSchema(),
          }),
        }}
      />
      {children}
    </>
  );
}
