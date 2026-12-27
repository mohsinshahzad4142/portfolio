import type { Metadata } from "next";
import Link from "next/link";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { ShoppingCart, Zap, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: "eCommerce Development | Next.js & WooCommerce",
  description: "Build high-converting eCommerce stores with Next.js, Stripe, WooCommerce, and headless APIs. Get a fast, scalable storefront tailored to your business.",
  path: "/services/ecommerce",
});

export default function EcommerceServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <ServiceSchema
        name="eCommerce Website Development"
        serviceType="Next.js and headless eCommerce storefront development"
        description="Build high-converting eCommerce stores with Next.js, Stripe, WooCommerce, and headless APIs. Get a fast, scalable storefront tailored to your business."
        path="/services/ecommerce"
      />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
          eCommerce Engineering
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Custom & High-Converting eCommerce Storefronts
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Performance-focused product pages, secure checkout flows and inventory integrations configured around your online store requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <ShoppingCart className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Headless Storefront</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Next.js frontend connected with Shopify, WooCommerce, or custom databases for instant navigation.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Zap className="text-amber-400" size={24} />
          <h2 className="text-base font-bold text-white">Conversion UX</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Frictionless mini-cart drawers, one-page checkouts, search auto-complete, and mobile-first layouts.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <ShieldCheck className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">Secure Payments</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Stripe, PayPal, Apple Pay, and webhook handling for automated order status updates.</p>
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
            If you need a WordPress-based store, explore <Link href="/services/wordpress" className="text-emerald-400 underline hover:text-emerald-300">WordPress and WooCommerce development</Link>.
          </p>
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
