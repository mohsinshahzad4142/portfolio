import { Metadata } from "next";
import Link from "next/link";
import { pageSeoData } from "@/lib/siteMetadata";
import { createSeoMetadata } from "@/lib/seoMetadata";
import ServiceSchema from "@/app/components/ServiceSchema";
import { CheckCircle2, ArrowLeft, PhoneCall, Cpu, Sparkles, Bot } from "lucide-react";

export const metadata: Metadata = createSeoMetadata({
  title: pageSeoData.ai.title,
  description: pageSeoData.ai.description,
  path: pageSeoData.ai.path,
});

export default function AIWebAppsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <ServiceSchema
        name="AI Web App Development"
        serviceType="AI web application development"
        description={pageSeoData.ai.description}
        path={pageSeoData.ai.path}
      />
      <div className="max-w-4xl mx-auto space-y-10">
        <Link href="/services" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 w-fit">
          <ArrowLeft size={14} /> Back to Services Hub
        </Link>
        <div className="space-y-4">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">AI Integration</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{pageSeoData.ai.h1}</h1>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Enhance your web applications with OpenAI or Gemini API models for custom AI chatbots, automated content generation engines, and real-time streaming interfaces. Packages starting from <strong className="text-blue-400">$399</strong>.
          </p>
        </div>
        <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">Want to integrate Generative AI?</h2>
            <p className="text-xs text-slate-300">Automate operations or build AI-powered products fast.</p>
          </div>
          <Link href="/book-call" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-600/30">
            <PhoneCall size={14} /> Book a Discovery Call
          </Link>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white">What&apos;s Included in AI Web Apps</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> OpenAI GPT-4 & Gemini API Integration</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Real-time Streaming UI (Vercel AI SDK)</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> Custom Prompt Engineering & Parsing</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blue-400" /> AI Document / Resume / Content Analysis</li>
          </ul>
          <section className="pt-6 border-t border-slate-800 space-y-5">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-white">AI Web App Development for Business Workflows</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Integrate AI features into an existing product or build a web application around an AI-powered workflow. The implementation can connect model APIs to your frontend, backend services, and business data.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-white">Common AI Application Use Cases</h3>
                <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1">
                  <li>Customer support and conversational chat interfaces</li>
                  <li>AI-assisted content and document processing</li>
                  <li>Resume analysis and structured text extraction</li>
                  <li>Workflow automation using model API responses</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-white">Implementation Considerations</h3>
                <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1">
                  <li>Secure server-side API key handling</li>
                  <li>Prompt design and structured response validation</li>
                  <li>Loading, error, and streaming user interface states</li>
                  <li>Usage limits and model cost considerations</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              For knowledge-base chatbots, retrieval pipelines, embeddings, and vector search, explore
              <Link href="/services/ai-web-app" className="text-blue-400 hover:text-blue-300 underline underline-offset-4 ml-1">custom LLM and RAG development</Link>.
            </p>
          </section>
        <div className="text-center pt-2">
          <p className="text-sm text-slate-400 mb-2">
            Need advanced LLM pipelines, RAG chatbots, or vector database integration?
          </p>
          <Link
            href="/services/ai-web-app"
            className="text-sm font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4"
          >
            Explore Custom LLM & RAG Development
          </Link>
        </div>        </div>
      </div>
    </main>
  );
}
