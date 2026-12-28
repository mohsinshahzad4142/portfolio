import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Orders",
  description: "Review client orders and payment statuses in the private administration area.",
  robots: { index: false, follow: false },
};

export default function AdminOrdersLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
