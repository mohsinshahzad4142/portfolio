import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio Live Chat | Mohsin Shahzad",
  description: "Start a private live chat with Muhammad Mohsin Shahzad about a web development project.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/chat" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ChatLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
