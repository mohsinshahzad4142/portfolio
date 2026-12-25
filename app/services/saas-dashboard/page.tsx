import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteMetadata";
import { LayoutDashboard, Users, CreditCard, ArrowRight } from "lucide-react";
import { withSocial } from "@/lib/seo";
import BreadcrumbJsonLd from "@/lib/BreadcrumbJsonLd";

export const metadata: Metadata = withSocial({
  title: "SaaS Dashboard Development Services | Admin Panels",
  description: "Custom SaaS admin dashboard development with interactive analytics, data tables, reporting, role-based access and subscription billing interfaces.",
  alternates: {
    canonical: `${siteConfig.url}/services/saas-dashboard`,
  },
});

export default function SaaSPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }, { name: "SaaS Dashboards", path: "/services/saas-dashboard" }]} />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-400 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/60">
          SaaS Dashboard Development
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          SaaS Admin Dashboard Development Services
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Build a powerful SaaS admin dashboard with interactive analytics, reporting, dynamic data tables, team management and subscription billing interfaces. Dashboard projects starting from $499.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <LayoutDashboard className="text-purple-400" size={24} />
          <h3 className="text-base font-bold text-white">Interactive Analytics UI</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Recharts, dynamic data tables, real-time filters, and CSV export capabilities for admin panels.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Users className="text-blue-400" size={24} />
          <h3 className="text-base font-bold text-white">Role-Based Access (RBAC)</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Multi-tenant user permissions, team workspace invites, and secure session management.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <CreditCard className="text-emerald-400" size={24} />
          <h3 className="text-base font-bold text-white">Stripe Subscription Billing</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Monthly/yearly plan tiers, customer portal management, usage limits, and webhook listeners.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-extrabold text-white">Custom Admin Dashboard Features</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            A well-designed SaaS admin dashboard gives business owners and teams a central place to manage users, monitor activity, review performance and control application settings. Features are selected according to the product workflow and user permissions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">User and Team Management</h3>
            <p className="text-sm text-slate-400">Manage accounts, invitations, team workspaces, access permissions and administrative actions.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Reports and Data Tables</h3>
            <p className="text-sm text-slate-400">Display business metrics, searchable records, date filters, exports and reporting summaries.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Subscription Administration</h3>
            <p className="text-sm text-slate-400">Connect billing workflows, subscription status, plan information and payment events.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Responsive Dashboard UI</h3>
            <p className="text-sm text-slate-400">Build accessible dashboard layouts for desktop, tablet and mobile screens.</p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">Dashboard Technology and Integrations</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Depending on your existing stack, dashboard projects can use React or Next.js, API integrations, PostgreSQL or other supported databases, charting libraries, authentication and payment webhooks. The final architecture depends on data volume, security requirements and the workflows your team needs.
          </p>
          <h3 className="text-lg font-bold text-white">Who Needs a Custom SaaS Dashboard?</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            SaaS founders, agencies, service businesses and internal operations teams can use custom dashboards to manage customers, track business activity and reduce manual administration.
          </p>
          <p className="text-sm text-slate-300">
            Need the complete subscription product rather than its admin interface? Explore <Link href="/services/saas-development" className="text-purple-400 underline hover:text-purple-300">custom SaaS application development</Link>.
          </p>
        </div>
      </section>
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Ready to Launch Your SaaS Product?</h2>
        <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all">
          Book SaaS Discovery Call <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
