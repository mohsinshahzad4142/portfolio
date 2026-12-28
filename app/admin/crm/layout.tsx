import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client CRM",
  description: "Manage client leads and order pipelines in the private portfolio CRM.",
  robots: { index: false, follow: false },
};

export default function AdminCrmLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
