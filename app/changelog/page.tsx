import React from "react";
import Navbar from "@/components/navbar";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import { Sparkles, CheckCircle2, GitCommit, Rocket } from "lucide-react";

export default function ChangelogPage() {
  const releases = [
    {
      version: "v2.5.0",
      date: "October 2026",
      title: "Real-time AI Chat & Client Portal Integration",
      description: "Added real-time visitor messaging, AI assistant chat interface, and client portal authentication dashboard.",
      badge: "Major Release",
      items: ["Integrated AI Assistant chat page (/chat)", "Secure Client Portal dashboard", "Enhanced Navbar navigation & mobile menu"]
    },
    {
      version: "v2.0.0",
      date: "September 2026",
      title: "Full-Stack Portfolio & SEO Suite Redesign",
      description: "Complete architectural overhaul using Next.js 14, Tailwind CSS, and automated SEO sitemap generator.",
      badge: "Platform Upgrade",
      items: ["Dynamic sitemap and robots.txt generation", "Verified reviews & testimonials system", "Interactive project showcase & case studies"]
    },
    {
      version: "v1.0.0",
      date: "June 2026",
      title: "Initial Launch of Mohsin Shahzad",
      description: "Launched freelance digital services platform with integrated contact and booking workflows.",
      badge: "Launch",
      items: ["Portfolio website release", "Direct consultation booking system", "Professional transactional email routing"]
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Website Changelog", url: "https://mohsinshahzad.vercel.app/changelog" },
      ]} />
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-20">
        <div className="space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-xs">
            <Rocket size={14} /> Product Updates & Releases
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">Changelog</h1>
          <p className="text-slate-400 text-sm">Keep track of new features, improvements, and updates made to Mohsin Shahzad platform.</p>
        </div>

        <div className="space-y-8 border-l-2 border-slate-800 ml-4 pl-6">
          {releases.map((rel, idx) => (
            <div key={idx} className="relative group">
              <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-600 border-4 border-slate-950"></span>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-white px-2.5 py-1 bg-blue-500/20 text-blue-400 rounded-lg">{rel.version}</span>
                    <span className="text-xs text-slate-400">{rel.date}</span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">{rel.badge}</span>
                </div>
                <h3 className="text-lg font-bold text-white">{rel.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{rel.description}</p>
                <ul className="space-y-2 pt-2 border-t border-slate-800">
                  {rel.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 size={14} className="text-blue-400 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
