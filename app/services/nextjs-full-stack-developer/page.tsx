import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, ShieldCheck, Zap } from "lucide-react";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs, getRelatedServicesForPost } from "@/lib/internalLinks";
import { getBlogPostSlug, getRelatedPublishedPosts } from "@/lib/publicBlogs";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";

const PATH = "/services/nextjs-full-stack-developer";
const PAGE_TITLE = "Next.js Development Services | Full Stack Developer";
const PAGE_DESCRIPTION = "Next.js development services for full stack web apps: App Router architecture, auth, databases, REST APIs and Vercel deployment.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "Next.js development services",
    "Next.js full stack developer",
    "hire Next.js developer",
    "Next.js App Router development",
    "full stack web application development",
  ],
});

const packages = [
  {
    name: "Starter Next.js App",
    price: "$299",
    desc: "Ideal for landing pages, portfolio sites, or MVP web apps requiring high speed and SEO.",
    features: [
      "Up to 5 Dynamic Pages (App Router)",
      "100% Mobile Responsive Tailwind CSS UI",
      "Core Web Vitals & Technical SEO Setup",
      "Basic Contact Form with Email Notifications",
      "Vercel Deployment & SSL Integration"
    ]
  },
  {
    name: "Production Web App",
    price: "$599",
    popular: true,
    desc: "Complete full-stack application with authentication, database models, and API integrations.",
    features: [
      "Up to 12 Dynamic Pages & Layouts",
      "NextAuth / Firebase Authentication",
      "PostgreSQL / Supabase / MongoDB Integration",
      "Server Actions & Optimized REST API Routes",
      "JSON-LD Schema & Advanced Meta Optimization",
      "30 Days Post-Launch Support"
    ]
  },
  {
    name: "Enterprise Custom SaaS",
    price: "$999+",
    desc: "Full-scale custom SaaS with subscription billing, admin dashboard, and AI capabilities.",
    features: [
      "Unlimited Dynamic Pages & Components",
      "Stripe / Paypal Recurring Subscription Setup",
      "Role-Based Access Control (Admin / Client)",
      "OpenAI / Custom AI Microservices Integration",
      "Custom Caching & Redis Database Setup",
      "Priority Direct Developer Support"
    ]
  }
];

const included = [
  {
    icon: Code2,
    iconClass: "text-blue-400",
    title: "App Router Architecture",
    body: "Clean directory structures leveraging Server Actions, React Server Components (RSC), and dynamic SSR/SSG caching.",
  },
  {
    icon: Zap,
    iconClass: "text-amber-400",
    title: "Core Web Vitals Optimization",
    body: "Image optimization, layout stability improvements, efficient rendering and performance reviews based on measured results.",
  },
  {
    icon: ShieldCheck,
    iconClass: "text-emerald-400",
    title: "Production Security",
    body: "Strict TypeScript type checks, environment variable protection, secure Auth cookies, and CORS configurations.",
  },
];

const processSteps = [
  {
    title: "Scope and architecture",
    body: "Review the routes, user roles, data models and third-party integrations your product needs, then agree on what ships first.",
  },
  {
    title: "Interface and data layer",
    body: "Build the responsive Next.js pages, reusable components, database schema, authentication and server-side validation.",
  },
  {
    title: "APIs and integrations",
    body: "Connect route handlers, server actions, payments, email or AI services with typed request and response handling.",
  },
  {
    title: "Checks before launch",
    body: "Test key flows, metadata, structured data, accessibility, error states and performance on mobile and desktop.",
  },
  {
    title: "Deployment and handover",
    body: "Configure environment variables, deploy to Vercel, and walk through the codebase and admin workflows so your team can maintain it.",
  },
];

const relatedProjects = getProjectsBySlugs([
  "smart-clinic-erp",
  "pharmacy-management-system",
  "school-fee-management-system",
]);

const faqs = [
  {
    question: "What does a Next.js development service include?",
    answer: "A typical engagement covers application architecture, responsive App Router pages, server-side data fetching, authentication, database integration, API routes or server actions, technical SEO foundations and deployment.",
  },
  {
    question: "Can you work on an existing Next.js codebase?",
    answer: "Yes. Existing projects can be extended, refactored or migrated to the App Router. I review the current structure, dependencies and deployment setup before proposing changes.",
  },
  {
    question: "Which databases and auth providers do you use with Next.js?",
    answer: "Projects commonly use PostgreSQL, Supabase, Firebase or MongoDB for data, with authentication selected around your requirements. The final stack is agreed during scoping.",
  },
  {
    question: "How do you handle SEO in a Next.js build?",
    answer: "Metadata, canonical URLs, sitemaps, robots rules, structured data and heading structure are set up during development. Core Web Vitals and crawlability are reviewed with Search Console and PageSpeed Insights.",
  },
];

export default async function NextJsServicePage() {
  const relatedPosts = await getRelatedPublishedPosts(["Next.js", "Full Stack"], 3);
  const relatedServices = getRelatedServicesForPost({ title: "Next.js full stack", tags: ["Next.js", "SaaS", "SEO"] })
    .filter((service) => service.href !== PATH);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "Next.js Development Services", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "Next.js Development Services",
            serviceType: "Next.js full stack web application development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          Core Engineering Service
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Next.js Development Services for Full Stack Web Apps
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Next.js development services for teams that need a complete web application: App Router pages, server-side data, authentication, APIs and deployment. Engagement packages start at $299.
        </p>
      </div>

      {/* Problem */}
      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
        <h2 className="text-2xl font-extrabold text-white">The Problem: Prototypes That Are Hard to Ship</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Many projects start as a fast front-end prototype, then stall when real users arrive. Authentication is bolted on late. Data lives in spreadsheets or client state. Pages render slowly on mobile, and search engines see an empty shell.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          Next.js development services bring the interface, server logic and data layer together from the start, so the application you launch is the same one you can extend.
        </p>
      </section>

      {/* What is included */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">What&apos;s Included in Next.js Development</h2>
          <p className="text-xs text-slate-400">The technical foundations every engagement is built on.</p>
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

      {/* Pricing Packages */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Pricing &amp; Engagement Packages</h2>
          <p className="text-xs text-slate-400">Transparent pricing with no hidden costs. Select a package to start immediately.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.name} className={`p-6 rounded-3xl bg-slate-900/80 border ${pkg.popular ? "border-blue-500 shadow-lg shadow-blue-500/10 relative" : "border-slate-800"} flex flex-col justify-between space-y-6`}>
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider text-white bg-blue-600 px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                <div className="text-3xl font-extrabold text-blue-400">{pkg.price}</div>
                <p className="text-xs text-slate-400 leading-relaxed">{pkg.desc}</p>
                <ul className="space-y-2.5 text-xs text-slate-300 pt-2">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/contact" className={`w-full py-3 rounded-xl font-bold text-xs text-center transition-all ${pkg.popular ? "bg-blue-600 hover:bg-blue-500 text-white" : "bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800"}`}>
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>

      <section className="space-y-5">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2 className="text-2xl font-extrabold text-white">Full Stack Next.js Development: Frontend, Backend and Data</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            A full stack Next.js application connects the user interface with server-side logic, data storage and external services. The architecture is planned around the product requirements rather than adding unnecessary infrastructure.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Frontend and Application UI</h3>
            <p className="text-sm text-slate-400">Responsive React components, App Router layouts, forms, dashboards and reusable interface patterns.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Backend and API Logic</h3>
            <p className="text-sm text-slate-400">Route handlers, server actions, input validation, business logic and third-party API connections.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Authentication and Data</h3>
            <p className="text-sm text-slate-400">User authentication, access control and database integration based on the selected provider.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Deployment and Maintainability</h3>
            <p className="text-sm text-slate-400">Environment configuration, production deployment preparation and maintainable project structure.</p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">Who Should Hire a Next.js Full Stack Developer?</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Startups building an MVP, businesses replacing manual workflows and product teams extending an existing platform can use full stack development to bring frontend and backend work together.
          </p>
          <h3 className="text-lg font-bold text-white">What Should Your Project Brief Include?</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Describe the target users, required pages, main workflows, user roles, preferred integrations and any existing codebase. This helps define the scope and select an appropriate package or custom engagement.
          </p>
          <h3 className="text-lg font-bold text-white">Common Next.js Development Use Cases</h3>
          <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300">
            <li>Business websites, landing pages and professional portfolios.</li>
            <li>Custom dashboards, customer portals and SaaS interfaces.</li>
            <li>Content platforms with dynamic routes and structured metadata.</li>
            <li>Web applications connected to databases and external APIs.</li>
          </ul>
          <p className="text-sm text-slate-300">
            Need a smaller scope or a different stack? Compare all <Link href="/services" className="text-blue-400 underline hover:text-blue-300">development services and starting prices</Link>.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Process: From Brief to Deployment</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Every Next.js project follows the same five stages, adjusted to the size of the engagement.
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

      {/* Related projects */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Projects Built With Next.js</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Case studies that show how these services are applied in complete applications.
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

      {/* Related services and reading */}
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
            Practical Next.js guides are published in the <Link href="/blog" className="text-blue-400 underline underline-offset-4 hover:text-blue-300">developer blog</Link>.
          </p>
        )}
      </section>

      {/* FAQs */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Next.js Development Services FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Common questions before starting a Next.js project.</p>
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

      {/* CTA Box */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/80 to-slate-900 border border-blue-900/50 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need a Custom Next.js Solution?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">
          Have unique custom requirements, existing codebase refactoring, or specific API integrations? Share the scope and I&apos;ll reply with next steps.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/20">
            Contact Me About Your Project <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-blue-500/50 text-xs font-bold text-slate-200 hover:bg-blue-500/10 transition-all">
            Book 30-Min Discovery Call
          </Link>
        </div>
      </div>

      <div className="text-center pt-2">
        <p className="text-sm text-slate-400 mb-2">
          Also reviewing speed, metadata and structured data?
        </p>
        <Link
          href="/services/nextjs-seo"
          className="text-sm font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4"
        >
          Explore Next.js SEO &amp; Performance Optimization
        </Link>
      </div>

    </main>
  );
}
