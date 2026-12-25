import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientHeaderWrapper from "@/components/ClientHeaderWrapper";
import FloatingWidgets from "@/app/components/FloatingWidgets";
import { getPersonSchema, pageSeoData, siteConfig } from "@/lib/siteMetadata";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: pageSeoData.home.title,
  description: "Portfolio of Muhammad Mohsin Shahzad - Full Stack & AI Developer specializing in Next.js, React, TypeScript, and Python.",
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
        <ClientHeaderWrapper />
        <FloatingWidgets />
        {children}
      </body>
    </html>
  );
}

