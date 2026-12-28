import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Infrastructure Status Center | Mohsin Shahzad",
  description:
    "Check current availability and operational status for Muhammad Mohsin Shahzad's portfolio services.",
  path: "/status",
  index: false,
});

export default function StatusLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
