"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, TrendingUp, PhoneCall, DollarSign } from "lucide-react";

export default function RoiCalculatorPage() {
  const [monthlyVisitors, setMonthlyVisitors] = useState(5000);
  const [avgOrderValue, setAvgOrderValue] = useState(100);
  const [currentConversion, setCurrentConversion] = useState(1); // 1%

  // Projected conversion with optimized Next.js site = 2.5%
  const currentMonthlyRevenue = (monthlyVisitors * (currentConversion / 100)) * avgOrderValue;
  const projectedMonthlyRevenue = (monthlyVisitors * (2.5 / 100)) * avgOrderValue;
  const estimatedRevenueGain = projectedMonthlyRevenue - currentMonthlyRevenue;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <Link href="/" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 w-fit">
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div className="space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/60">
            Interactive Calculator
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Website & AI ROI Calculator
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            Estimate the financial impact of rebuilding your web app with Next.js speed, high conversion UI, and AI automation.
          </p>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold text-slate-300">Monthly Visitors:</label>
            <input 
              type="number" 
              value={monthlyVisitors} 
              onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold text-slate-300">Average Order / Lead Value ($):</label>
            <input 
              type="number" 
              value={avgOrderValue} 
              onChange={(e) => setAvgOrderValue(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold text-slate-300">Current Conversion Rate (%):</label>
            <input 
              type="number" 
              step="0.1"
              value={currentConversion} 
              onChange={(e) => setCurrentConversion(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Projection Results */}
        <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-400" /> Projected Revenue Impact
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="block text-xs text-slate-400 font-semibold mb-1">Current Monthly Revenue</span>
              <span className="text-xl font-bold text-slate-300">${currentMonthlyRevenue.toLocaleString()}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="block text-xs text-blue-400 font-semibold mb-1">Projected (2.5% Rate)</span>
              <span className="text-xl font-bold text-blue-400">${projectedMonthlyRevenue.toLocaleString()}</span>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60">
              <span className="block text-xs text-emerald-400 font-semibold mb-1">Est. Additional Gain/Mo</span>
              <span className="text-2xl font-black text-emerald-400">+${estimatedRevenueGain.toLocaleString()}</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-white">Ready to capture this growth?</h4>
              <p className="text-xs text-slate-300">Let&apos;s design a high-converting Next.js stack for your business.</p>
            </div>
            <Link href="/book-call" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 shrink-0">
              <PhoneCall size={14} /> Book Growth Call
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}
