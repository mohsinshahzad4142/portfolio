import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs } from "@/lib/internalLinks";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";
import { ShoppingCart, Zap, ShieldCheck, ArrowRight } from "lucide-react";

const PATH = "/services/ecommerce";
const PAGE_TITLE = "eCommerce Development | Next.js & WooCommerce";
const PAGE_DESCRIPTION =
  "Custom eCommerce development with Next.js, WooCommerce and supported payment providers: product catalogues, cart, checkout and order workflows.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    question: "Should I choose a headless Next.js store or WooCommerce?",
    answer:
      "A WooCommerce store suits teams that want catalogue and order management inside a familiar WordPress admin. A headless Next.js storefront makes sense when speed, custom product experiences or integration with existing services matter more; both approaches can work together through the WooCommerce API.",
  },
  {
    question: "Which payment methods can be integrated?",
    answer:
      "Payment integration depends on your country, provider eligibility and account approval. Common options include Stripe, PayPal and platform-native gateways such as WooCommerce Payments, connected through supported checkout flows and webhooks.",
  },
  {
    question: "Can you migrate or improve an existing store?",
    answer:
      "Yes. Existing catalogues, product data and orders can be reviewed before changes. Work may focus on product structure, search and filters, cart and checkout UX, mobile performance or order workflows rather than a full rebuild.",
  },
  {
    question: "What do you need before starting an online store?",
    answer:
      "Product details and images, category structure, brand assets, shipping and tax rules, preferred payment providers and any existing store or platform access.",
  },
];

const relatedProjects = getProjectsBySlugs(["nexacommerce", "mohsin-aesthetic-wear"]);

export default function EcommerceServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "eCommerce Website Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "eCommerce Website Development",
            serviceType: "Next.js and headless eCommerce storefront development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
          eCommerce Engineering
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Custom eCommerce Storefront Development
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Performance-focused product pages, secure checkout flows and inventory integrations configured around your online store requirements.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-left">
        <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-400">Quick answer</h2>
        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
          I build online stores for small and growing businesses that need a fast product catalogue, a clear cart and a checkout that works on mobile.
          Projects can be a headless Next.js storefront connected to WooCommerce or another commerce API, or a simpler platform-based store depending on your catalogue and team.
          Store builds start from $349, with scope agreed before development.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <ShoppingCart className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Headless Storefront</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Next.js frontend connected with WooCommerce, Shopify, or custom databases for instant navigation.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Zap className="text-amber-400" size={24} />
          <h2 className="text-base font-bold text-white">Conversion UX</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Mini-cart drawers, clear checkout steps, search and filters, and mobile-first product layouts.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <ShieldCheck className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">Secure Payments</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Supported payment providers and webhook handling for automated order status updates.</p>
        </div>
      </div>

      <section className="space-y-5">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2 className="text-2xl font-extrabold text-white">eCommerce Website Development for Online Businesses</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            An effective online store needs more than a product catalogue. Customers should be able to discover products, understand pricing, manage their cart and complete checkout through a clear and reliable shopping experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Product Catalogue and Search</h3>
            <p className="text-sm text-slate-400">Product details, categories, variations, filters and search functionality based on store requirements.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Cart and Checkout</h3>
            <p className="text-sm text-slate-400">Shopping cart, checkout forms, order summaries and payment provider integration.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Order and Inventory Workflows</h3>
            <p className="text-sm text-slate-400">Order records, status updates and inventory synchronization where supported by the connected platform.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Mobile-Friendly Storefront</h3>
            <p className="text-sm text-slate-400">Responsive product pages, accessible controls and layouts designed for mobile shopping.</p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">Choosing an eCommerce Technology Stack</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            A store can use a platform such as WooCommerce or a custom Next.js storefront connected to suitable commerce APIs. The right choice depends on catalogue size, content management needs, payment availability, integrations and the level of customization required.
          </p>
          <h3 className="text-lg font-bold text-white">What Is Needed to Start an Online Store Project?</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Prepare product details, category structure, branding assets, shipping rules, tax requirements and preferred payment providers. Payment options depend on the merchant&apos;s country, provider eligibility and account approval.
          </p>
          <p className="text-sm text-slate-300">
            If you need a WordPress-based store, explore{" "}
            <Link href="/services/wordpress" className="text-emerald-400 underline hover:text-emerald-300">WordPress and WooCommerce development</Link>.
          </p>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-white">eCommerce Projects</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Storefront case studies built for real product catalogues.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedProjects.map((project) => (
              <Link key={project.href} href={project.href} className="group p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/60 transition-all space-y-3">
                <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">{project.label}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">View case study <ArrowRight size={13} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">eCommerce Development FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Questions about platforms, payments and store projects.</p>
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

      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-900/50 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Planning to Launch or Improve Your Online Store?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">Starting from $349. Get a technical strategy call and custom architecture plan for your e-commerce store.</p>
        <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-600/20">
          Book eCommerce Call <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
