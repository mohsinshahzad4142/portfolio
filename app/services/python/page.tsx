import type { Metadata } from "next";
import Link from "next/link";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { Cpu, Lock, FileCode2, ArrowRight } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: "Python FastAPI Development | APIs & Microservices",
  description: "Develop scalable Python FastAPI services, asynchronous REST APIs, secure authentication, Pydantic validation, and production-ready microservices.",
  path: "/services/python",
});

export default function PythonServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <ServiceSchema
        name="Python FastAPI Development"
        serviceType="Python FastAPI API and microservice development"
        description="Develop scalable Python FastAPI services, asynchronous REST APIs, secure authentication, Pydantic validation, and production-ready microservices."
        path="/services/python"
      />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
          Backend & Microservices
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Python FastAPI Development & Microservices
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Build asynchronous Python REST APIs and microservices with FastAPI and Pydantic validation. Get structured endpoints, API documentation, and secure backend services. Starting from $199.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Cpu className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Asynchronous FastAPI Performance</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Build asynchronous Python endpoints for concurrent requests and integration with AI-powered application services.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <FileCode2 className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">FastAPI Swagger / OpenAPI Docs</h2>
          <p className="text-xs text-slate-400 leading-relaxed">FastAPI-generated interactive API documentation helps frontend applications understand and integrate available endpoints.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Lock className="text-purple-400" size={24} />
          <h2 className="text-base font-bold text-white">Python API Authentication</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Secure token authentication, password hashing, rate limiting, and CORS policy setups.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Python FastAPI Backend and REST API Engineering</h2>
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
              <li>JWT-based authentication and access controls</li>
              <li>Integration with external APIs and services</li>
              <li>OpenAPI documentation and endpoint testing</li>
              <li>Configuration for deployment environments</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          If your project uses a JavaScript backend or needs Node.js REST endpoints, see
          <Link href="/services/api-development" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 ml-1">Node.js API development</Link>.
        </p>
      </section>
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Need Python FastAPI Microservices?</h2>
        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all">
          Request Python Development Proposal <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
