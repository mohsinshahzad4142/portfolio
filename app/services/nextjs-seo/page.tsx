import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteMetadata";
import { Search, Zap, Code2, ArrowRight } from "lucide-react";
import { withSocial } from "@/lib/seo";
import BreadcrumbJsonLd from "@/lib/BreadcrumbJsonLd";

export const metadata: Metadata = withSocial({
  title: "Next.js Technical SEO & Core Web Vitals Optimization",
  description: "Improve technical SEO foundations with Next.js metadata, JSON-LD structured data, canonical URL management, crawlability checks, and Core Web Vitals optimization.",
  alternates: {
    canonical: `${siteConfig.url}/services/nextjs-seo`,
  },
});

export default function SeoServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }, { name: "Next.js SEO", path: "/services/nextjs-seo" }]} />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          SEO & Speed Engineering
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Next.js SEO & Core Web Vitals Optimization
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Improve your Next.js website technical SEO with metadata reviews, structured data, sitemap configuration, and performance audits. Starting from $99.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Zap className="text-amber-400" size={24} />
          <h3 className="text-base font-bold text-white">Core Web Vitals Assessment</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Optimizing LCP, CLS, and INP metrics across desktop and mobile Google PageSpeed Insights.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Code2 className="text-blue-400" size={24} />
          <h3 className="text-base font-bold text-white">JSON-LD Schema Markup</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Relevant JSON-LD structured data to help search engines interpret supported entities and page content.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Search className="text-emerald-400" size={24} />
          <h3 className="text-base font-bold text-white">Dynamic Robots & Sitemaps</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Sitemap generation and robots.txt configuration, with appropriate noindex directives for private pages.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Technical SEO Audit for Next.js Websites</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Technical SEO helps search engines discover, crawl, and understand your website. A Next.js audit reviews how metadata, rendering, internal links, structured data, and indexation directives are implemented across public routes.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Crawlability and On-Page Foundations</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Page titles, meta descriptions, and canonical URLs</li>
              <li>XML sitemap and robots.txt configuration</li>
              <li>Heading structure and descriptive image alt text</li>
              <li>Internal links and indexation directives</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Performance and Structured Data</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Review LCP, CLS, and INP field or lab measurements</li>
              <li>Image delivery and rendering optimization opportunities</li>
              <li>Relevant JSON-LD structured data implementation</li>
              <li>Performance checks across mobile and desktop</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white">SEO Improvements Based on Measurement</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Search rankings and Core Web Vitals results depend on many factors beyond code changes. The work focuses on identifying technical issues, implementing appropriate fixes, and checking the results with tools such as Google Search Console and PageSpeed Insights.
          </p>
        </div>
      </section>
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Want to Fix Technical SEO Bottlenecks?</h2>
        <Link href="/tools/audit" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all">
          Run Free AI SEO Audit <ArrowRight size={14} />
        </Link>
        <p className="text-sm text-slate-400">
          Need a complete web application? Explore our{" "}
          <Link href="/services/nextjs-development" className="text-blue-400 hover:text-blue-300 underline underline-offset-4">
            Next.js development services
          </Link>.
        </p>
      </div>
    </main>
  );
}
