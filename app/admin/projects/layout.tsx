import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Portfolio Manager",
  description: "Create and update portfolio project case studies in the private admin area.",
  robots: { index: false, follow: false },
};

export default function AdminProjectsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
