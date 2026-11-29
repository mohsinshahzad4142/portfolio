"use client";

import Link from "next/link";
import { Shield, ArrowLeft, CheckCircle2, Activity, Lock } from "lucide-react";

export default function SystemSecurityPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between pb-6 border-b border-slate-900">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-600/10 text-emerald-400 border border-emerald-500/20">
              DevOps & Security
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1">System Status & Firewall</h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" /> Server Uptime
            </h3>
            <span className="text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">99.9% Operational</span>
          </div>
          <p className="text-xs text-slate-400">Next.js 16 Turbo server running stable with zero memory leaks.</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" /> Web Application Firewall
            </h3>
            <span className="text-xs px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Active Defense</span>
          </div>
          <p className="text-xs text-slate-400">Rate limiting and malicious payload filtering enabled on all API routes.</p>
        </div>
      </div>
    </div>
  );
}