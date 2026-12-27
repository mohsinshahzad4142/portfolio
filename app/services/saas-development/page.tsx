import { Metadata } from "next";
import Link from "next/link";
import { pageSeoData } from "@/lib/siteMetadata";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { CheckCircle2, ArrowLeft, PhoneCall, Layers, Database, KeyRound } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: pageSeoData.saas.title,
  description: pageSeoData.saas.description,
  path: pageSeoData.saas.path,
});

export default function SaaSDevelopmentPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <ServiceSchema
        name="Custom SaaS Application Development"
        serviceType="Custom SaaS application development"
        description={pageSeoData.saas.description}
        path={pageSeoData.saas.path}
      />
      <div className="max-w-4xl mx-auto space-y-10">
        <Link href="/services" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 w-fit">
          <ArrowLeft size={14} /> Back to Services Hub
        </Link>
        <div className="space-y-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">SaaS Solution</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{pageSeoData.saas.h1}</h1>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Build a complete SaaS product with scalable application architecture, backend APIs, secure authentication, database design, multi-tenant infrastructure and cloud deployment. Development packages starting from <strong className="text-blue-400">$499</strong>.
          </p>
        </div>
        <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">Launching a SaaS Product?</h2>
            <p className="text-xs text-slate-300">Turn your idea into a production-ready Web App with modern cloud architecture.</p>
          </div>
          <Link href="/book-call" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30">
            <PhoneCall size={14} /> Book a Discovery Call
          </Link>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">What&apos;s Included in SaaS Development</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Multi-tenant & Role-Based Access Control (RBAC)</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Stripe Subscription Billing & Checkout Sessions</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Real-Time Analytics Dashboard & Reporting</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> PostgreSQL / Supabase Database Architecture</li>
          </ul>
        </div>
      </div>
        <section className="max-w-4xl mx-auto space-y-5">
          <h2 className="text-2xl font-extrabold text-white">Custom SaaS Application Development for Business Ideas</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            SaaS platforms allow businesses to deliver software through subscription-based access. A custom SaaS application can include customer portals, team workspaces, recurring billing, reporting tools and automated business workflows.
          </p>
          <h3 className="text-lg font-bold text-white">SaaS Products and Business Use Cases</h3>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
            <li>Subscription-based software products and SaaS MVPs.</li>
            <li>Customer relationship management and internal business portals.</li>
            <li>Multi-user platforms with teams, permissions and separate workspaces.</li>
            <li>Booking, reporting and workflow automation applications.</li>
          </ul>
          <h3 className="text-lg font-bold text-white">Technical Deliverables</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Depending on project requirements, the implementation can include a Next.js frontend, backend APIs, PostgreSQL or Supabase data storage, authentication, role-based permissions, Stripe billing integration, webhook handling and deployment configuration.
          </p>
          <h3 className="text-lg font-bold text-white">SaaS Development Process</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-300">
            <li>Define the product scope, user roles and MVP requirements.</li>
            <li>Plan the application architecture and database structure.</li>
            <li>Build the interface, backend features and integrations.</li>
            <li>Test authentication, permissions, billing and core workflows.</li>
            <li>Prepare production deployment and handover.</li>
          </ol>
          <h3 className="text-lg font-bold text-white">Frequently Asked Questions</h3>
          <div className="space-y-4 text-sm text-slate-300">
            <div>
              <h4 className="font-semibold text-white">Can you build a SaaS MVP?</h4>
              <p className="mt-1">Yes. An MVP can focus on essential user accounts, core product features, database integration and an initial deployment.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white">Can you integrate subscription payments?</h4>
              <p className="mt-1">Subscription billing can be implemented with supported payment providers such as Stripe, subject to your business and account eligibility.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white">Can the application support multiple user roles?</h4>
              <p className="mt-1">Yes. Role-based permissions and multi-tenant architecture can be designed around your product requirements.</p>
            </div>
          </div>
          <p className="text-sm text-slate-300">
            Also explore <Link href="/services/saas-dashboard" className="text-blue-400 hover:text-blue-300 underline">SaaS dashboard development</Link> for analytics, admin panels and team management interfaces.
          </p>
        </section>    </main>
  );
}
