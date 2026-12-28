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
const MAX_TITLE_LENGTH = 60;
const MAX_DESCRIPTION_LENGTH = 155;

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

function truncateAtWord(value: string, limit: number) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= limit) return normalized;
  const cut = normalized.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > 12 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:|\-–—]+$/, "");
  return `${trimmed}…`;
}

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
  const canonical = absoluteUrl(path);
  const socialImage = absoluteUrl(image);
  const cleanTitle = truncateAtWord(title, MAX_TITLE_LENGTH);
  const cleanDescription = truncateAtWord(description, MAX_DESCRIPTION_LENGTH);

  return {
    title: cleanTitle,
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
      title: cleanTitle,
      description: cleanDescription,
      url: canonical,
      siteName: `${siteConfig.shortName} — Portfolio`,
      locale: "en_US",
      type,
      images: [{ url: socialImage, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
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
      item: item.url.startsWith("http") ? item.url : absoluteUrl(item.url),
    })),
  };
}

export function createServiceJsonLd({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description: description.replace(/\s+/g, " ").trim(),
    url: absoluteUrl(path),
    provider: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
  };
}
