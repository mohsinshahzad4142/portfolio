import type { Metadata } from "next";
import Link from "next/link";
import { Layout, Globe, Shield, ArrowRight } from "lucide-react";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs } from "@/lib/internalLinks";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";

const PATH = "/services/wordpress";
const PAGE_TITLE = "WordPress & WooCommerce Development Services";
const PAGE_DESCRIPTION =
  "Custom WordPress and WooCommerce development: Elementor layouts, theme customization, speed optimization, security and online store setup.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    question: "What kind of WordPress websites do you build?",
    answer:
      "Business and service websites, landing pages, blogs and WooCommerce stores. Pages are built with Elementor or Gutenberg on a custom theme, configured for mobile screens and on-page SEO basics.",
  },
  {
    question: "When does WooCommerce make sense over a custom storefront?",
    answer:
      "WooCommerce is a practical fit when you want product management and checkout inside WordPress with a familiar admin. For heavier customization or headless setups, a custom Next.js storefront connected to WooCommerce APIs is another option.",
  },
  {
    question: "Can you fix or speed up an existing WordPress site?",
    answer:
      "Yes. Existing sites can be reviewed for plugin and theme conflicts, slow pages, missing caching, image weight and security basics, then improved without rebuilding everything if that is the better route.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your goals, required pages, design references or brand assets, hosting or WordPress access if you already have a site, and product, shipping and payment details if you sell online.",
  },
];

const relatedProjects = getProjectsBySlugs(["nexacommerce", "mohsin-aesthetic-wear"]);

export default function WordPressServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "WordPress & WooCommerce Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "WordPress & WooCommerce Development",
            serviceType: "WordPress and WooCommerce website development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/60">
          CMS &amp; WordPress
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Custom WordPress &amp; WooCommerce Development
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Clean, fast, and easy-to-manage WordPress websites tailored for businesses, blogs, and online stores starting from $149.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-left">
        <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">Quick answer</h2>
        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
          I build custom WordPress websites for small businesses, service providers and online stores that need a site they can update without code.
          The work covers Elementor or Gutenberg layouts, theme customization, speed and security, plus WooCommerce catalogues, checkout and shipping when you sell online.
          It is a practical fit if you want a manageable, SEO-friendly WordPress site starting from $149.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Layout className="text-amber-400" size={24} />
          <h2 className="text-base font-bold text-white">Elementor &amp; Custom UI</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Responsive layouts with reusable sections and a visual editor your team can manage after launch.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Globe className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">Speed &amp; Security Audit</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Caching, image optimization, plugin cleanup and security hardening to reduce load times and common risks.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Shield className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">WooCommerce Stores</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Product variations, supported payment gateways, shipping rules and order settings configured around your catalogue.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-extrabold text-white">WordPress Websites Built Around Your Business</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Custom WordPress development helps businesses create manageable websites without relying on a rigid template. The design, page structure and functionality can be tailored to your content, audience and operational requirements.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Business and Service Websites</h3>
            <p className="text-sm text-slate-400">Professional pages, service descriptions, contact forms, calls to action and responsive layouts.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Landing Pages and Blogs</h3>
            <p className="text-sm text-slate-400">Campaign landing pages, content publishing, blog categories and reusable page layouts.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">WooCommerce Functionality</h3>
            <p className="text-sm text-slate-400">Product catalogues, variations, cart and checkout configuration, shipping and supported payment integrations.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Website Maintenance</h3>
            <p className="text-sm text-slate-400">Plugin and theme updates, backups, security checks and performance improvements.</p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">WordPress Development and Optimization</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Depending on your project, the work can include Elementor or Gutenberg layouts, theme customization, plugin configuration, image optimization, caching, responsive checks and on-page SEO fundamentals such as page titles, meta descriptions and heading structure.
          </p>
          <h3 className="text-lg font-bold text-white">What to Prepare Before Starting</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Share your website goals, required pages, preferred design references, existing WordPress access and any required integrations. For an online store, also provide product information, shipping rules and payment provider requirements.
          </p>
          <p className="text-sm text-slate-300">
            For custom storefronts beyond standard WordPress workflows, see{" "}
            <Link href="/services/ecommerce" className="text-amber-400 underline hover:text-amber-300">eCommerce website development</Link>.
          </p>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-white">WooCommerce Projects</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Case studies that use WooCommerce or its API in a real storefront build.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedProjects.map((project) => (
              <Link key={project.href} href={project.href} className="group p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/60 transition-all space-y-3">
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">{project.label}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400">View case study <ArrowRight size={13} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">WordPress Development FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Common questions about WordPress and WooCommerce projects.</p>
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
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need a Fast &amp; Manageable WordPress Site?</h2>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-all">
          Get Started Today <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
