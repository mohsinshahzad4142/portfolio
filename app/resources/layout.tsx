import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Resources | Mohsin Shahzad",
  description:
    "Explore developer resources and practical materials for modern web development, Next.js, and technical SEO.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ResourcesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}