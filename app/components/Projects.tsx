"use client";
import React, { useState } from "react";
import { Briefcase, ExternalLink, Code, Sparkles } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const fallbackProjects: Project[] = [
  {
    id: "1",
    title: "Smart Clinic ERP",
    category: "Full-Stack Web App / Healthcare SaaS",
    description: "A high-performance, offline-capable Progressive Web Application (PWA) built for medical facilities to streamline patient onboarding, real-time token queues, clinical consultation notes, and automated revenue tracking.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "PWA", "Vercel"],
    liveUrl: "https://smart-clinic-erp.vercel.app/",
    githubUrl: "https://github.com/mohsinshahzad"
  },
  {
    id: "2",
    title: "NexaCommerce",
    category: "E-Commerce Web Application",
    description: "A modern, feature-rich E-Commerce web application built with Next.js App Router, TypeScript, and Tailwind CSS featuring flash sales, cart management, and product comparisons.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com"
  },
  {
    id: "3",
    title: "AI Company OS",
    category: "AI Automation / Enterprise SaaS",
    description: "Enterprise Multi-Agent Orchestrator OS to manage autonomous AI agent swarms, real-time execution telemetry, visual workflow building, and human approval gates.",
    tags: ["Python", "FastAPI", "Next.js", "Tailwind CSS", "OpenAI API"],
    liveUrl: "https://github.com",
    githubUrl: "https://github.com"
  }
];

export default function Projects() {
  const [projects] = useState<Project[]>(fallbackProjects);

  return (
    <section id="projects" className="py-20 md:py-28 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold text-xs">
            <Briefcase size={13} /> Featured Projects
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Real-World SaaS & Web Apps
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Production-ready applications built to solve complex business problems with high-performance code and secure backends.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 sm:p-7 hover:border-blue-500/50 transition-all flex flex-col justify-between space-y-6 shadow-2xl group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-80" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live Production
                  </span>
                  <span className="text-[11px] font-medium text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                    {project.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-medium bg-slate-950 border border-slate-800/80 text-slate-300 px-2.5 py-1 rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                {project.liveUrl && (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-center transition-all flex items-center justify-center gap-1.5 text-xs shadow-lg shadow-blue-600/20"
                  >
                    Live Demo <ExternalLink size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl transition-all flex items-center justify-center"
                    title="Source Code"
                  >
                    <Code size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}