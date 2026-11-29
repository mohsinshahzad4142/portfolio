import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Checkout | Mohsin Shahzad",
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