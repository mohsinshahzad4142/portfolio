import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Search, Zap } from "lucide-react";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs } from "@/lib/internalLinks";
import { getBlogPostSlug, getRelatedPublishedPosts } from "@/lib/publicBlogs";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";

const PATH = "/services/nextjs-seo";
const PAGE_TITLE = "Next.js SEO & Performance Optimization Services";
const PAGE_DESCRIPTION = "Next.js SEO and performance optimization: metadata, canonical URLs, sitemap, JSON-LD structured data, crawlability and Core Web Vitals fixes.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "Next.js SEO and performance optimization",
    "Next.js SEO services",
    "technical SEO audit",
    "Core Web Vitals optimization",
    "JSON-LD structured data",
  ],
});

const included = [
  {
    icon: Zap,
    iconClass: "text-amber-400",
    title: "Core Web Vitals Assessment",
    body: "Reviewing LCP, CLS, and INP signals across desktop and mobile using Google PageSpeed Insights and field data where available.",
  },
  {
    icon: Code2,
    iconClass: "text-blue-400",
    title: "JSON-LD Schema Markup",
    body: "Relevant JSON-LD structured data to help search engines interpret supported entities and page content.",
  },
  {
    icon: Search,
    iconClass: "text-emerald-400",
    title: "Dynamic Robots & Sitemaps",
    body: "Sitemap generation and robots.txt configuration, with appropriate noindex directives for private pages.",
  },
];

const processSteps = [
  {
    title: "Baseline and crawl review",
    body: "Collect the current indexed pages, titles, descriptions, sitemap entries and Core Web Vitals results from Search Console and PageSpeed Insights.",
  },
  {
    title: "Fix metadata and indexation",
    body: "Correct missing or duplicate titles, descriptions and canonical URLs, resolve conflicting robots directives and align the sitemap with indexable routes.",
  },
  {
    title: "Structured data",
    body: "Add or repair JSON-LD for the entities on the page, such as Person, Service, FAQPage, BreadcrumbList and BlogPosting, without duplicating existing schema.",
  },
  {
    title: "Rendering and performance",
    body: "Improve server rendering of primary content, image delivery, fonts and script loading, then check that filtering and client-only widgets do not hide important content.",
  },
  {
    title: "Verify and hand over",
    body: "Re-test the changed pages, document what was modified and explain which metrics to monitor after deployment.",
  },
];

const relatedProjects = getProjectsBySlugs([
  "portfolio",
  "nexacommerce",
  "mohsin-aesthetic-wear",
]);

const faqs = [
  {
    question: "What is included in a Next.js SEO review?",
    answer: "The review checks page titles, meta descriptions, canonical URLs, robots rules, the XML sitemap, heading structure, internal links, image alt text, JSON-LD structured data, server-rendered content and Core Web Vitals signals.",
  },
  {
    question: "How do you work with an existing Next.js site?",
    answer: "I inspect the app structure, rendering mode and metadata configuration across routes first. Fixes are applied in the codebase, and existing structured data is repaired rather than duplicated.",
  },
  {
    question: "Can this service improve Core Web Vitals?",
    answer: "Performance work targets the causes identified in the measured data, such as unoptimized images, layout shifts, heavy client scripts or slow server rendering. Results depend on your site, content and third-party services, so changes are verified with tools like PageSpeed Insights.",
  },
  {
    question: "Will technical SEO guarantee higher rankings?",
    answer: "No. Technical SEO makes pages easier to crawl and understand, but rankings also depend on content, competition and other factors outside code. The goal is to remove technical blockers and give search engines clear signals.",
  },
];

const relatedServices = [
  { href: "/services/nextjs-development", label: "Next.js development" },
  { href: "/services/nextjs-full-stack-developer", label: "Next.js development services" },
  { href: "/services/saas-dashboard", label: "SaaS admin panel development" },
];

export default async function SeoServicePage() {
  const relatedPosts = await getRelatedPublishedPosts(["SEO", "Technical SEO"], 3);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "Next.js SEO & Performance Optimization", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "Next.js SEO & Performance Optimization",
            serviceType: "Next.js technical SEO and Core Web Vitals optimization",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          SEO &amp; Speed Engineering
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Next.js SEO &amp; Performance Optimization
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Next.js SEO and performance optimization for sites that need to be crawled, understood and fast: metadata, canonical URLs, structured data, sitemaps and Core Web Vitals work. Starting from $99.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
        <h2 className="text-2xl font-extrabold text-white">The Problem: Pages Search Engines Can&apos;t Trust or Don&apos;t Crawl</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          A Next.js site can look finished and still ship with missing metadata, duplicate titles, conflicting robots rules, client-only content or a sitemap that lists private pages. Slow images and layout shifts then eat into Core Web Vitals.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          This service reviews the technical foundation route by route and fixes what is actually implemented incorrectly, with clear notes on what was changed and what still depends on content and off-site factors.
        </p>
      </section>

      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">What&apos;s Included in Next.js SEO &amp; Performance Optimization</h2>
          <p className="text-xs text-slate-400">Three focus areas that cover how pages are discovered, interpreted and measured.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {included.map(({ icon: Icon, iconClass, title, body }) => (
            <div key={title} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
              <Icon className={iconClass} size={24} aria-hidden="true" />
              <h3 className="text-base font-bold text-white">{title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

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

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Process: How the Review Runs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            The review starts with evidence from Search Console and PageSpeed Insights, then moves through metadata, structured data and rendering.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {processSteps.map((step, index) => (
            <li key={step.title} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">Step {index + 1}</span>
              <h3 className="font-bold text-white">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Next.js Projects With SEO Foundations</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Examples of Next.js projects where technical SEO foundations and page speed were considered during development.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedProjects.map((project) => (
            <Link key={project.href} href={project.href} className="group p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/60 transition-all space-y-3">
              <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">{project.label}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400">View case study <ArrowRight size={13} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Related Services &amp; Reading</h2>
        <div className="flex flex-wrap gap-3">
          {relatedServices.map((service) => (
            <Link key={service.href} href={service.href} className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-500/60 hover:text-white">
              {service.label}
            </Link>
          ))}
        </div>
        {relatedPosts.length > 0 ? (
          <ul className="space-y-2">
            {relatedPosts.map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${getBlogPostSlug(post)}`} className="text-sm font-semibold text-blue-400 underline underline-offset-4 hover:text-blue-300">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-400">
            The Next.js SEO checklist and other guides are published in the <Link href="/blog" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">developer blog</Link>.
          </p>
        )}
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Next.js SEO &amp; Performance FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">What the review covers and what it does not promise.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {faqs.map((faq) => (
            <div key={faq.question} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white">{faq.question}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Want to Fix Technical SEO Bottlenecks?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">Send your site URL and the main concern (indexing, metadata, Core Web Vitals), and I&apos;ll reply with a review plan.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all">
            Request an SEO Review <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/services/nextjs-development" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-blue-500/50 text-xs font-bold text-slate-200 hover:bg-blue-500/10 transition-all">
            Explore Next.js Development Services
          </Link>
        </div>
      </div>
    </main>
  );
}
