import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteMetadata";

export const ogImage = {
  url: `${siteConfig.url}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Muhammad Mohsin Shahzad - Full Stack & AI Developer",
};

// Adds Open Graph and Twitter tags that match the page's own title, description and canonical.
export function withSocial(
  metadata: Metadata & { title: string; description: string; alternates: { canonical: string } },
): Metadata {
  const { title, description } = metadata;

  return {
    ...metadata,
    openGraph: {
      title,
      description,
      url: metadata.alternates.canonical,
      siteName: "Muhammad Mohsin Shahzad Portfolio",
      type: "website",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
