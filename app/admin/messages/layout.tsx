import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Messages",
  description: "Review and manage private portfolio contact inquiries.",
  robots: { index: false, follow: false },
};

export default function AdminMessagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
