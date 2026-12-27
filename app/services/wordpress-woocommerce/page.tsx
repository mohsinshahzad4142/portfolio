import Link from "next/link";
import { Layout, Globe, Shield, ArrowRight } from "lucide-react";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";

export const metadata = createSeoMetadata({
  title: "Custom WooCommerce Development | WordPress",
  description: "Professional WordPress theme customization, speed optimization, Elementor design, and secure WooCommerce integrations.",
  path: "/services/wordpress-woocommerce",
});

export default function WordPressWooCommercePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <ServiceSchema
        name="WordPress & WooCommerce Development"
        serviceType="Custom WooCommerce and WordPress development"
        description="Professional WordPress theme customization, speed optimization, Elementor design, and secure WooCommerce integrations."
        path="/services/wordpress-woocommerce"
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

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need a Fast & Manageable WordPress Site?</h2>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-all">
          Get Started Today <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
