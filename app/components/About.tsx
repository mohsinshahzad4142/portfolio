"use client";
import React from "react";
import { User, Code, Palette, Search, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold text-xs">
            <User size={13} /> About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Crafting Digital Excellence & Brand Identities
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Merging high-performance full-stack engineering with creative visual design and search engine optimization.
          </p>
        </div>

        {/* Main Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Bio & Story */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles size={20} className="text-blue-400" /> Passionate Full-Stack Developer & Designer
            </h3>
            <div className="space-y-4 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <p>
                I am a professional Full-Stack Web Developer and Graphic Designer based in Pakistan, delivering scalable digital solutions for clients across Upwork, PeoplePerHour, and global platforms.
              </p>
              <p>
                My expertise spans modern web frameworks like <strong className="text-white font-semibold">Next.js, React, TypeScript, Tailwind CSS, and Python FastAPI</strong>, alongside visual brand design including vector art, logo creation, and UI/UX styling.
              </p>
              <p>
                Whether building robust SaaS applications, high-converting e-commerce stores, or optimizing technical SEO architectures, I focus on clean code, seamless user experience, and result-driven outcomes.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-1">
                <div className="text-blue-400 font-extrabold text-lg">50+</div>
                <div className="text-slate-400 text-[11px]">Completed Projects</div>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-1">
                <div className="text-emerald-400 font-extrabold text-lg">100%</div>
                <div className="text-slate-400 text-[11px]">Client Satisfaction</div>
              </div>
              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-1 col-span-2 sm:col-span-1">
                <div className="text-purple-400 font-extrabold text-lg">Top Rated</div>
                <div className="text-slate-400 text-[11px]">Freelance Specialist</div>
              </div>
            </div>
          </div>

          {/* Right Column: Core Disciplines */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-5 bg-slate-900/90 border border-slate-800/80 rounded-3xl space-y-3 shadow-lg hover:border-blue-500/40 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Code size={20} />
              </div>
              <h4 className="text-base font-bold text-white">Full-Stack Development</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Building lightning-fast web applications, secure REST APIs, databases, and responsive UIs with Next.js & FastAPI.
              </p>
            </div>

            <div className="p-5 bg-slate-900/90 border border-slate-800/80 rounded-3xl space-y-3 shadow-lg hover:border-blue-500/40 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Palette size={20} />
              </div>
              <h4 className="text-base font-bold text-white">Visual & Brand Design</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Creating striking brand identities, vector art, logos, and user-centric interfaces that captivate target audiences.
              </p>
            </div>

            <div className="p-5 bg-slate-900/90 border border-slate-800/80 rounded-3xl space-y-3 shadow-lg hover:border-blue-500/40 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Search size={20} />
              </div>
              <h4 className="text-base font-bold text-white">Technical SEO & AI</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Optimizing web assets for search engine rankings, meta tags, Core Web Vitals, and integrating intelligent AI workflows.
              </p>
            </div>

          </div>

        </div>

        {/* Working Process */}
        <div className="space-y-8 pt-8 border-t border-slate-900">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white">My Working Process</h3>
            <p className="text-slate-300 text-xs sm:text-sm">A structured roadmap from concept to deployment and growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-3xl space-y-4 relative group">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                01
              </div>
              <h4 className="text-lg font-bold text-white">Requirement Analysis</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Deep dive into project goals, architectural specifications, design guidelines, and SEO targets to establish clear milestones.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-3xl space-y-4 relative group">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                02
              </div>
              <h4 className="text-lg font-bold text-white">Development & Integration</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Crafting responsive user interfaces, robust backend APIs, database schemas, and integrating AI or third-party services.
              </p>
            </div>

            <div className="p-6 bg-slate-900/80 border border-slate-800/80 rounded-3xl space-y-4 relative group">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                03
              </div>
              <h4 className="text-lg font-bold text-white">SEO & Deployment</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Rigorous testing, performance optimization, metadata configuration, and seamless deployment to production environments.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}