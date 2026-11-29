"use client";
import React, { useState, useEffect } from "react";
import { GitBranch, Star, GitFork, ExternalLink, Code } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

const fallbackRepos: Repo[] = [
  {
    id: 1,
    name: "ai-company-os",
    description: "Enterprise Multi-Agent Orchestrator OS to manage autonomous AI agent swarms, real-time execution telemetry, visual workflow building, and human approval gates.",
    html_url: "https://github.com/mohsinshahzad4142/ai-company-os",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
  },
  {
    id: 2,
    name: "portfolio",
    description: "My Personal Portfolio Website",
    html_url: "https://github.com/mohsinshahzad4142/portfolio",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
  },
  {
    id: 3,
    name: "NexaCommerce",
    description: "A modern, feature-rich E-Commerce web application built with Next.js App Router, TypeScript, and Tailwind CSS featuring flash sales, cart management, and product comparisons.",
    html_url: "https://github.com/mohsinshahzad4142/NexaCommerce",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
  },
  {
    id: 4,
    name: "ai-seo-orchestrator",
    description: "ai-seo-orchestrator",
    html_url: "https://github.com/mohsinshahzad4142/ai-seo-orchestrator",
    stargazers_count: 0,
    forks_count: 0,
    language: "Python",
  },
  {
    id: 5,
    name: "mohsinai",
    description: "MohsinAI - Personal AI Assistant powered by Claude. Chat in Urdu or English for code, content, and answers.",
    html_url: "https://github.com/mohsinshahzad4142/mohsinai",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 6,
    name: "pharmacy-management-system",
    description: "No description provided for this repository.",
    html_url: "https://github.com/mohsinshahzad4142/pharmacy-management-system",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
  },
  {
    id: 7,
    name: "smart-clinic-erp",
    description: "smart-clinic-erp",
    html_url: "https://github.com/mohsinshahzad4142/smart-clinic-erp",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript",
  },
  {
    id: 8,
    name: "Mohsin-Aesthetic-Wear",
    description: "Mohsin Aesthetic Wear",
    html_url: "https://github.com/mohsinshahzad4142/Mohsin-Aesthetic-Wear",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 9,
    name: "Aesthetic-Gym.",
    description: "Here is a complete, production-ready, single-file HTML website for Aesthetic Gym. It features a premium dark luxury aesthetic with gold accents, fully responsive layouts, smooth modern animations, interactive tabs, active modals, a functioning dynamic BMI Calculator, and a filterable gallery.",
    html_url: "https://github.com/mohsinshahzad4142/Aesthetic-Gym.",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 10,
    name: "school-fee-management-system",
    description: "A modern, fully responsive School Fee Management System dashboard and landing page built with HTML5 and Tailwind CSS. Features clean UI tracking for invoices, student ledgers, and seamless Vercel deployment.",
    html_url: "https://github.com/mohsinshahzad4142/school-fee-management-system",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 11,
    name: "doctor-management",
    description: "Doctor Clinic Management System - Medicine Inventory, Patients & Appointments",
    html_url: "https://github.com/mohsinshahzad4142/doctor-management",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 12,
    name: "Modern-booking-restaurant",
    description: "Modern booking restaurant",
    html_url: "https://github.com/mohsinshahzad4142/Modern-booking-restaurant",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 13,
    name: "graphic-design-landing-page",
    description: "High-converting landing page for a premium Graphic Design Agency, built with HTML5 and Tailwind CSS. Modern, fully responsive, and optimized for fast deployment on Vercel.",
    html_url: "https://github.com/mohsinshahzad4142/graphic-design-landing-page",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
  {
    id: 14,
    name: "invoice-maker",
    description: "Freelance Invoice Maker - PDF download with live preview",
    html_url: "https://github.com/mohsinshahzad4142/invoice-maker",
    stargazers_count: 0,
    forks_count: 0,
    language: "HTML",
  },
];

export default function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos);
  const [loading, setLoading] = useState<boolean>(false);
  const githubUsername = "mohsinshahzad4142"; // or your username

  useEffect(() => {
    async function fetchGitHubRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`,
          { cache: "no-store" }
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setRepos(data);
          }
        }
      } catch (err) {
        console.log("Using cached/fallback GitHub repositories due to network/rate limit.");
      }
    }
    fetchGitHubRepos();
  }, []);

  return (
    <section id="github" className="py-16 md:py-24 bg-slate-900/50 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold text-xs">
            <GitBranch size={13} /> Open Source & Code
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Live GitHub Activity
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Explore my latest public repositories, source code architectures, and active tech stacks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo) => (
            <div 
              key={repo.id} 
              className="p-6 bg-slate-900 border border-slate-800 rounded-3xl hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 shadow-xl group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Code size={20} />
                  </div>
                  <a 
                    href={repo.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                    {repo.name}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                    {repo.description || "No description provided for this repository."}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-blue-400 bg-blue-500/10 py-1 px-2.5 rounded-lg border border-blue-500/20">
                  {repo.language || "TypeScript"}
                </span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star size={13} className="text-amber-400" /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={13} className="text-slate-400" /> {repo.forks_count}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}