import type { Metadata } from "next";
import HomePageClient from "@/app/HomePageClient";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import { homeFaqs } from "@/app/components/HomeSections";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { getFaqSchema, siteConfig } from "@/lib/siteMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Freelance Full Stack Developer in Pakistan | Mohsin Shahzad",
  description: "Full stack & AI developer in Pakistan building Next.js web apps, SaaS dashboards and AI tools for global clients. Explore projects, services and book a call.",
  path: "/",
  keywords: ["freelance full stack developer", "Next.js developer Pakistan", "hire React developer", "AI web app developer", "SaaS development"],
});

export default function HomePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: `${siteConfig.url}/` }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema(homeFaqs)).replace(/</g, "\\u003c") }}
      />
      <HomePageClient />
    </>
  );
}
