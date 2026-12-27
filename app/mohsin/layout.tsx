import type { Metadata } from "next";

const title = "Muhammad Mohsin Shahzad | Full-Stack & AI Developer";
const description =
  "Muhammad Mohsin Shahzad is a Pakistan-based full-stack developer building SaaS products, AI-powered web applications and APIs with Next.js, React, TypeScript and Python FastAPI.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
  },
  robots: { index: false, follow: true },
  openGraph: {
    title,
    description,
    url: "https://mohsinshahzad.vercel.app/mohsin",
    siteName: "Muhammad Mohsin Shahzad Portfolio",
    type: "profile",
    images: [
      {
        url: "https://mohsinshahzad.vercel.app/mohsin2.webp",
        width: 763,
        height: 1017,
        alt: "Muhammad Mohsin Shahzad - Full-Stack & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://mohsinshahzad.vercel.app/mohsin2.webp"],
  },
};

export default function MohsinLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
