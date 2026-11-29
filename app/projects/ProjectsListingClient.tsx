"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, Heart, ExternalLink } from "lucide-react";
import GitHubSection from "@/app/components/GitHubSection";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2"></path>
    </svg>
  );
}

interface ProjectCardData {
  id: string;
  title: string;
  category: string;
  desc: string;
  stack: string[];
  caseStudy: string;
  liveUrl: string;
  github: string;
  views: number;
  likes: number;
  image?: string;
}
interface FirestoreProject {
  id: string;
  slug?: string;
  title?: string;
  category?: string;
  description?: string;
  tags?: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}
const initialProjects: ProjectCardData[] = [
  {
    id: "smart-clinic-erp",
    title: "Smart Clinic ERP",
    category: "Full-Stack SaaS / PWA",
    desc: "Healthcare management PWA for patient, appointment, administrative, and operational workflows.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    caseStudy: "/projects/smart-clinic-erp",
    liveUrl: "https://smart-clinic-erp.vercel.app",
    github: "https://github.com/mohsinshahzad4142/smart-clinic-erp",
    views: 856,
    likes: 142
  },
  {
    id: "pharmacy-management-system",
    title: "Pharmacy Management System",
    category: "Backend & Database",
    desc: "Database-driven pharmacy application covering medicine inventory, sales, stock tracking, and auth.",
    stack: ["Node.js", "Prisma", "PostgreSQL"],
    caseStudy: "/projects/pharmacy-management-system",
    liveUrl: "https://pharmacy-management-system.vercel.app",
    github: "https://github.com/mohsinshahzad4142/pharmacy-management-system",
    views: 410,
    likes: 65
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    category: "Next.js & Tailwind",
    desc: "Production-ready professional portfolio and admin dashboard with SEO metadata and dynamic routes.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    caseStudy: "/projects/portfolio",
    liveUrl: "https://mohsinshahzad.vercel.app",
    github: "https://github.com/mohsinshahzad4142/portfolio",
    views: 640,
    likes: 98
  },
  {
    id: "mohsinai",
    title: "Mohsin AI Hub",
    category: "AI Web Application",
    desc: "Advanced AI-powered web platform integrating custom prompt workflows and responsive interfaces.",
    stack: ["React", "Node.js", "AI API"],
    caseStudy: "/projects/mohsinai",
    liveUrl: "https://mohsinai.vercel.app",
    github: "https://github.com/mohsinshahzad4142/mohsinai",
    views: 530,
    likes: 74
  },
  {
    id: "mohsinai-agent",
    title: "Mohsin AI Agent",
    category: "Automation Agent",
    desc: "Autonomous agent microservice designed for processing data tasks and automated workflows.",
    stack: ["Python", "FastAPI", "AI"],
    caseStudy: "/projects/mohsinai-agent",
    liveUrl: "https://mohsinai-agent.vercel.app",
    github: "https://github.com/mohsinshahzad4142/mohsinai-agent",
    views: 710,
    likes: 115
  },
  {
    id: "ai-seo-orchestrator",
    title: "AI SEO Orchestrator",
    category: "AI & Automation",
    desc: "Automated SEO auditing tool leveraging Python microservices and AI analysis pipelines.",
    stack: ["Python", "FastAPI", "Next.js"],
    caseStudy: "/projects/ai-seo-orchestrator",
    liveUrl: "https://ai-seo-orchestrator.vercel.app",
    github: "https://github.com/mohsinshahzad4142/ai-seo-orchestrator",
    views: 490,
    likes: 82
  },
  {
    id: "ai-company-os",
    title: "AI Company OS",
    category: "Enterprise SaaS",
    desc: "Comprehensive enterprise operating system driven by AI assistant workflows and business modules.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    caseStudy: "/projects/ai-company-os",
    liveUrl: "https://ai-company-os.vercel.app",
    github: "https://github.com/mohsinshahzad4142/ai-company-os",
    views: 620,
    likes: 95
  },
  {
    id: "nexacommerce",
    title: "NexaCommerce Storefront",
    category: "E-Commerce / Next.js",
    desc: "High-performance headless eCommerce storefront built with advanced product catalog filtering.",
    stack: ["Next.js", "Tailwind CSS", "WooCommerce"],
    caseStudy: "/projects/nexacommerce",
    liveUrl: "https://nexacommerce.vercel.app",
    github: "https://github.com/mohsinshahzad4142/NexaCommerce",
    views: 580,
    likes: 88
  },
  {
    id: "school-fee-management-system",
    title: "School Fee Management System",
    category: "Enterprise System",
    desc: "Automated fee invoicing, student ledger tracking, and role-based administrative dashboard.",
    stack: ["React", "Node.js", "Express"],
    caseStudy: "/projects/school-fee-management-system",
    liveUrl: "https://school-fee-management.vercel.app",
    github: "https://github.com/mohsinshahzad4142/school-fee-management-system",
    views: 390,
    likes: 54
  },
  {
    id: "doctor-management",
    title: "Doctor Management System",
    category: "Healthcare Portal",
    desc: "Specialized portal for doctors to manage schedules, patient diagnostics, and prescriptions.",
    stack: ["Next.js", "PostgreSQL", "Tailwind"],
    caseStudy: "/projects/doctor-management",
    liveUrl: "https://doctor-management.vercel.app",
    github: "https://github.com/mohsinshahzad4142/doctor-management",
    views: 450,
    likes: 70
  },
  {
    id: "mohsin-aesthetic-wear",
    title: "Mohsin Aesthetic Wear",
    category: "Brand Web App",
    desc: "Sub-second apparel e-commerce store with optimized variant selectors and smooth cart drawers.",
    stack: ["Next.js", "Tailwind CSS", "API"],
    caseStudy: "/projects/mohsin-aesthetic-wear",
    liveUrl: "https://mohsin-aesthetic-wear.vercel.app",
    github: "https://github.com/mohsinshahzad4142/Mohsin-Aesthetic-Wear",
    views: 520,
    likes: 85
  },
  {
    id: "aesthetic-gym",
    title: "Aesthetic Gym",
    category: "Fitness Platform",
    desc: "Membership management and workout booking web application for modern fitness centers.",
    stack: ["React", "Tailwind CSS", "Node.js"],
    caseStudy: "/projects/aesthetic-gym",
    liveUrl: "https://aesthetic-gym.vercel.app",
    github: "https://github.com/mohsinshahzad4142/Aesthetic-Gym.",
    views: 340,
    likes: 49
  },
  {
    id: "modern-booking-restaurant",
    title: "Modern Restaurant Booking",
    category: "Hospitality Web App",
    desc: "Table reservation and online menu ordering platform with real-time slot availability.",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    caseStudy: "/projects/modern-booking-restaurant",
    liveUrl: "https://modern-booking-restaurant.vercel.app",
    github: "https://github.com/mohsinshahzad4142/Modern-booking-restaurant",
    views: 410,
    likes: 62
  },
  {
    id: "graphic-design-landing-page",
    title: "Graphic Design Landing Page",
    category: "Landing Page",
    desc: "Conversion-optimized landing page featuring smooth UI animations and lead capture forms.",
    stack: ["React", "Tailwind CSS", "Vercel"],
    caseStudy: "/projects/graphic-design-landing-page",
    liveUrl: "https://graphic-design-landing.vercel.app",
    github: "https://github.com/mohsinshahzad4142/graphic-design-landing-page",
    views: 310,
    likes: 41
  },
  {
    id: "invoice-maker",
    title: "Invoice Maker SaaS",
    category: "Productivity Tool",
    desc: "Quick invoice generation tool with PDF export and custom client itemized billing lists.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    caseStudy: "/projects/invoice-maker",
    liveUrl: "https://invoice-maker-saas.vercel.app",
    github: "https://github.com/mohsinshahzad4142/invoice-maker",
    views: 480,
    likes: 76
  }
];

export default function ProjectsListingClient({ firestoreProjects }: { firestoreProjects: FirestoreProject[] }) {
  const [projects, setProjects] = useState<ProjectCardData[]>(() => {
    const mergedProjects = [...initialProjects];

    for (const project of firestoreProjects) {
      const slug = project.slug || project.id;

      if (!slug) continue;

      const existingIndex = mergedProjects.findIndex((item) => {
        const existingSlug = item.caseStudy?.split("/").filter(Boolean).pop();

        return item.id === slug || existingSlug === slug;
      });

      const existing =
        existingIndex >= 0 ? mergedProjects[existingIndex] : undefined;

      const syncedProject: ProjectCardData = {
        ...existing,
        id: existing?.id || slug,
        title: project.title || existing?.title || "Untitled Project",
        category: project.category || existing?.category || "Web Development",
        desc: project.description || existing?.desc || "",
        stack: Array.isArray(project.tags)
          ? project.tags
          : existing?.stack || [],
        image: project.image || existing?.image,
        liveUrl: project.liveUrl || existing?.liveUrl || "",
        github: project.githubUrl || existing?.github || "",
        caseStudy: "/projects/" + slug,
        views: existing?.views ?? 0,
        likes: existing?.likes ?? 0,
      };

      if (existingIndex >= 0) {
        mergedProjects[existingIndex] = syncedProject;
      } else {
        mergedProjects.push(syncedProject);
      }
    }

    return mergedProjects;
  });

  useEffect(() => {
    let active = true;

    const loadEngagement = async () => {
      const targets = Array.from(
        new Set([
          ...initialProjects.map((project) =>
            project.caseStudy.split("/").filter(Boolean).pop() || ""
          ),
          ...firestoreProjects.map((project) => project.slug || project.id || ""),
        ])
      ).filter((target) => /^[a-z0-9-]{1,100}$/.test(target));

      if (targets.length === 0) return;

      try {
        const allStats: Record<string, { views: number; likes: number }> = {};

        for (let index = 0; index < targets.length; index += 30) {
          const batch = targets.slice(index, index + 30);

          const response = await fetch(
            `/api/engagement?targets=${batch.join(",")}`,
            { cache: "no-store" }
          );

          if (!response.ok) {
            throw new Error("Unable to load project engagement");
          }

          const payload = await response.json();
          Object.assign(allStats, payload.stats || {});
        }

        if (!active) return;

        setProjects((previous) =>
          previous.map((project) => {
            const slug = project.caseStudy.split("/").filter(Boolean).pop();
            const stats = slug ? allStats[slug] : undefined;

            return stats
              ? { ...project, views: stats.views, likes: stats.likes }
              : project;
          })
        );
      } catch (error) {
        console.error("Project engagement load failed:", error);
      }
    };

    loadEngagement();

    return () => {
      active = false;
    };
  }, [firestoreProjects]);

  const handleLike = async (id: string) => {
    const project = projects.find((item) => item.id === id);
    const target = project?.caseStudy.split("/").filter(Boolean).pop();

    if (!target) return;

    try {
      const response = await fetch("/api/engagement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like", target }),
      });

      if (!response.ok) {
        throw new Error("Unable to update project like");
      }

      const payload = await response.json();

      setProjects((previous) =>
        previous.map((item) =>
          item.id === id
            ? { ...item, views: payload.stats.views, likes: payload.stats.likes }
            : item
        )
      );
    } catch (error) {
      console.error("Project like failed:", error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-6xl mx-auto space-y-10">
      <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </Link>

      <div className="space-y-3 text-center md:text-left">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          Source Code & Case Studies
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">All Projects & GitHub Repositories</h1>
        <p className="text-xs md:text-sm text-slate-400 max-w-2xl">
          Explore my complete collection of web applications, SaaS products, Python microservices, and live source code repositories. Click Live Demo or interact with likes!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.id} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">{p.category}</span>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
                    <Eye size={12} className="text-blue-400" /> {p.views}
                  </span>
                  <button
                    onClick={() => handleLike(p.id)}
                    className="flex items-center gap-1 bg-slate-950 hover:bg-slate-800 px-2.5 py-1 rounded-full border border-slate-800 text-slate-300 transition-all active:scale-95"
                  >
                    <Heart size={12} className="text-red-500 fill-red-500/20" /> {p.likes}
                  </button>
                </div>
              </div>

              <h2 className="text-lg font-bold text-white">{p.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {p.stack.map((st, sIdx) => (
                  <span key={sIdx} className="px-2 py-0.5 rounded-md bg-slate-950 text-[10px] text-slate-300 border border-slate-800">
                    {st}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-800/80 text-xs">
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center gap-1.5 transition-colors">
                <ExternalLink size={13} /> Live Demo
              </a>
              <div className="flex items-center gap-3">
                {p.caseStudy && (
                  (
                    ["smart-clinic-erp", "ai-resume-studio", "mohsin-ai-freelancer-assistant", "mohsin-aesthetic-wear"].includes(
                      p.caseStudy.split("/").filter(Boolean).pop() || ""
                    ) ||
                    firestoreProjects.some(
                      (project) =>
                        (project.slug || project.id) ===
                        p.caseStudy.split("/").filter(Boolean).pop()
                    )
                  )
                ) && (
                  <Link href={p.caseStudy} className="font-semibold text-slate-300 hover:text-white flex items-center gap-1">
                    Case Study <ArrowRight size={13} />
                  </Link>
                )}
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white flex items-center gap-1 font-semibold">
                  <GithubIcon size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <GitHubSection />

    </main>
  );
}



