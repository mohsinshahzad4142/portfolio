import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs } from "@/lib/internalLinks";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";
import { Server, Lock, FileCode2, ArrowRight } from "lucide-react";

const PATH = "/services/api-development";
const PAGE_TITLE = "Node.js REST API Development | Express & TypeScript";
const PAGE_DESCRIPTION =
  "Node.js REST API development with Express, TypeScript, secure authentication, database integration and OpenAPI documentation for web and mobile apps.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "Node.js REST API development",
    "Express API developer",
    "TypeScript backend development",
    "REST API development services",
    "Node.js backend developer",
  ],
});

const faqs = [
  {
    question: "What does a Node.js REST API project include?",
    answer:
      "A typical build includes resource planning, Express routes and controllers, request validation, authentication, database integration, error handling, OpenAPI or Swagger documentation and deployment configuration.",
  },
  {
    question: "Which Node.js frameworks and databases do you use?",
    answer:
      "APIs are usually built with Node.js, Express and TypeScript, with PostgreSQL (via Prisma), MongoDB or another database selected around the data. Auth can use JWT or secure session cookies.",
  },
  {
    question: "Can you integrate a third-party service or webhook?",
    answer:
      "Yes. Payment providers, email services, CRMs and other external APIs can be integrated with server-side validation, retries and webhook signature checks where the provider supports them.",
  },
  {
    question: "Can you add a Node.js API to an existing frontend?",
    answer:
      "Yes. The API can be built alongside an existing React, Next.js or mobile frontend, or replace a legacy backend gradually while the current application keeps running.",
  },
];

const relatedProjects = getProjectsBySlugs([
  "pharmacy-management-system",
  "school-fee-management-system",
  "aesthetic-gym",
]);

export default function ApiServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "Node.js REST API Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "Node.js REST API Development",
            serviceType: "Node.js REST API and Express backend development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
          Node.js API Engineering
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Node.js REST API Development Services
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Secure Node.js and Express REST APIs for web apps, dashboards and integrations. Structured endpoints, authentication and API documentation, starting from $199.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-left">
        <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-400">Quick answer</h2>
        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
          I build Node.js REST APIs for startups and teams that need a secure backend behind a web app, dashboard or mobile client.
          The work covers Express routes, request validation, authentication, database models and documented endpoints.
          API projects typically start from $199.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Server className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Express REST Endpoints</h2>
          <p className="text-xs text-slate-400 leading-relaxed">TypeScript routes, controllers and middleware with validation, pagination and consistent response shapes.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <FileCode2 className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">OpenAPI / Swagger Documentation</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Typed request and response schemas with interactive docs so frontend and mobile clients can integrate without guesswork.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Lock className="text-purple-400" size={24} />
          <h2 className="text-base font-bold text-white">Node.js Authentication &amp; Access Control</h2>
          <p className="text-xs text-slate-400 leading-relaxed">JWT or secure session auth, hashed passwords, role checks, rate limiting and CORS rules.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Node.js Backend Development for Web Applications</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            A well-structured backend API connects frontend interfaces with databases, authentication systems, and external services. Node.js is suitable for building JavaScript-based backend services that support web applications and integration workflows.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">API Features and Data Flow</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Express REST endpoints and request validation</li>
              <li>PostgreSQL with Prisma, MongoDB or another database</li>
              <li>Authentication, authorization, and role checks</li>
              <li>Third-party service, webhook and payment API integrations</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Backend Delivery and Maintenance</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Organized routes, controllers, and service layers</li>
              <li>Consistent error handling and response formats</li>
              <li>Environment-based configuration and deployment setup</li>
              <li>API documentation and integration guidance</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          For Python-based asynchronous APIs, typed request validation, and FastAPI projects, explore{" "}
          <Link href="/services/python" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4">Python FastAPI development</Link>.
        </p>
      </section>

      {relatedProjects.length > 0 && (
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-white">Node.js Projects</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Case studies whose stack includes Node.js or Express.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
          <h2 className="text-2xl font-extrabold text-white">Node.js API Development FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Questions about scope, stack and integrations.</p>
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
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need Custom Node.js REST APIs?</h2>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all">
          Request Node.js API Proposal <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
