"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Zap, TrendingUp, DollarSign, Users, ArrowRight, CheckCircle2 } from "lucide-react";

export default function CalculatorPage() {
  const [monthlyVisitors, setMonthlyVisitors] = useState(10000);
  const [conversionRate, setConversionRate] = useState(2);
  const [avgOrderValue, setAvgOrderValue] = useState(50);

  // Calculations
  const currentOrders = Math.round((monthlyVisitors * (conversionRate / 100)));
  const currentRevenue = currentOrders * avgOrderValue;

  // Projected with AI & SEO Optimization (e.g. +50% traffic, +1.5% conversion)
  const projectedVisitors = Math.round(monthlyVisitors * 1.5);
  const projectedConversion = conversionRate + 1.5;
  const projectedOrders = Math.round((projectedVisitors * (projectedConversion / 100)));
  const projectedRevenue = projectedOrders * avgOrderValue;
  const revenueIncrease = projectedRevenue - currentRevenue;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white text-xs md:text-sm">
      

      <div className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs">
            <TrendingUp size={13} /> Business Impact
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            ROI & Growth Calculator
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Estimate the revenue growth potential of custom web applications, high-performance SEO, and AI automation tools for your business.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sliders Input Column */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Users size={18} className="text-blue-400" /> Adjust Your Current Metrics
            </h3>

            {/* Slider 1 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-slate-300">Monthly Visitors / Traffic</span>
                <span className="font-bold text-blue-400 text-sm">{monthlyVisitors.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="100000" 
                step="1000"
                value={monthlyVisitors}
                onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
                className="w-full accent-blue-500 bg-slate-950 cursor-pointer"
              />
            </div>

            {/* Slider 2 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-slate-300">Current Conversion Rate (%)</span>
                <span className="font-bold text-emerald-400 text-sm">{conversionRate}%</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="10" 
                step="0.5"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-950 cursor-pointer"
              />
            </div>

            {/* Slider 3 */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-slate-300">Average Order Value ($)</span>
                <span className="font-bold text-purple-400 text-sm">${avgOrderValue}</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10"
                value={avgOrderValue}
                onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                className="w-full accent-purple-500 bg-slate-950 cursor-pointer"
              />
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              💡 <strong className="text-white">Note:</strong> Projections assume standard SEO visibility improvements (+50% traffic) and streamlined UX checkout/conversion flows (+1.5% conversion).
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <DollarSign size={18} className="text-emerald-400" /> Projected Revenue Impact
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-1">
                <div className="text-slate-400 text-[11px]">Current Monthly Revenue</div>
                <div className="text-white font-extrabold text-xl">${currentRevenue.toLocaleString()}</div>
              </div>

              <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-1">
                <div className="text-slate-400 text-[11px]">Projected Monthly Revenue (After Upgrade)</div>
                <div className="text-emerald-400 font-extrabold text-2xl">${projectedRevenue.toLocaleString()}</div>
              </div>

              <div className="p-4 bg-blue-600/10 rounded-2xl border border-blue-500/30 space-y-1">
                <div className="text-blue-400 text-[11px] font-semibold">Estimated Monthly Revenue Increase</div>
                <div className="text-blue-400 font-black text-3xl">+${revenueIncrease.toLocaleString()} /mo</div>
              </div>
            </div>

            <Link 
              href="/#contact"
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 text-xs text-center block"
            >
              Claim Your Growth Plan <ArrowRight size={15} />
            </Link>
          </div>

        </div>

      </div>
    </main>
  );
}

