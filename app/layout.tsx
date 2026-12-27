import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientHeaderWrapper from "@/components/ClientHeaderWrapper";
import FloatingWidgets from "@/app/components/FloatingWidgets";
import VisualEffects from "@/app/components/VisualEffects";
import { getPersonSchema, siteConfig } from "@/lib/siteMetadata";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...createSeoMetadata({
    title: "Freelance Full Stack Developer in Pakistan | Mohsin Shahzad",
    description: "Freelance full-stack developer in Pakistan building Next.js apps, SaaS products, and AI tools for businesses worldwide. View case studies or discuss your project.",
    path: "/",
  }),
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
        <Analytics />
      </body>
    </html>
  );
}

