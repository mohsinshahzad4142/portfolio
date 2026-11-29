"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, CheckCircle2, ShieldAlert, Sparkles, PhoneCall } from "lucide-react";

export default function SeoAuditToolPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setResult(null);

    // Simulated AI SEO Audit Scanner
    setTimeout(() => {
      setLoading(false);
      setResult({
        score: 84,
        speedScore: 92,
        mobileReady: true,
        schemaDetected: false,
        metaTags: "Good, but missing OpenGraph image.",
        recommendations: [
          "Add JSON-LD Person/Organization Schema markup for Google Rich Results.",
          "Optimize high-resolution images to WebP format to improve Core Web Vitals.",
          "Implement Server-Side Rendering (SSR) for key landing pages."
        ]
      });
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <Link href="/" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 w-fit">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div className="space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
            Free Developer Tool
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Free AI SEO & Performance Audit Tool
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            Scan your website instantly for technical SEO bottlenecks, meta coverage, performance scores, and structured schema readiness.
          </p>
        </div>

        {/* Audit Input Form */}
        <form onSubmit={handleAudit} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <label className="block text-xs font-bold text-slate-300">Website URL to Audit:</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="url" 
              required
              placeholder="https://yourwebsite.com" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-blue-500 transition-all"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
            >
              {loading ? (
                <>
                  <Sparkles size={16} className="animate-spin" /> Scanning Web Page...
                </>
              ) : (
                <>
                  <Search size={16} /> Run Free Audit
                </>
              )}
            </button>
          </div>
        </form>

        {/* Audit Results Report */}
        {result && (
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Audit Summary for:</h3>
                <p className="text-xs text-blue-400 font-mono">{url}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
                  <span className="block text-2xl font-black text-emerald-400">{result.score}/100</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">SEO Score</span>
                </div>
                <div className="text-center bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
                  <span className="block text-2xl font-black text-blue-400">{result.speedScore}/100</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Speed Index</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldAlert size={16} className="text-amber-400" /> Key Technical Recommendations:
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {result.recommendations.map((rec: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                    <CheckCircle2 size={14} className="text-blue-400 mt-0.5 shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white">Need help fixing these issues?</h4>
                <p className="text-xs text-slate-300">I can fix these technical SEO and performance issues for your site.</p>
              </div>
              <Link href="/book-call" className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 shrink-0">
                <PhoneCall size={14} /> Book a Technical Consultation
              </Link>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
