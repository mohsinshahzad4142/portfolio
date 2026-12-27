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
};

export function createSeoMetadata({
  title,
  description,
  path,
  image = "/mohsin2.webp",
  imageAlt = "Muhammad Mohsin Shahzad, freelance full-stack developer in Pakistan",
  type = "website",
  index = true,
}: SeoMetadataInput): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  const socialImage = new URL(image, siteConfig.url).toString();
  const cleanDescription = description.replace(/\s+/g, " ").trim().slice(0, 160);

  return {
    title,
    description: cleanDescription,
    alternates: { canonical },
    robots: { index, follow: true },
    openGraph: {
      title,
      description: cleanDescription,
      url: canonical,
      siteName: `${siteConfig.name} Portfolio`,
      type,
      images: [{ url: socialImage, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cleanDescription,
      images: [socialImage],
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
