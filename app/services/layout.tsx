import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Full-Stack Web Development Services | Next.js & AI",
  description:
    "Explore web development services by Muhammad Mohsin Shahzad: Next.js, SaaS, WordPress, eCommerce, API development, Python, and AI-powered applications.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
