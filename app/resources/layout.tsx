import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Resources | Mohsin Shahzad",
  description:
    "Browse practical development guides, templates, and checklists for Next.js, full-stack web development, and technical SEO.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/resources" },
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
