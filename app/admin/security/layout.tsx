import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System Security Status",
  description: "Review internal security and service status information in the admin area.",
  robots: { index: false, follow: false },
};

export default function AdminSecurityLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
