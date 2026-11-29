import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Muhammad Mohsin Shahzad | Full Stack & AI Developer",
  description:
    "Contact Muhammad Mohsin Shahzad for full-stack web development, SaaS applications, AI solutions, and freelance development projects.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}