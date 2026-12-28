import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = createSeoMetadata({
  title: "Portfolio Live Chat | Mohsin Shahzad",
  description: "Start a private live chat with Muhammad Mohsin Shahzad about a web development project.",
  path: "/chat",
  index: false,
});

export default function ChatLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
