import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteMetadata";
import { CheckCircle2, ArrowRight, Code2, Zap, ShieldCheck, Cpu } from "lucide-react";
import { withSocial } from "@/lib/seo";
import BreadcrumbJsonLd from "@/lib/BreadcrumbJsonLd";

export const metadata: Metadata = withSocial({
  title: "Hire a Next.js Full Stack Developer | Mohsin Shahzad",
  description: "Hire a Next.js full stack developer for production-ready web apps, authentication, database integrations and custom SaaS. Packages from $299.",
  alternates: {
    canonical: `${siteConfig.url}/services/nextjs-full-stack-developer`,
  },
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

export default function NextJsServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }, { name: "Next.js Full Stack Developer", path: "/services/nextjs-full-stack-developer" }]} />
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          Core Engineering Service
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Hire a Next.js Full Stack Developer
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Hire a Next.js full stack developer to build production-ready web applications, authentication systems, database integrations and custom SaaS products. Engagement packages start at $299.
        </p>
      </div>

      {/* Deliverables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Code2 className="text-blue-400" size={24} />
          <h3 className="text-base font-bold text-white">App Router Architecture</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Clean directory structures leveraging Server Actions, React Server Components (RSC), and dynamic SSR/SSG caching.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Zap className="text-amber-400" size={24} />
          <h3 className="text-base font-bold text-white">Core Web Vitals Optimization</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Image optimization, layout stability improvements, efficient rendering and performance reviews based on measured results.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <ShieldCheck className="text-emerald-400" size={24} />
          <h3 className="text-base font-bold text-white">Production Security</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Strict TypeScript type checks, environment variable protection, secure Auth cookies, and CORS configurations.</p>
        </div>
      </div>

      {/* Pricing Packages */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Pricing & Engagement Packages</h2>
          <p className="text-xs text-slate-400">Transparent pricing with no hidden costs. Select a package to start immediately.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => (
            <div key={idx} className={`p-6 rounded-3xl bg-slate-900/80 border ${pkg.popular ? "border-blue-500 shadow-lg shadow-blue-500/10 relative" : "border-slate-800"} flex flex-col justify-between space-y-6`}>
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
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-blue-400 shrink-0 mt-0.5" />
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
          <p className="text-sm text-slate-300">
            For a focused framework implementation, explore <Link href="/services/nextjs-development" className="text-blue-400 underline hover:text-blue-300">custom Next.js development services</Link>.
          </p>
        </div>
      </section>
      {/* CTA Box */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/80 to-slate-900 border border-blue-900/50 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need a Custom Next.js Solution?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">
          Have unique custom requirements, existing codebase refactoring, or specific API integrations? Let&apos;s schedule a technical discovery call.
        </p>
        <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/20">
          Book 30-Min Discovery Call <ArrowRight size={14} />
        </Link>
      </div>

      <div className="text-center pt-2">
        <p className="text-sm text-slate-400 mb-2">
          Need custom Next.js application architecture, performance optimization or integrations?
        </p>
        <Link
          href="/services/nextjs-development"
          className="text-sm font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4"
        >
          Explore Custom Next.js Development Services
        </Link>
      </div>

    </main>
  );
}
