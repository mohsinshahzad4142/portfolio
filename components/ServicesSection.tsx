"use client";

import { useState } from "react";
import Link from "next/link";
import { servicesData, ServiceItem } from "@/data/services";
import { ArrowRight, Clock, RefreshCw, CheckCircle2 } from "lucide-react";

const categories = ["All", "Web Apps", "WordPress", "eCommerce", "AI", "SEO"];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredServices = activeTab === "All" 
    ? servicesData 
    : servicesData.filter(s => s.category === activeTab);

  return (
    <section id="services" className="py-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Services & Packages
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Fixed-scope packages with clear pricing and delivery time. Need something custom? Book a call and I&apos;ll send a quote.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === cat 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service: ServiceItem) => (
          <div 
            key={service.id} 
            className="rounded-2xl bg-slate-900/60 border border-slate-800/80 p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all group"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-2">
                <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                  From {service.priceFrom}
                </span>
                <div className="flex items-center gap-3 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {service.timeline}</span>
                  <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {service.revisions}</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">What&apos;s Included:</span>
                <ul className="space-y-1">
                  {service.included.map((inc, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href={service.slug}
                className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-blue-600 text-slate-200 hover:text-white font-bold text-xs border border-slate-800 hover:border-blue-600 transition-all flex items-center justify-center gap-2"
              >
                View Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-6">
        <p className="text-xs text-slate-400">
          Not sure which package?{" "}
          <Link href="/contact" className="text-blue-400 font-bold underline hover:text-blue-300 transition-colors">
            Book a free call
          </Link>
        </p>
      </div>
    </section>
  );
}