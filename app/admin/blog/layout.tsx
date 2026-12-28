import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Publishing",
  description: "Create and publish articles in the portfolio administration area.",
  robots: { index: false, follow: false },
};

export default function AdminBlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
