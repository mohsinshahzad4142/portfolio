import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Cpu, Sparkles } from "lucide-react";
import JsonLd from "@/app/components/JsonLd";
import { getProjectsBySlugs, getRelatedServicesForPost } from "@/lib/internalLinks";
import { getBlogPostSlug, getRelatedPublishedPosts } from "@/lib/publicBlogs";
import { absoluteUrl, createBreadcrumbJsonLd, createSeoMetadata, createServiceJsonLd } from "@/lib/seoMetadata";
import { getFaqSchema } from "@/lib/siteMetadata";

const PATH = "/services/ai-web-app";
const PAGE_TITLE = "RAG Chatbot & FastAPI AI App Development";
const PAGE_DESCRIPTION = "RAG chatbot development and FastAPI AI apps: document ingestion, embeddings, vector search, secure LLM integration and Next.js chat interfaces.";

export const metadata: Metadata = createSeoMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "RAG chatbot development",
    "FastAPI AI apps",
    "custom LLM integration",
    "vector database development",
    "AI chatbot Next.js",
  ],
});

const included = [
  {
    icon: Bot,
    iconClass: "text-sky-400",
    title: "Custom AI Chatbots",
    body: "Streaming UI chat interfaces with custom knowledge bases and retrieval-augmented generation (RAG).",
  },
  {
    icon: Sparkles,
    iconClass: "text-amber-400",
    title: "AI Content & Workflow Tools",
    body: "Automated text summarization, document analysis, vision models, and batch data processing.",
  },
  {
    icon: Cpu,
    iconClass: "text-emerald-400",
    title: "Vector DB & Pinecone",
    body: "Semantic search and document embeddings storage using Pinecone, Supabase Vector, or ChromaDB.",
  },
];

const processSteps = [
  {
    title: "Define the knowledge sources",
    body: "Identify which documents, product pages or records the assistant should use, and how often they change.",
  },
  {
    title: "Build the ingestion pipeline",
    body: "Parse documents, split them into chunks, generate embeddings and store them in the selected vector database.",
  },
  {
    title: "Create the FastAPI AI service",
    body: "Expose typed retrieval, chat and ingestion endpoints with Pydantic models, authentication and clear error handling.",
  },
  {
    title: "Connect the Next.js interface",
    body: "Add streaming responses, conversation history, source citations and loading states inside your existing web app.",
  },
  {
    title: "Test and monitor",
    body: "Check retrieval relevance, tune prompts, review usage limits and log failures before rolling the feature out.",
  },
];

const relatedProjects = getProjectsBySlugs([
  "ai-resume-studio",
  "mohsin-ai-freelancer-assistant",
  "ai-seo-orchestrator",
]);

const faqs = [
  {
    question: "What is RAG chatbot development?",
    answer: "Retrieval-augmented generation (RAG) connects a language model to your own documents or data. Before answering, the chatbot retrieves relevant passages and passes them to the model as context, which helps it respond from approved information instead of guessing.",
  },
  {
    question: "Why use FastAPI for an AI app?",
    answer: "FastAPI is a Python web framework with typed request models, automatic OpenAPI documentation and async endpoints. It fits AI workloads that already rely on Python libraries such as embedding models, document parsers or orchestration tools.",
  },
  {
    question: "Which vector databases do you work with?",
    answer: "The vector store is chosen around scale, hosting preferences and the existing stack. Common options include Pinecone, Supabase Vector (pgvector) and ChromaDB, with the embedding provider selected during scoping.",
  },
  {
    question: "Can RAG be added to an existing web application?",
    answer: "Yes. The retrieval service can be added behind your existing app, or a standalone Next.js interface can be created and connected to your authentication and data. The first step is reviewing your document sources and access rules.",
  },
];

export default async function AiPage() {
  const relatedPosts = await getRelatedPublishedPosts(["RAG", "FastAPI", "AI"], 3);
  const relatedServices = getRelatedServicesForPost({ title: "RAG chatbot FastAPI AI", tags: ["RAG", "FastAPI", "AI", "Next.js"] })
    .filter((service) => service.href !== PATH);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <JsonLd
        data={[
          createBreadcrumbJsonLd([
            { name: "Home", url: absoluteUrl("/") },
            { name: "Services", url: absoluteUrl("/services") },
            { name: "RAG Chatbot & FastAPI AI App Development", url: absoluteUrl(PATH) },
          ]),
          createServiceJsonLd({
            name: "RAG Chatbot & FastAPI AI App Development",
            serviceType: "RAG chatbot development and FastAPI AI application development",
            description: PAGE_DESCRIPTION,
            path: PATH,
          }),
          getFaqSchema(faqs),
        ]}
      />

      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-400 bg-sky-950/60 px-3 py-1 rounded-full border border-sky-800/60">
          AI &amp; LLM Integration
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          RAG Chatbot Development &amp; FastAPI AI Apps
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Build production-ready AI features with RAG chatbot development, FastAPI AI apps and custom LLM integrations. Connect your own documents, embeddings and vector search to a Next.js interface.
        </p>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
        <h2 className="text-2xl font-extrabold text-white">The Problem: Chatbots That Guess Instead of Answer</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          A general-purpose model does not know your product documentation, policies or customer records. Without relevant context, it can sound confident while being wrong, which is risky for support and internal tools.
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          RAG chatbot development gives the model a way to look things up first: your content is indexed, the most relevant passages are retrieved for each question, and the answer can point back to its sources.
        </p>
      </section>

      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">What&apos;s Included in a RAG or FastAPI AI Build</h2>
          <p className="text-xs text-slate-400">From document ingestion to a usable AI interface.</p>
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
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Standard AI Web Apps: Chatbots, Content Generation &amp; Model APIs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Not every AI feature needs a retrieval pipeline. Many products need a model connected securely to an existing interface: a support chatbot, an AI writing or summarising tool, document analysis, or an automation step that calls OpenAI or Gemini and returns structured output.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">What&apos;s Included in Standard AI Web Apps</h3>
            <ul className="list-disc pl-5 text-sm text-slate-300 space-y-2">
              <li>OpenAI GPT and Gemini API integration</li>
              <li>Real-time streaming UI with the Vercel AI SDK</li>
              <li>Prompt engineering and structured response parsing</li>
              <li>AI document, resume and content analysis</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Implementation Considerations</h3>
            <ul className="list-disc pl-5 text-sm text-slate-300 space-y-2">
              <li>Server-side API key handling and usage limits</li>
              <li>Prompt design and structured response validation</li>
              <li>Loading, error and streaming UI states</li>
              <li>Model choice and cost reviewed against expected usage</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white">Common AI Application Use Cases</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-300">
            <li>Customer support and conversational chat interfaces</li>
            <li>AI-assisted content and document processing</li>
            <li>Resume analysis and structured text extraction</li>
            <li>Workflow automation using model API responses</li>
          </ul>
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Custom RAG Development and Knowledge-Based AI</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Retrieval-augmented generation connects an LLM to selected external knowledge sources. A retrieval workflow can prepare relevant context for a model before it generates a response, helping applications answer questions using supplied business documents and data.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">RAG Pipeline Components</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Document ingestion, text extraction, and chunking</li>
              <li>Embedding generation and vector storage</li>
              <li>Similarity retrieval and context assembly</li>
              <li>LLM response generation and source-aware output</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Integration and Evaluation</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Connect selected LLM and embedding providers</li>
              <li>Configure vector search with a suitable database</li>
              <li>Test retrieval relevance and response quality</li>
              <li>Handle API errors, access control, and data updates</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">FastAPI AI Apps: Python Services Behind Your AI Features</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Python has a strong ecosystem for document parsing, embeddings and model orchestration. FastAPI exposes those capabilities as typed HTTP services that your Next.js application can call securely.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">FastAPI Service Layer</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Typed request and response models with Pydantic</li>
              <li>Async endpoints for chat, embedding and ingestion jobs</li>
              <li>OpenAPI documentation generated from the routes</li>
              <li>Authentication, rate limits and environment-based config</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
            <h3 className="font-bold text-white">Next.js Chat Interface</h3>
            <ul className="list-disc pl-5 text-xs text-slate-300 space-y-2">
              <li>Streaming answers with loading and error states</li>
              <li>Conversation history and suggested follow-up questions</li>
              <li>Source citations linked to the original documents</li>
              <li>Server-side API keys with usage limits and logging</li>
            </ul>
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white">When Do You Need Custom LLM Integration?</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Consider a custom LLM or RAG solution when a standard chatbot is not enough and the application needs to retrieve information from private documents, product knowledge, internal resources, or structured business data. The required architecture depends on data volume, privacy requirements, retrieval quality, and expected usage.
          </p>
          <p className="text-xs text-slate-400">
            Standard chatbots, content generation and model API integrations can run directly on OpenAI or Gemini APIs. A retrieval pipeline is added only when answers must come from your own documents or data.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Process: From Documents to a Working RAG Chatbot</h2>
          <p className="text-sm text-slate-300 leading-relaxed">A practical path that keeps retrieval quality visible at every stage.</p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {processSteps.map((step, index) => (
            <li key={step.title} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Step {index + 1}</span>
              <h3 className="font-bold text-white">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">AI Projects</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Case studies that use LLM integration and Python services.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedProjects.map((project) => (
            <Link key={project.href} href={project.href} className="group p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/60 transition-all space-y-3">
              <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors">{project.label}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{project.description}</p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400">View case study <ArrowRight size={13} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-white">Related Services &amp; Reading</h2>
        <div className="flex flex-wrap gap-3">
          {relatedServices.map((service) => (
            <Link key={service.href} href={service.href} className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-500/60 hover:text-white">
              {service.label}
            </Link>
          ))}
        </div>
        {relatedPosts.length > 0 ? (
          <ul className="space-y-2">
            {relatedPosts.map((post) => (
              <li key={post.id}>
                <Link href={`/blog/${getBlogPostSlug(post)}`} className="text-sm font-semibold text-sky-400 underline underline-offset-4 hover:text-sky-300">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-400">
            Step-by-step AI guides are published in the <Link href="/blog" className="text-sky-400 underline underline-offset-4 hover:text-sky-300">developer blog</Link>.
          </p>
        )}
      </section>

      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-2xl font-extrabold text-white">RAG Chatbot &amp; FastAPI AI FAQs</h2>
          <p className="text-sm text-slate-300 leading-relaxed">Common questions about retrieval, vector databases and Python AI services.</p>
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
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Want to Embed AI Capabilities in Your App?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">Describe the documents, users and workflow you have in mind, and I&apos;ll suggest a practical RAG or FastAPI architecture.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-all">
            Contact Me About Your AI App <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-sky-500/50 text-xs font-bold text-slate-200 hover:bg-sky-500/10 transition-all">
            Discuss AI Integration
          </Link>
        </div>
      </div>
    </main>
  );
}
