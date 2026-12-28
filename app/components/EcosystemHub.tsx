"use client";
import React from "react";
import Link from "next/link";
import { 
  Users,
  TerminalSquare, 
  TrendingUp, 
  UserCheck, 
  QrCode, 
  Layers, 
  Briefcase, 
  BookOpen, 
  ShieldCheck, 
  ExternalLink,
  Sparkles
} from "lucide-react";

const ecosystemItems = [
  {
    title: "Inquiries & Mini CRM",
    path: "/admin/crm",
    desc: "Project lead tracking pipeline, UTM attribution sources, and status stages.",
    icon: Users,
    badge: "/admin/crm",
    color: "from-purple-500/25 to-indigo-500/25 text-purple-400 border-purple-500/40",
    featured: true
  },
  {
    title: "AI SEO Audit Tool",
    path: "/tools/audit",
    desc: "Free lead magnet tool to analyze website performance, technical SEO, and AI readiness.",
    icon: TerminalSquare,
    badge: "/tools/audit",
    color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30"
  },
  {
    title: "ROI & Growth Calculator",
    path: "/tools/calculator",
    desc: "Interactive business impact calculator to estimate revenue growth with web & AI tools.",
    icon: TrendingUp,
    badge: "/tools/calculator",
    color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30"
  },
  {
    title: "Freelance Profile Hub",
    path: "/mohsin",
    desc: "Complete professional profile tailored for Upwork, PPH & Fiverr clients.",
    icon: UserCheck,
    badge: "/mohsin",
    color: "from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30"
  },
  {
    title: "Digital Business Card",
    path: "/card",
    desc: "Interactive mobile card with instant QR code sharing and contact saving.",
    icon: QrCode,
    badge: "/card",
    color: "from-teal-500/20 to-cyan-500/20 text-teal-400 border-teal-500/30"
  },
  {
    title: "Client Portal",
    path: "/portal",
    desc: "Dedicated workspace for active clients to track milestones and deliverables.",
    icon: ShieldCheck,
    badge: "/portal",
    color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30"
  },
  {
    title: "All Services & Packages",
    path: "/services",
    desc: "Explore detailed scope, pricing, and deliverables for web and AI development.",
    icon: Layers,
    badge: "/services",
    color: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30"
  },
  {
    title: "Full Project Showcase",
    path: "/projects",
    desc: "Deep dive into case studies, SaaS architecture, and live client demos.",
    icon: Briefcase,
    badge: "/projects",
    color: "from-rose-500/20 to-red-500/20 text-rose-400 border-rose-500/30"
  },
  {
    title: "Admin Dashboard",
    path: "/admin",
    desc: "Management console for incoming messages, orders, blog posts, and reviews.",
    icon: ShieldCheck,
    badge: "/admin",
    color: "from-slate-700/50 to-slate-800/50 text-slate-300 border-slate-700"
  }
];

export default function EcosystemHub() {
  return (
    <section className="py-16 md:py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold text-xs">
            <Sparkles size={13} /> Interactive Tools & Ecosystem
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Explore All Built Apps, Tools & Special Pages
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Access Mini CRM lead pipelines, free SEO audits, ROI calculators, and client portals instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ecosystemItems.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <Link 
                key={idx}
                href={item.path}
                className={`p-6 rounded-3xl border transition-all flex flex-col justify-between space-y-4 group shadow-lg ${
                  item.featured 
                    ? "bg-slate-900/90 border-purple-500/50 hover:border-purple-500 shadow-purple-500/5" 
                    : "bg-slate-900/80 border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} border flex items-center justify-center shadow-inner`}>
                      <IconComponent size={22} />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 group-hover:text-purple-400 group-hover:border-purple-500/30 transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors flex items-center gap-1.5">
                      {item.title} <ExternalLink size={13} className="opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs font-bold text-purple-400">
                  <span>Open CRM</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
