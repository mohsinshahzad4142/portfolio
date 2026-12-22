import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Library",
  description: "Manage portfolio articles and drafts in the administration area.",
  robots: { index: false, follow: false },
};

export default function AdminBlogsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
