import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";
import { Server, Database, Code, ArrowRight } from "lucide-react";

const PATH = "/services/mern";
const PAGE_TITLE = "MERN Stack Development | MongoDB, React & Node.js";
const PAGE_DESCRIPTION =
  "MERN stack development with MongoDB, Express, React and Node.js: REST APIs, JWT authentication, custom data models and deployment.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    question: "What is the MERN stack used for?",
    answer:
      "MERN (MongoDB, Express, React, Node.js) is used to build JavaScript web applications where the frontend and backend share one language. It fits data-driven apps such as portals, dashboards, booking tools and REST API backends.",
  },
  {
    question: "When should I choose MERN instead of Next.js?",
    answer:
      "MERN suits projects with an existing React single-page app and a separate Express API, or teams standardised on MongoDB. A Next.js full stack app is often simpler when server rendering, SEO and a single codebase matter more.",
  },
  {
    question: "Can you work on an existing MERN application?",
    answer:
      "Yes. Existing React and Express codebases can be reviewed for structure, security, data modelling and performance, then extended or refactored in stages, with the current codebase preserved where it makes sense.",
  },
  {
    question: "How is authentication handled in a MERN app?",
    answer:
      "Authentication usually uses JWT or session cookies with hashed passwords, protected API routes and role checks on the server. Token storage and CORS rules are configured to reduce common security risks.",
  },
];

export default function MernServicePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "MERN Stack Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "MERN Stack Development",
            serviceType: "MERN stack web application development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/60">
          Full Stack JavaScript
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Full-Stack MERN Development Services
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Custom web apps, single page applications and REST APIs built with MongoDB, Express, React and Node.js.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-left">
        <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-400">Quick answer</h2>
        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
          I build full stack web applications with MongoDB, Express, React and Node.js for startups and teams that want one JavaScript stack across the frontend and backend.
          Typical work includes customer portals, admin systems, REST APIs and authentication with protected routes.
          The stack suits data-driven products where a separate React client and Node.js API make sense.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Database className="text-indigo-400" size={24} />
          <h2 className="text-base font-bold text-white">MongoDB Data Modelling</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Schema design, Mongoose models, aggregation pipelines and indexes for the query patterns your app needs.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Server className="text-emerald-400" size={24} />
          <h2 className="text-base font-bold text-white">Node.js / Express Backends</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Modular Express routes and middleware with validation, JWT authentication and consistent error responses.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Code className="text-blue-400" size={24} />
          <h2 className="text-base font-bold text-white">React Frontend UI</h2>
          <p className="text-xs text-slate-400 leading-relaxed">Interactive React interfaces with state management, forms and reusable component libraries.</p>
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
            If your project needs a dedicated backend service rather than a complete MERN application, explore{" "}
            <Link href="/services/api-development" className="text-indigo-400 underline hover:text-indigo-300">Node.js REST API development</Link>.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">MERN Stack Development FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Questions about the stack, fit and existing codebases.</p>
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
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Looking for a Reliable MERN Stack Engineer?</h2>
        <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all">
          Book Technical Discovery Call <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
