"use client";

import { useEffect, useState } from "react";
import EngagementViewTracker from "@/app/components/EngagementViewTracker";
import Link from "next/link";
import { ArrowRight, Search, Calculator, CheckCircle2, Code2, Cpu, Zap, Eye, Heart, ExternalLink, Download, Sparkles, Briefcase, Award } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2"></path>
    </svg>
  );
}

const faqs = [
  {
    q: "What tech stack do you use for full-stack web applications?",
    a: "I primarily specialize in Next.js (App Router), React, TypeScript, Node.js, Express, Python (FastAPI), along with PostgreSQL, MongoDB, and Supabase for backend and database management."
  },
  {
    q: "Do you offer custom WordPress and eCommerce development?",
    a: "Yes, I build high-performance WordPress sites using Elementor, WooCommerce customization, custom theme development, and Headless WordPress integrations with Next.js."
  },
  {
    q: "How do you handle project timelines and communication?",
    a: "I provide daily or weekly asynchronous updates via Upwork/Fiverr/Slack, clear milestone planning, GitHub commits visibility, and interactive preview deployments on Vercel."
  },
  {
    q: "Can you integrate AI features into existing web applications?",
    a: "Absolutely. I integrate OpenAI API, Anthropic Claude, LangChain, custom vector databases, and Python FastAPI AI microservices into production web apps."
  },
  {
    q: "What is included in your Next.js SEO and Speed Optimization service?",
    a: "Technical SEO review and prioritized improvements for Core Web Vitals, SSR/SSG caching, JSON-LD structured data, canonical tags, XML sitemaps, and page speed bottlenecks. Results depend on the website, hosting, and third-party scripts."
  }
];

interface FirestoreProjectData {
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
const initialProjects: ProjectCardData[] = [
  {
    id: "smart-clinic",
    title: "Smart Clinic ERP",
    category: "Full-Stack SaaS / PWA",
    desc: "Progressive Web App built for clinic management with real-time data sync and optimized Vercel deployment.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    caseStudy: "/projects/smart-clinic-erp",
    liveUrl: "https://smart-clinic-erp.vercel.app",
    github: "https://github.com/mohsinshahzad4142/smart-clinic-erp",
    views: 856,
    likes: 142
  },
  {
    id: "ai-resume",
    title: "AI Resume Studio",
    category: "Next.js & Firebase App",
    desc: "AI-powered resume builder featuring ATS evaluation models and dynamic JSON template engines.",
    stack: ["Next.js", "Firebase", "OpenAI"],
    caseStudy: "/projects/ai-resume-studio",
    liveUrl: "https://ai-resume-studio.vercel.app",
    github: "https://github.com/mohsinshahzad4142/portfolio",
    views: 640,
    likes: 98
  },
  {
    id: "freelancer-assistant",
    title: "Mohsin AI Freelancer Assistant",
    category: "Full-Stack SaaS",
    desc: "Python FastAPI backend paired with a clean Tailwind dashboard to streamline proposals.",
    stack: ["Python", "FastAPI", "Tailwind"],
    caseStudy: "/projects/mohsin-ai-freelancer-assistant",
    liveUrl: "https://mohsinai-agent.vercel.app",
    github: "https://github.com/mohsinshahzad4142/mohsinai-agent",
    views: 710,
    likes: 115
  },
  {
    id: "aesthetic-wear",
    title: "Mohsin Aesthetic Wear",
    category: "E-Commerce / Brand Web App",
    desc: "High-performance single-page e-commerce web application with interactive product catalogs.",
    stack: ["Next.js", "Tailwind CSS", "API"],
    caseStudy: "/projects/mohsin-aesthetic-wear",
    liveUrl: "https://mohsin-aesthetic-wear.vercel.app",
    github: "https://github.com/mohsinshahzad4142/Mohsin-Aesthetic-Wear",
    views: 520,
    likes: 85
  }
];

export default function HomePage() {
  const [portfolioViews, setPortfolioViews] = useState(856);
  const [portfolioLikes, setPortfolioLikes] = useState(39);
  const [hasLikedPortfolio, setHasLikedPortfolio] = useState(false);
  const [projectsData, setProjectsData] = useState(initialProjects);

  useEffect(() => {
    let active = true;

    const loadEngagement = async () => {
      const targets = [
        "portfolio-site",
        "smart-clinic-erp",
        "ai-resume-studio",
        "mohsin-ai-freelancer-assistant",
        "mohsin-aesthetic-wear",
      ];

      try {
        const response = await fetch(
          `/api/engagement?targets=${targets.join(",")}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to load engagement statistics");
        }

        const payload = await response.json();

        if (!active) return;

        const portfolio = payload.stats?.["portfolio-site"];

        if (portfolio) {
          setPortfolioViews(portfolio.views);
          setPortfolioLikes(portfolio.likes);
        }

        setHasLikedPortfolio(
          payload.liked?.["portfolio-site"] === true
        );

        setProjectsData((previous) =>
          previous.map((project) => {
            const slug = project.caseStudy?.split("/").filter(Boolean).pop();
            const stats = slug ? payload.stats?.[slug] : undefined;

            return stats
              ? { ...project, views: stats.views, likes: stats.likes }
              : project;
          })
        );
      } catch (error) {
        console.error("Engagement stats load failed:", error);
      }
    };

    loadEngagement();

    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    let active = true;

    const loadFirestoreProjects = async () => {
      try {
        const response = await fetch("/api/projects");

        if (!response.ok) {
          throw new Error("Unable to load projects");
        }

        const payload = (await response.json()) as {
          projects?: FirestoreProjectData[];
        };

        const firestoreProjects: FirestoreProjectData[] =
          Array.isArray(payload.projects) ? payload.projects : [];

        if (!active) return;

        const dynamicTargets = Array.from(
          new Set(
            firestoreProjects
              .map((project) => project.slug || project.id || "")
              .filter((target) => /^[a-z0-9-]{1,100}$/.test(target))
          )
        );

        const dynamicEngagement: Record<
          string,
          { views: number; likes: number }
        > = {};

        for (let index = 0; index < dynamicTargets.length; index += 30) {
          const batch = dynamicTargets.slice(index, index + 30);

          const engagementResponse = await fetch(
            `/api/engagement?targets=${batch.join(",")}`,
            { cache: "no-store" }
          );

          if (!engagementResponse.ok) {
            throw new Error("Unable to load dynamic project engagement");
          }

          const engagementPayload = await engagementResponse.json();

          Object.assign(dynamicEngagement, engagementPayload.stats || {});
        }

        if (!active) return;

        setProjectsData((previousProjects) => {
          const mergedProjects = [...previousProjects];

          for (const project of firestoreProjects) {
            const slug = project.slug || project.id;

            if (!slug) continue;

            const existingIndex = mergedProjects.findIndex((item) => {
              const existingSlug = item.caseStudy?.split("/").filter(Boolean).pop();

              return item.id === slug || existingSlug === slug;
            });

            const existing =
              existingIndex >= 0 ? mergedProjects[existingIndex] : undefined;

            const syncedProject = {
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
              views: dynamicEngagement[slug]?.views ?? existing?.views ?? 0,
              likes: dynamicEngagement[slug]?.likes ?? existing?.likes ?? 0,
            };

            if (existingIndex >= 0) {
              mergedProjects[existingIndex] = syncedProject;
            } else {
              mergedProjects.push(syncedProject);
            }
          }

          return mergedProjects;
        });
      } catch (error) {
        console.error("Firestore projects sync failed:", error);
      }
    };

    loadFirestoreProjects();

    return () => {
      active = false;
    };
  }, []);

  const handlePortfolioLike = async () => {
    try {
      const response = await fetch("/api/engagement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggleLike",
          target: "portfolio-site",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to update portfolio like");
      }

      const payload = await response.json();

      setPortfolioLikes(payload.stats.likes);
      setPortfolioViews(payload.stats.views);
      setHasLikedPortfolio(payload.stats.liked);
    } catch (error) {
      console.error("Portfolio like failed:", error);
    }
  };

  const handleProjectLike = async (id: string) => {
    const project = projectsData.find((item) => item.id === id);
    const slug = project?.caseStudy?.split("/").filter(Boolean).pop();

    if (!slug) return;

    try {
      const response = await fetch("/api/engagement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like", target: slug }),
      });

      if (!response.ok) {
        throw new Error("Unable to update project like");
      }

      const payload = await response.json();

      setProjectsData((previous) =>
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
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white">
      <EngagementViewTracker target="portfolio-site" />

      {/* HERO SECTION */}
      <section id="services" className="pt-32 pb-20 px-4 max-w-6xl mx-auto text-center space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/60 text-blue-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Available for projects
          </div>

          <Link href="/card" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:border-blue-500/50 transition-colors">
            <Sparkles size={12} className="text-blue-400" /> Digital Business Card
          </Link>

          <Link href="/mohsin" className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:border-blue-500/50 transition-colors">
            <Briefcase size={12} className="text-blue-400" /> Freelance Profile
          </Link>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
            <Eye size={13} className="text-blue-400" /> {portfolioViews} Portfolio Views
          </div>

          <button
            onClick={handlePortfolioLike}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-all ${
              hasLikedPortfolio
                ? "bg-red-950/80 border-red-700 text-red-400"
                : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
            }`}
          >
            <Heart size={13} className={hasLikedPortfolio ? "fill-red-500 text-red-500" : "text-red-400"} />
            <span>{portfolioLikes} Likes</span>
          </button>
        </div>

        <h1 className="text-3xl md:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Full Stack & AI Developer Building Scalable Web Apps
        </h1>

        <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Hi, I am Muhammad Mohsin Shahzad. I build fast, scalable web apps with Next.js, React, Node.js and Python, from SaaS dashboards to AI-powered tools.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a href="#projects" className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs md:text-sm transition-all shadow-lg shadow-blue-600/20">
            View My Work
          </a>
          <Link href="/projects" className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-bold text-xs md:text-sm transition-all">
            View All 15+ Repos
          </Link>
          <a href="/resume.pdf" download target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-bold text-xs md:text-sm transition-all flex items-center gap-2">
            <Download size={15} className="text-emerald-400" /> Download CV
          </a>
          <Link href="/book-call" className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-bold text-xs md:text-sm transition-all">
            Book a Call
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}

<section id="about" className="py-16 px-4 max-w-6xl mx-auto border-t border-slate-900 space-y-8 scroll-mt-20">
  <div className="text-center space-y-3">
    <h2 className="text-2xl md:text-4xl font-extrabold text-white">
      Full Stack Developer Building Fast, Scalable Web Apps
    </h2>
  </div>

  <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed max-w-3xl mx-auto text-center md:text-left">
    <p>
      I am a full stack developer based in Pakistan, working with clients on Upwork, PeoplePerHour and Fiverr. I build SaaS applications, eCommerce stores, dashboards, APIs and AI-powered web apps.
    </p>

    <p>
      My main stack is Next.js, React, TypeScript, Node.js and Python (FastAPI), with PostgreSQL, MongoDB and Supabase for data. I also build WordPress websites with Elementor and WooCommerce.
    </p>

    <p>
      Every project focuses on clean code, fast performance, strong security and clear communication from start to launch.
    </p>
  </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
            <Code2 className="text-blue-400" size={24} />
            <h3 className="text-base font-bold text-white">Full Stack Development</h3>
            <p className="text-xs text-slate-400">Custom SaaS, responsive web portals, dynamic web apps, and clean REST APIs.</p>
          </div>
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
            <Cpu className="text-emerald-400" size={24} />
            <h3 className="text-base font-bold text-white">AI & Automation</h3>
            <p className="text-xs text-slate-400">LLM integrations, AI tools, automated workflow engines, and Python microservices.</p>
          </div>
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
            <Zap className="text-amber-400" size={24} />
            <h3 className="text-base font-bold text-white">Performance & Next.js SEO</h3>
            <p className="text-xs text-slate-400">Core Web Vitals optimization, technical SEO setup, fast page speeds, and schema markup.</p>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="services" className="py-16 px-4 max-w-5xl mx-auto border-t border-slate-900 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Technical Expertise & Stack</h2>
          <p className="text-xs text-slate-400">Modern tools & frameworks used to build production-grade web products.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">Frontend</h3>
            <p className="text-xs text-slate-200 font-medium">Next.js, React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Backend</h3>
            <p className="text-xs text-slate-200 font-medium">Node.js, Express, Python, FastAPI, REST APIs</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">MERN Stack</h3>
            <p className="text-xs text-slate-200 font-medium">MongoDB, Express, React, Node.js</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">WordPress</h3>
            <p className="text-xs text-slate-200 font-medium">Elementor, WooCommerce, Custom Themes</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-teal-400 uppercase tracking-wider">Database</h3>
            <p className="text-xs text-slate-200 font-medium">PostgreSQL, MongoDB, Supabase</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-purple-400 uppercase tracking-wider">Tools</h3>
            <p className="text-xs text-slate-200 font-medium">Git, GitHub, Vercel</p>
          </div>
        </div>
      </section>

      {/* SELECTED CERTIFICATIONS */}
      <section className="py-14 px-4 max-w-5xl mx-auto border-t border-slate-900 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            Certifications & Professional Training
          </h2>
          <p className="text-xs text-slate-400">
            Selected training credentials in full-stack development, Python AI, UI/UX and WordPress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Full Stack Development with MERN", issuer: "DigiSkills.pk", id: "4BGXU6JMK" },
            { title: "Artificial Intelligence Using Python", issuer: "DigiSkills.pk", id: "VCM5HYDMK" },
            { title: "Mastering UI/UX Course", issuer: "Innovista Learn Easy", id: "589-12054-82320" },
            { title: "WordPress", issuer: "DigiSkills.pk", id: "7DXJ7YXMK" },
          ].map((certificate) => (
            <div key={certificate.id} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold text-white">{certificate.title}</h3>
              <p className="text-[11px] text-slate-400">{certificate.issuer}</p>
              <p className="text-[10px] text-slate-500">Certificate ID: {certificate.id}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/about#certifications" className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300">
            View All 12 Certificates <ArrowRight size={14} />
          </Link>
        </div>
      </section>
      {/* FEATURED PROJECTS SECTION WITH INTERACTIVE LIKE BUTTONS */}
      <section id="projects" className="py-16 px-4 max-w-6xl mx-auto border-t border-slate-900 space-y-8 scroll-mt-20">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
            Portfolio Showcase
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Featured Production Projects</h2>
          <p className="text-xs text-slate-400">Click Live Demo, view case studies, or leave a like on your favorite project!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map(p => (
            <div key={p.id} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">{p.category}</span>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800">
                      <Eye size={12} className="text-blue-400" /> {p.views}
                    </span>
                    <button
                      onClick={() => handleProjectLike(p.id)}
                      className="flex items-center gap-1 bg-slate-950 hover:bg-slate-800 px-2.5 py-1 rounded-full border border-slate-800 text-slate-300 transition-all active:scale-95"
                    >
                      <Heart size={12} className="text-red-500 fill-red-500/20" /> {p.likes}
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white">{p.title}</h3>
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
                  <Link href={p.caseStudy} className="font-semibold text-slate-300 hover:text-white flex items-center gap-1">
                    Case Study <ArrowRight size={13} />
                  </Link>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white flex items-center gap-1 font-semibold">
                    <GithubIcon size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-white hover:border-slate-700 transition-all">
            Browse All 15+ Repositories & Case Studies <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* FREE TOOLS SECTION */}
      <section id="services" className="py-16 px-4 max-w-5xl mx-auto border-t border-slate-900 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
            Free Developer Resources
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Free Tools for Your Website</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/tools/audit" className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 transition-all group space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <Search size={20} />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                AI SEO Audit Tool
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Analyze technical SEO bottlenecks, speed score, and schema readiness in seconds.
              </p>
            </div>
            <div className="text-xs font-bold text-blue-400 flex items-center gap-1">
              <span>Run Free Audit</span> <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link href="/tools/calculator" className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition-all group space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
                <Calculator size={20} />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                ROI & Growth Calculator
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Estimate revenue boost and growth impact of upgrading to a high-speed web application.
              </p>
            </div>
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <span>Calculate ROI</span> <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* FAQS */}
      <section id="services" className="py-16 px-4 max-w-4xl mx-auto border-t border-slate-900 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-400">Everything you need to know before starting a project.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-400 shrink-0" /> {faq.q}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed pl-6">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-slate-900 text-center space-y-4 text-xs text-slate-500">
        <div className="flex flex-wrap justify-center gap-3 text-slate-400">
          <Link href="/card" className="hover:text-white transition-colors">Digital Business Card</Link>
          <span>{"\u2022"}</span>
          <a href="https://www.upwork.com/freelancers/~0171c1dda123ee65e4" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Upwork Profile</a>
          <span>{"\u2022"}</span>
          <a href="https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">PeoplePerHour</a>
          <span>{"\u2022"}</span>
          <a href="https://www.fiverr.com/s/9d2vwoA" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Fiverr Profile</a>
          <span>{"\u2022"}</span>
          <a href="https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <span>{"\u2022"}</span>
          <a href="https://github.com/mohsinshahzad4142" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub Profile</a>
        </div>
        <p>{"\u00A9"} 2026 Muhammad Mohsin Shahzad. All rights reserved.</p>
      </footer>

    </main>
  );
}




