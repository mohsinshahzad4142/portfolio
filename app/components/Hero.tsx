"use client";
import Link from "next/link";
import { ArrowRight, Download, Sparkles, QrCode, UserCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-950 text-slate-100">
      {/* Background Glow Effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          
          {/* Quick Identity Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold text-xs">
              <Sparkles size={13} /> Available For Projects
            </span>
            <Link href="/card" className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-semibold">
              <QrCode size={13} className="text-emerald-400" /> Digital Business Card
            </Link>
            <Link href="/mohsin" className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-semibold">
              <UserCheck size={13} className="text-purple-400" /> Freelance Profile (/mohsin)
            </Link>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Muhammad Mohsin</span>
            </h1>
            <p className="text-lg sm:text-xl font-bold text-slate-300">
              Full Stack & AI Developer
            </p>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
              I am a Full Stack Developer and SEO Specialist building modern web applications, AI automation tools, and scalable solutions bridging high-performance code with search visibility.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a href="#projects" className="py-3 px-6 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 text-xs sm:text-sm">
              View My Work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="py-3 px-6 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold rounded-2xl transition-all text-xs sm:text-sm">
              Contact Me
            </a>
            <a href="/resume.pdf" download className="py-3 px-6 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 font-bold rounded-2xl transition-all flex items-center gap-2 text-xs sm:text-sm">
              <Download size={16} /> Download CV
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}