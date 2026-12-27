import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteMetadata";

type SeoMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  index?: boolean;
  keywords?: string[];
};

const DEFAULT_SOCIAL_IMAGE = "/og-image.png";

export function createSeoMetadata({
  title,
  description,
  path,
  image = DEFAULT_SOCIAL_IMAGE,
  imageAlt = "Mohsin Shahzad — full stack and AI developer building Next.js apps",
  type = "website",
  index = true,
  keywords,
}: SeoMetadataInput): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  const socialImage = new URL(image, siteConfig.url).toString();
  const cleanDescription = description.replace(/\s+/g, " ").trim().slice(0, 160);

  return {
    title,
    description: cleanDescription,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description: cleanDescription,
      url: canonical,
      siteName: `${siteConfig.shortName} — Portfolio`,
      locale: "en_US",
      type,
      images: [{ url: socialImage, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cleanDescription,
      images: [{ url: socialImage, alt: imageAlt }],
    },
  };
}

export function createBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
