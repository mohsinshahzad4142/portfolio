import Link from "next/link";
import { Layout, Globe, Shield, ArrowRight } from "lucide-react";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";

export const metadata = createSeoMetadata({
  title: "WordPress & WooCommerce Development Services",
  description: "Get custom WordPress and WooCommerce development, Elementor customization, website speed optimization, and secure eCommerce integrations.",
  path: "/services/wordpress",
});

export default function WordPressServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <ServiceSchema
        name="WordPress & WooCommerce Development"
        serviceType="WordPress and WooCommerce website development"
        description="Get custom WordPress and WooCommerce development, Elementor customization, website speed optimization, and secure eCommerce integrations."
        path="/services/wordpress"
      />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/60">
          CMS & WordPress
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Custom WordPress & WooCommerce Development
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Clean, fast, and easy-to-manage WordPress websites tailored for businesses, blogs, and online stores starting from $149.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Layout className="text-amber-400" size={24} />
          <h2 className="text-base font-bold text-white">Elementor &amp; Custom UI</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Pixel-perfect custom responsive layouts with drag-and-drop client management capability.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Globe className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">Speed &amp; Security Audit</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Database optimization, WP Rocket caching setup, malware protection, and speed acceleration.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Shield className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">WooCommerce Stores</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Product variation configurations, payment gateways, shipping rules, and automated invoice plugins.</p>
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
            For custom storefronts beyond standard WordPress workflows, see <Link href="/services/ecommerce" className="text-amber-400 underline hover:text-amber-300">eCommerce website development</Link>.
          </p>
        </div>
      </section>
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need a Fast & Manageable WordPress Site?</h2>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-all">
          Get Started Today <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
