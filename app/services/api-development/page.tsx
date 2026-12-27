import type { Metadata } from "next";
import Link from "next/link";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { Cpu, Lock, FileCode2, ArrowRight } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: "Node.js REST API Development Services | Backend Integrations",
  description: "Custom Node.js REST API development for backend integrations, secure authentication, scalable endpoints, and Swagger documentation.",
  path: "/services/api-development",
});

export default function ApiServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <ServiceSchema
        name="Node.js REST API Development"
        serviceType="Node.js REST API and backend integration development"
        description="Custom Node.js REST API development for backend integrations, secure authentication, scalable endpoints, and Swagger documentation."
        path="/services/api-development"
      />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
          Backend & Microservices
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Custom Node.js REST API Development
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Build secure Node.js REST APIs for web applications, backend integrations, and scalable services. Includes structured endpoints, authentication, and API documentation. Starting from $199.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Cpu className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Scalable Node.js API Endpoints</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Efficient Node.js API endpoints designed to handle application requests and backend integration workflows.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <FileCode2 className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">Swagger / OpenAPI Documentation</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Clear API specifications and interactive documentation to help frontend applications integrate with backend endpoints.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Lock className="text-purple-400" size={24} />
          <h2 className="text-base font-bold text-white">Secure API Authentication</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Secure token authentication, password hashing, rate limiting, and CORS policy setups.</p>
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
              <li>REST endpoints and request validation</li>
              <li>MongoDB or relational database integration</li>
              <li>Authentication, authorization, and role checks</li>
              <li>Third-party service and payment API integrations</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Backend Delivery and Maintenance</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Organized routes, controllers, and service layers</li>
              <li>Consistent error handling and response formats</li>
              <li>Environment-based configuration</li>
              <li>API documentation and integration guidance</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          For Python-based asynchronous APIs, typed request validation, and FastAPI projects, explore
          <Link href="/services/python" className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 ml-1">Python FastAPI development</Link>.
        </p>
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
