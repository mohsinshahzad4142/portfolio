"use client";

import Link from "next/link";
import { ArrowLeft, PhoneCall, ShieldAlert } from "lucide-react";

export default function SeoAuditToolPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100 md:p-12">
      <div className="mx-auto max-w-4xl space-y-10">
        <Link href="/" className="flex w-fit items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-400 transition-colors hover:text-white">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <header className="space-y-3">
          <span className="rounded-full border border-blue-800/60 bg-blue-950/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-400">
            Developer resource
          </span>
          <h1 className="text-balance text-3xl font-extrabold tracking-tight text-white md:text-5xl">
            SEO & Performance Audit
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            This page does not currently run live website scans. No scores or recommendations are generated.
          </p>
        </header>

        <section role="status" className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <ShieldAlert size={18} className="text-amber-400" aria-hidden="true" /> Live scanning unavailable
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            For a real technical SEO or performance review, contact Mohsin to discuss your site and requirements.
          </p>
          <Link href="/book-call" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-blue-500">
            <PhoneCall size={14} aria-hidden="true" /> Book a technical consultation
          </Link>
        </section>
      </div>
    </main>
  );
}

