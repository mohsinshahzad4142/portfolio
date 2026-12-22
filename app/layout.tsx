import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientHeaderWrapper from "@/components/ClientHeaderWrapper";
import FloatingWidgets from "@/app/components/FloatingWidgets";
import VisualEffects from "@/app/components/VisualEffects";
import { getPersonSchema, siteConfig } from "@/lib/siteMetadata";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://mohsinshahzad.vercel.app"),
  alternates: { canonical: "/" },
  title: "AI SaaS & Full Stack Developer | Build Scalable MVPs with Next.js, React, Python",
  description: "Portfolio of Muhammad Mohsin Shahzad - Full Stack & AI Developer specializing in Next.js, React, TypeScript, and Python.",
  openGraph: {
    title: "AI SaaS & Full Stack Developer | Build Scalable MVPs with Next.js, React, Python",
    description: "Portfolio of Muhammad Mohsin Shahzad - Full Stack & AI Developer specializing in Next.js, React, TypeScript, and Python.",
    url: "https://mohsinshahzad.vercel.app",
    siteName: "Muhammad Mohsin Shahzad Portfolio",
    type: "website",
    images: [{
      url: "https://mohsinshahzad.vercel.app/mohsin2.webp",
      width: 763,
      height: 1017,
      alt: "Muhammad Mohsin Shahzad - Full Stack & AI Developer",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI SaaS & Full Stack Developer | Build Scalable MVPs with Next.js, React, Python",
    description: "Portfolio of Muhammad Mohsin Shahzad - Full Stack & AI Developer specializing in Next.js, React, TypeScript, and Python.",
    images: ["https://mohsinshahzad.vercel.app/mohsin2.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                getPersonSchema(),
                {
                  "@type": "WebSite",
                  "@id": `${siteConfig.url}/#website`,
                  "url": siteConfig.url,
                  "name": siteConfig.name,
                  "inLanguage": "en",
                  "publisher": {
                    "@id": `${siteConfig.url}/#person`
                  }
                }
              ]
            })
          }}
        />
        <VisualEffects />
        <ClientHeaderWrapper />
        <FloatingWidgets />
        {children}
      </body>
    </html>
  );
}

