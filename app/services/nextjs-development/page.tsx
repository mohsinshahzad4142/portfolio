import { Metadata } from "next";
import Link from "next/link";
import { pageSeoData } from "@/lib/siteMetadata";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { CheckCircle2, ArrowLeft, PhoneCall, Code, Zap, ShieldCheck } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: pageSeoData.nextjs.title,
  description: pageSeoData.nextjs.description,
  path: pageSeoData.nextjs.path,
});

export default function NextJsDevelopmentPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <ServiceSchema
        name="Next.js Development"
        serviceType="Next.js web application development"
        description={pageSeoData.nextjs.description}
        path={pageSeoData.nextjs.path}
      />
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back link */}
        <Link href="/" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 w-fit">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        {/* Header section */}
        <div className="space-y-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
            Core Service
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            {pageSeoData.nextjs.h1}
          </h1>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Build high-performance, SEO-optimized web applications with Next.js App Router, TypeScript, and Tailwind CSS. Designed for speed, conversion, and seamless Vercel deployment. Packages starting from <strong className="text-blue-400">$299</strong>.
          </p>
        </div>

        {/* CTA Box */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">Ready to scale your web app?</h2>
            <p className="text-xs text-slate-300">Get a lightning-fast Next.js application built to industry standards.</p>
          </div>
          <Link href="/book-call" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-600/30">
            <PhoneCall size={14} /> Book a Free Discovery Call
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
              <Zap size={20} />
            </div>
            <h3 className="text-base font-bold text-white">Blazing Fast Core Web Vitals</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Server-side rendering (SSR) and static generation (SSG) selected to support page performance, crawlability and technical SEO.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
              <Code size={20} />
            </div>
            <h3 className="text-base font-bold text-white">TypeScript & Tailwind CSS</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Clean, type-safe, and maintainable codebase styled with responsive utility classes for pixel-perfect modern UI/UX design.
            </p>
          </div>
        </div>

        {/* Process / Deliverables */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="text-blue-500" size={18} aria-hidden="true" /> What&apos;s Included in Next.js Development
          </h2>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Custom Next.js App Router Architecture</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Advanced Metadata, OpenGraph & JSON-LD Schema Setup</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> REST API / Firebase / Database Integration</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Automated Vercel Production Deployment & SSL</li>
          </ul>
        </div>

        <section className="space-y-5 pt-4">
          <h2 className="text-2xl font-extrabold text-white">Next.js Web Application Development for Modern Businesses</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Next.js is suitable for content-driven websites, business platforms, SaaS products and interactive web applications. Its App Router supports server and client components, nested layouts, route handlers and flexible rendering strategies.
          </p>
          <h3 className="text-lg font-bold text-white">Common Next.js Development Use Cases</h3>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
            <li>Business websites, landing pages and professional portfolios.</li>
            <li>Custom dashboards, customer portals and SaaS interfaces.</li>
            <li>Content platforms with dynamic routes and structured metadata.</li>
            <li>Web applications connected to databases and external APIs.</li>
          </ul>
          <h3 className="text-lg font-bold text-white">Performance and Technical SEO Foundations</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Implementation can include server rendering, static generation, optimized images, metadata, canonical URLs, structured data, sitemap configuration and responsive layouts. Actual Core Web Vitals and search rankings depend on the application, content, hosting and real-world user conditions.
          </p>
          <h3 className="text-lg font-bold text-white">Next.js Project Delivery</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-300">
            <li>Review requirements, existing systems and target users.</li>
            <li>Plan routes, components, rendering strategy and data flow.</li>
            <li>Develop responsive frontend pages and required backend integrations.</li>
            <li>Review functionality, metadata, accessibility and performance.</li>
            <li>Prepare deployment and project handover.</li>
          </ol>
          <p className="text-sm text-slate-300">
            Need end-to-end application development with authentication and database integrations? See <Link href="/services/nextjs-full-stack-developer" className="text-blue-400 underline hover:text-blue-300">Next.js full stack developer services</Link>.
          </p>
        </section>
        <div className="text-center pt-2">
          <p className="text-sm text-slate-400 mb-2">
            Looking to hire a dedicated Next.js full stack developer?
          </p>
          <Link
            href="/services/nextjs-full-stack-developer"
            className="text-sm font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4"
          >
            View Next.js Developer Hiring & Pricing Packages
          </Link>
        </div>

      </div>
    </main>
  );
}
