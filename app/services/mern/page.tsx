import type { Metadata } from "next";
import Link from "next/link";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { Server, Database, Code, ArrowRight } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: "MERN Stack Development | MongoDB, React & Node.js",
  description: "Build scalable MERN stack applications using MongoDB, Express, React, and Node.js, with REST APIs, JWT authentication, and custom database design.",
  path: "/services/mern",
});

export default function MernServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <ServiceSchema
        name="MERN Stack Development"
        serviceType="MERN stack web application development"
        description="Build scalable MERN stack applications using MongoDB, Express, React, and Node.js, with REST APIs, JWT authentication, and custom database design."
        path="/services/mern"
      />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/60">
          Full Stack Architecture
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Full-Stack MERN Development Services
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Custom Web Apps, Single Page Applications (SPAs), and RESTful microservices built with MongoDB, Express, React, and Node.js. Starting from $399.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Database className="text-indigo-400" size={24} />
          <h2 className="text-base font-bold text-white">MongoDB Data Modeling</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Efficient Schema modeling, Mongoose aggregation pipelines, and indexing for high query throughput.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Server className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Node.js / Express Backends</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Robust modular Express server architecture with middleware validation, JWT auth, and error logging.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Code className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">React Frontend UI</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Interactive state management with Redux Toolkit / React Query, fast rendering, and reusable component libraries.</p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-extrabold text-white">Custom MERN Stack Web Application Development</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            The MERN stack combines MongoDB, Express.js, React and Node.js to build JavaScript-based web applications. A shared language across the frontend and backend can simplify development and support reusable application logic.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">SaaS and Customer Portals</h3>
            <p className="text-sm text-slate-400">Build account-based applications with dashboards, protected routes and user-specific data.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Admin and Management Systems</h3>
            <p className="text-sm text-slate-400">Create CRUD workflows, searchable records, reporting interfaces and administrative controls.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">REST API Integrations</h3>
            <p className="text-sm text-slate-400">Connect frontend applications with backend services, third-party APIs and database operations.</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white">Authentication and Permissions</h3>
            <p className="text-sm text-slate-400">Implement protected endpoints, token-based authentication, input validation and role-based access.</p>
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">MERN Stack Architecture and Development</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            React handles the user interface, Node.js runs the server-side JavaScript environment, Express.js organizes API routes and middleware, and MongoDB stores application data. Mongoose can be used for schema definitions, validation and database queries where appropriate.
          </p>
          <h3 className="text-lg font-bold text-white">Development Workflow</h3>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-300">
            <li>Define application requirements, user roles and data models.</li>
            <li>Design the React interface and reusable components.</li>
            <li>Develop Express APIs, backend logic and MongoDB integration.</li>
            <li>Connect frontend and backend, then test key user workflows.</li>
            <li>Configure environment variables and production deployment.</li>
          </ol>
          <p className="text-sm text-slate-300">
            If your project needs a dedicated backend service rather than a complete MERN application, explore <Link href="/services/api-development" className="text-indigo-400 underline hover:text-indigo-300">Node.js REST API development</Link>.
          </p>
        </div>
      </section>
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Looking for a Reliable MERN Stack Engineer?</h2>
        <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all">
          Book Technical Discovery Call <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
