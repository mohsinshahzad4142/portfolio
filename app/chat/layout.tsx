import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Chat | Mohsin Shahzad",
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