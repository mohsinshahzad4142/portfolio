import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invoices | Mohsin Shahzad",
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