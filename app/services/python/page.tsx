import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs } from "@/lib/internalLinks";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";
import { Cpu, Lock, FileCode2, ArrowRight } from "lucide-react";

const PATH = "/services/python";
const PAGE_TITLE = "Python FastAPI Development | Async APIs & AI Services";
const PAGE_DESCRIPTION =
  "Python FastAPI development for asynchronous REST APIs, Pydantic validation, JWT authentication, OpenAPI docs and AI or data-processing services.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "Python FastAPI development",
    "FastAPI developer",
    "async Python API",
    "Python AI backend",
    "Pydantic API development",
  ],
});

const faqs = [
  {
    question: "What kinds of projects use FastAPI?",
    answer:
      "FastAPI suits asynchronous REST services, AI and data-processing backends, document ingestion pipelines and integrations that call model providers or other Python libraries. It can also serve a standalone API for a Next.js or mobile frontend.",
  },
  {
    question: "What does a Python FastAPI service include?",
    answer:
      "A typical service includes typed Pydantic request and response models, async route handlers, dependency injection, authentication, database access, error handling, OpenAPI documentation and environment-based configuration.",
  },
  {
    question: "How is FastAPI different from a Node.js API?",
    answer:
      "Both can expose REST endpoints. FastAPI is often chosen when the project benefits from Python's ecosystem for embeddings, document parsing, data processing or ML libraries, while Node.js is a common choice for JavaScript-centric application backends. The right option depends on your team and workload.",
  },
  {
    question: "Can you connect FastAPI to an existing Next.js app?",
    answer:
      "Yes. The Next.js frontend can call the FastAPI service through server-side route handlers or server actions, which keeps API keys and service credentials on the server and enforces validation and usage limits.",
  },
];

const relatedProjects = getProjectsBySlugs([
  "mohsin-ai-freelancer-assistant",
  "ai-seo-orchestrator",
]);

export default function PythonServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "Python FastAPI Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "Python FastAPI Development",
            serviceType: "Python FastAPI API and AI service development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-400 bg-sky-950/60 px-3 py-1 rounded-full border border-sky-800/60">
          Python &amp; FastAPI
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Python FastAPI Development Services
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Asynchronous Python APIs and AI-oriented services built with FastAPI and Pydantic. Typed endpoints, generated OpenAPI docs and secure backend configuration, starting from $199.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-left">
        <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400">Quick answer</h2>
        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
          I build Python FastAPI services for teams that need asynchronous APIs, typed request validation or a Python layer behind AI and data workflows.
          The work covers FastAPI routes, Pydantic models, authentication, database access and generated OpenAPI documentation.
          FastAPI projects typically start from $199.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Cpu className="text-sky-400" size={24} />
          <h2 className="text-base font-bold text-white">Async FastAPI Endpoints</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Asynchronous Python routes for concurrent I/O, background jobs and calls to model providers or data pipelines.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <FileCode2 className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">Pydantic Validation &amp; OpenAPI</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Typed request and response models that reject bad input early and generate interactive FastAPI documentation.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Lock className="text-purple-400" size={24} />
          <h2 className="text-base font-bold text-white">FastAPI Security</h2>
          <p className="text-xs text-slate-400 leading-relaxed">OAuth2 password flow with JWT tokens, hashed passwords, scoped dependencies and CORS configuration.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Python FastAPI Backend and AI Service Engineering</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            FastAPI is a Python framework for building API services with type hints, request validation, and generated OpenAPI documentation. It can be used for application backends, data processing services, and integrations with Python-based tools.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">FastAPI Application Features</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Typed request and response models with Pydantic</li>
              <li>Async endpoints where asynchronous I/O is appropriate</li>
              <li>Dependency injection and reusable route logic</li>
              <li>Database connectivity and data validation</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Python API Integration</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>JWT-based authentication and scoped access controls</li>
              <li>Integration with AI providers and external services</li>
              <li>OpenAPI documentation and endpoint testing</li>
              <li>Configuration for deployment environments</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          If your project uses a JavaScript backend or needs Express REST endpoints, see{" "}
          <Link href="/services/api-development" className="text-sky-400 hover:text-sky-300 underline underline-offset-4">Node.js REST API development</Link>.
        </p>
      </section>

      {relatedProjects.length > 0 && (
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-white">Python &amp; FastAPI Projects</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Case studies whose stack includes Python and FastAPI.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedProjects.map((project) => (
              <Link key={project.href} href={project.href} className="group p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/60 transition-all space-y-3">
                <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors">{project.label}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400">View case study <ArrowRight size={13} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Python FastAPI Development FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Questions about FastAPI projects, fit and integrations.</p>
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
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need Python FastAPI Services?</h2>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-all">
          Request Python Development Proposal <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
