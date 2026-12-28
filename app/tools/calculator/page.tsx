"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, TrendingUp, PhoneCall } from "lucide-react";

const PROJECTED_CONVERSION_RATE = 2.5;

const assumptions = [
  "Projected conversion rate is assumed to reach 2.5% per month. The current rate comes from your input.",
  "Monthly revenue is calculated as monthly visitors × conversion rate × average order value.",
  "Monthly visitors and average order value are held constant between the current and projected scenarios.",
  "Seasonality, ad spend, refunds, fees, taxes and changes in traffic or pricing are not included.",
  "Actual results depend on your offer, traffic quality, market and implementation. This is an illustrative estimate, not a forecast or guarantee.",
];

export default function RoiCalculatorPage() {
  const [monthlyVisitors, setMonthlyVisitors] = useState(5000);
  const [avgOrderValue, setAvgOrderValue] = useState(100);
  const [currentConversion, setCurrentConversion] = useState(1);

  const currentMonthlyRevenue = monthlyVisitors * (currentConversion / 100) * avgOrderValue;
  const projectedMonthlyRevenue = monthlyVisitors * (PROJECTED_CONVERSION_RATE / 100) * avgOrderValue;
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
            Website &amp; AI ROI Calculator
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            Estimate the financial impact of rebuilding your web app with Next.js speed, high conversion UI, and AI automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label htmlFor="monthly-visitors" className="block text-xs font-bold text-slate-300">Monthly Visitors:</label>
            <input
              id="monthly-visitors"
              type="number"
              min={0}
              value={monthlyVisitors}
              onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label htmlFor="avg-order-value" className="block text-xs font-bold text-slate-300">Average Order / Lead Value ($):</label>
            <input
              id="avg-order-value"
              type="number"
              min={0}
              value={avgOrderValue}
              onChange={(e) => setAvgOrderValue(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <label htmlFor="current-conversion" className="block text-xs font-bold text-slate-300">Current Conversion Rate (%):</label>
            <input
              id="current-conversion"
              type="number"
              min={0}
              step="0.1"
              value={currentConversion}
              onChange={(e) => setCurrentConversion(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-400" /> Projected Revenue Impact
            </h2>
            <span className="inline-flex w-fit items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
              Illustrative estimate, not a guarantee
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="block text-xs text-slate-400 font-semibold mb-1">Current Monthly Revenue</span>
              <span className="text-xl font-bold text-slate-300">${currentMonthlyRevenue.toLocaleString()}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="block text-xs text-blue-400 font-semibold mb-1">Projected ({PROJECTED_CONVERSION_RATE}% Rate)</span>
              <span className="text-xl font-bold text-blue-400">${projectedMonthlyRevenue.toLocaleString()}</span>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/60">
              <span className="block text-xs text-emerald-400 font-semibold mb-1">Est. Additional Gain/Mo</span>
              <span className="text-2xl font-black text-emerald-400">+${estimatedRevenueGain.toLocaleString()}</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-amber-200/90">
            Illustrative estimate, not a guarantee. The numbers above are a simple what-if projection, not a forecast of your results.
          </p>

          <section aria-labelledby="calculator-assumptions" className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 space-y-3">
            <h3 id="calculator-assumptions" className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Assumptions used
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-xs text-slate-300 leading-relaxed">
              {assumptions.map((assumption) => (
                <li key={assumption}>{assumption}</li>
              ))}
            </ol>
          </section>

          <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-white">Ready to capture this growth?</h3>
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
