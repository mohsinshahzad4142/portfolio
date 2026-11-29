import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Infrastructure Status Center | Mohsin Shahzad",
  description:
    "Website infrastructure and service status information.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function StatusLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}