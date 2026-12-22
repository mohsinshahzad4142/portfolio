import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Invoices | Mohsin Shahzad",
  description: "View and manage project invoices issued by Muhammad Mohsin Shahzad.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/invoices" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function InvoicesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
