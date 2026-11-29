"use client";

import Link from "next/link";
import { Cpu, ArrowLeft, BarChart3, TrendingUp, Users } from "lucide-react";

export default function BusinessIntelligencePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between pb-6 border-b border-slate-900">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-600/10 text-blue-400 border border-blue-500/20">
              AI Module
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1">Business Intelligence Suite</h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-blue-400">
            <span className="text-xs font-bold">Monthly Revenue</span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <h2 className="text-3xl font-extrabold text-white">$12,450</h2>
          <p className="text-xs text-slate-400">+18% from last month</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-emerald-400">
            <span className="text-xs font-bold">Active Inquiries</span>
            <Users className="w-4 h-4" />
          </div>
          <h2 className="text-3xl font-extrabold text-white">24 Leads</h2>
          <p className="text-xs text-slate-400">Conversion rate: 32%</p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-purple-400">
            <span className="text-xs font-bold">AI Assistant Queries</span>
            <Cpu className="w-4 h-4" />
          </div>
          <h2 className="text-3xl font-extrabold text-white">1,420</h2>
          <p className="text-xs text-slate-400">Fully optimized responses</p>
        </div>
      </div>
    </div>
  );
}