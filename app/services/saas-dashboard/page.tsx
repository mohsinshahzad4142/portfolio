import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CreditCard, LayoutDashboard, Users } from "lucide-react";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs, getRelatedServicesForPost } from "@/lib/internalLinks";
import { getBlogPostSlug, getRelatedPublishedPosts } from "@/lib/publicBlogs";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";

const PATH = "/services/saas-dashboard";
const PAGE_TITLE = "SaaS Admin Panel Development | Next.js Dashboards";
const PAGE_DESCRIPTION = "SaaS admin panel development with role-based access, analytics dashboards, data tables, billing views and secure APIs built in Next.js.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "SaaS admin panel development",
    "SaaS dashboard development",
    "admin dashboard development",
    "role-based access dashboard",
    "Next.js admin dashboard",
  ],
});

const included = [
  {
    icon: LayoutDashboard,
    iconClass: "text-purple-400",
    title: "Interactive Analytics UI",
    body: "Recharts, dynamic data tables, real-time filters, and CSV export capabilities for admin panels.",
  },
  {
    icon: Users,
    iconClass: "text-blue-400",
    title: "Role-Based Access (RBAC)",
    body: "Multi-tenant user permissions, team workspace invites, and secure session management.",
  },
  {
    icon: CreditCard,
    iconClass: "text-emerald-400",
    title: "Stripe Subscription Billing",
    body: "Monthly/yearly plan tiers, customer portal management, usage limits, and webhook listeners.",
  },
];

const processSteps = [
  {
    title: "Define roles and workflows",
    body: "Map who uses the panel, what each role can see or change, and which decisions the dashboard should support.",
  },
  {
    title: "Model the data and permissions",
    body: "Plan database tables, tenant boundaries and server-side permission checks so access rules are enforced consistently.",
  },
  {
    title: "Build the admin interface",
    body: "Create responsive layouts, tables, filters, charts and forms, with loading, empty and error states for real data.",
  },
  {
    title: "Connect billing and integrations",
    body: "Wire subscription plans, webhook events, email notifications or internal APIs where the product requires them.",
  },
  {
    title: "Test and deploy",
    body: "Verify each role can only reach its permitted data, then deploy with production environment configuration and handover notes.",
  },
];

const relatedProjects = getProjectsBySlugs([
  "smart-clinic-erp",
  "ai-company-os",
  "school-fee-management-system",
]);

const faqs = [
  {
    question: "What is SaaS admin panel development?",
    answer: "It is the work of building the internal control center for a SaaS product: user and team management, role permissions, analytics, reporting tables, subscription views and the APIs that keep them in sync.",
  },
  {
    question: "Can the admin panel have different permission levels?",
    answer: "Yes. Role-based access control can separate super admins, team owners, staff members and read-only users. Permissions are checked on the server for every protected read and write.",
  },
  {
    question: "Do you build the customer-facing app too?",
    answer: "The dashboard can be delivered as a standalone admin panel or as part of a complete SaaS application with user accounts, workspaces and billing. Related SaaS development services cover the full product.",
  },
  {
    question: "Which stack is used for the dashboard?",
    answer: "Dashboards are usually built with Next.js, React and TypeScript on the frontend, with PostgreSQL, Supabase or another database behind secure API routes or server actions. The charting and table components are selected around your reporting needs.",
  },
  {
    question: "Can you build a SaaS MVP?",
    answer: "Yes. An MVP can focus on essential user accounts, core product features, database integration and an initial deployment.",
  },
  {
    question: "Can you integrate subscription payments?",
    answer: "Subscription billing can be implemented with supported payment providers such as Stripe, subject to your business and account eligibility.",
  },
  {
    question: "Can the application support multiple user roles?",
    answer: "Yes. Role-based permissions and multi-tenant architecture can be designed around your product requirements.",
  },
];

export default async function SaaSPage() {
  const relatedPosts = await getRelatedPublishedPosts(["SaaS", "RBAC", "Admin Panels"], 3);
  const relatedServices = getRelatedServicesForPost({ title: "SaaS admin panel RBAC", tags: ["SaaS", "RBAC", "Next.js"] })
    .filter((service) => service.href !== PATH);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "SaaS Admin Panel Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "SaaS Admin Panel Development",
            serviceType: "SaaS admin panel and dashboard development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-400 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/60">
          SaaS Dashboard Development
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          SaaS Admin Panel Development Services
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          SaaS admin panel development for teams that need a single control center: user and role management, analytics, reporting tables and subscription billing views. Dashboard projects start from $499.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
        <h2 className="text-2xl font-extrabold text-white">The Problem: Scattered Tools and No Clear Admin View</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          When a product grows, admin work spreads across spreadsheets, payment dashboards, email inboxes and one-off scripts. Support requests take longer because nobody can see the full picture of a customer or team.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          A custom SaaS admin panel puts users, subscriptions, activity and reporting in one place, with permissions that reflect who should be able to act on each record.
        </p>
      </section>

      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">What&apos;s Included in SaaS Admin Panel Development</h2>
          <p className="text-xs text-slate-400">Core building blocks of an admin dashboard.</p>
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
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-extrabold text-white">Custom SaaS Application Development</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            SaaS platforms deliver software through subscription-based access. Alongside the admin panel, a custom SaaS application can include customer portals, team workspaces, recurring billing, reporting tools and automated business workflows.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">SaaS Products and Business Use Cases</h3>
            <ul className="list-disc pl-5 text-sm text-slate-400 space-y-1">
              <li>Subscription-based software products and SaaS MVPs.</li>
              <li>Customer relationship management and internal business portals.</li>
              <li>Multi-user platforms with teams, permissions and separate workspaces.</li>
              <li>Booking, reporting and workflow automation applications.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Technical Deliverables</h3>
            <p className="text-sm text-slate-400">
              Depending on project requirements, the implementation can include a Next.js frontend, backend APIs, PostgreSQL or Supabase data storage, authentication, role-based permissions, Stripe billing integration, webhook handling and deployment configuration.
            </p>
          </div>
        </div>
      </section>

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
            Building the customer-facing product as well? The same stack is used for the full SaaS application, with{" "}
            <Link href="/services/nextjs-full-stack-developer" className="text-purple-400 underline hover:text-purple-300">full stack Next.js development services</Link>{" "}
            covering accounts, APIs and deployment.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Process: How a SaaS Admin Panel Is Built</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            The work moves from permissions and data structure to interface, integrations and launch.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {processSteps.map((step, index) => (
            <li key={step.title} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">Step {index + 1}</span>
              <h3 className="font-bold text-white">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">SaaS Dashboard Projects</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Case studies where admin panels, roles or operational dashboards were part of the build.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedProjects.map((project) => (
            <Link key={project.href} href={project.href} className="group p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/60 transition-all space-y-3">
              <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors">{project.label}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400">View case study <ArrowRight size={13} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Related Services &amp; Reading</h2>
        <div className="flex flex-wrap gap-3">
          {relatedServices.map((service) => (
            <Link key={service.href} href={service.href} className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-purple-500/60 hover:text-white">
              {service.label}
            </Link>
          ))}
        </div>
        {relatedPosts.length > 0 ? (
          <ul className="space-y-2">
            {relatedPosts.map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${getBlogPostSlug(post)}`} className="text-sm font-semibold text-purple-400 underline underline-offset-4 hover:text-purple-300">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-400">
            Related guides are published in the <Link href="/blog" className="text-purple-400 underline underline-offset-4 hover:text-purple-300">developer blog</Link>.
          </p>
        )}
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">SaaS Admin Panel Development FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Questions about scope, roles and technology.</p>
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
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Ready to Plan Your SaaS Admin Panel?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">Share the roles, data and workflows your panel needs, and I&apos;ll outline a scope and next steps.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all">
            Contact Me About Your Dashboard <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-purple-500/50 text-xs font-bold text-slate-200 hover:bg-purple-500/10 transition-all">
            Book SaaS Discovery Call
          </Link>
        </div>
      </div>
    </main>
  );
}
