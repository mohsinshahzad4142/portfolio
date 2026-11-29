import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Changelog & Product Updates | Mohsin Shahzad",
  description:
    "Explore website releases, platform improvements, development updates, and new features from Mohsin Shahzad.",
  alternates: {
    canonical: "/changelog",
  },
};

export default function ChangelogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}