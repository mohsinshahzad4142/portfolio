import Link from "next/link";
import { Cpu, Bot, Sparkles, ArrowRight } from "lucide-react";
import { withSocial } from "@/lib/seo";
import BreadcrumbJsonLd from "@/lib/BreadcrumbJsonLd";

export const metadata = withSocial({
  alternates: {
    canonical: "https://mohsinshahzad.vercel.app/services/ai-web-app",
  },
  title: "Custom LLM Integration & RAG Development Services",
  description: "Custom LLM integration, RAG chatbots, LangChain pipelines and vector database solutions using Pinecone, Supabase Vector and Claude.",
});

export default function AiPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-16">
      <BreadcrumbJsonLd items={[{ name: "Services", path: "/services" }, { name: "LLM & RAG Integration", path: "/services/ai-web-app" }]} />
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-400 bg-sky-950/60 px-3 py-1 rounded-full border border-sky-800/60">
          AI & LLM Integration
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Custom LLM Integration, RAG & Vector Database Development
        </h1>
        <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
          Build production-ready AI systems with custom LLM integrations, retrieval-augmented generation (RAG), LangChain pipelines, and semantic search powered by Pinecone, Supabase Vector, or ChromaDB.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Bot className="text-sky-400" size={24} />
          <h3 className="text-base font-bold text-white">Custom AI Chatbots</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Streaming UI chat interfaces with custom knowledge bases and retrieval-augmented generation (RAG).</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Sparkles className="text-amber-400" size={24} />
          <h3 className="text-base font-bold text-white">AI Content & Workflow Tools</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Automated text summarization, document analysis, vision models, and batch data processing.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <Cpu className="text-emerald-400" size={24} />
          <h3 className="text-base font-bold text-white">Vector DB & Pinecone</h3>
          <p className="text-xs text-slate-400 leading-relaxed">Semantic search and document embeddings storage using Pinecone, Supabase Vector, or ChromaDB.</p>
        </div>
      </div>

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
          <h2 className="text-xl font-bold text-white">When Do You Need Custom LLM Integration?</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Consider a custom LLM or RAG solution when a standard chatbot is not enough and the application needs to retrieve information from private documents, product knowledge, internal resources, or structured business data. The required architecture depends on data volume, privacy requirements, retrieval quality, and expected usage.
          </p>
          <p className="text-xs text-slate-400">
            For standard AI chatbots, content generation, and model API integration without a dedicated retrieval pipeline, see
            <Link href="/services/ai-web-apps" className="text-sky-400 hover:text-sky-300 underline underline-offset-4 ml-1">AI web app development</Link>.
          </p>
        </div>
      </section>
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-3xl font-extrabold text-white">Want to Embed AI Capabilities in Your App?</h2>
        <Link href="/book-call" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs transition-all">
          Discuss AI Integration <ArrowRight size={14} />
        </Link>
      </div>
    </main>
  );
}
