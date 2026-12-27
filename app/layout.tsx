import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ClientHeaderWrapper from "@/components/ClientHeaderWrapper";
import FloatingWidgets from "@/app/components/FloatingWidgets";
import VisualEffects from "@/app/components/VisualEffects";
import { getPersonSchema, getProfessionalServiceSchema, siteConfig } from "@/lib/siteMetadata";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...createSeoMetadata({
    title: "Freelance Full Stack Developer in Pakistan | Mohsin Shahzad",
    description: "Freelance full-stack developer in Pakistan building Next.js apps, SaaS products, and AI tools for businesses worldwide. View case studies or discuss your project.",
    path: "/",
    keywords: siteConfig.keywords,
  }),
  applicationName: `${siteConfig.name} — Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070c" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark bg-home-bg" suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} font-sans bg-slate-950 text-slate-100 antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                getPersonSchema(),
                getProfessionalServiceSchema(),
                {
                  "@type": "WebSite",
                  "@id": `${siteConfig.url}/#website`,
                  "url": siteConfig.url,
                  "name": siteConfig.name,
                  "description": siteConfig.description,
                  "inLanguage": "en",
                  "publisher": {
                    "@id": `${siteConfig.url}/#person`
                  }
                }
              ]
            }).replace(/</g, "\\u003c")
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
