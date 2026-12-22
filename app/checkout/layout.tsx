import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Checkout | Mohsin Shahzad",
  description: "Securely review and complete payment for a custom web development project.",
  alternates: { canonical: "https://mohsinshahzad.vercel.app/checkout" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
