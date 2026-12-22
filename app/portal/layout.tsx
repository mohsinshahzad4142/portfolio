import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Project Portal | Mohsin Shahzad",
  description: "Access project updates and account information in the client portal.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/portal" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
