"use client";

import { useEffect, useState } from "react";
import EngagementViewTracker from "@/app/components/EngagementViewTracker";
import HomeHero from "@/app/components/HomeHero";
import { HomeFAQ, HomeFooter, HomeProjects, HomeResources, HomeServices, type HomeProject } from "@/app/components/HomeSections";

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

const initialProjects: HomeProject[] = [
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
    likes: 142,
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
    likes: 98,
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
    likes: 115,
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
    likes: 85,
  },
];

export default function HomePage() {
  const [, setPortfolioViews] = useState(856);
  const [, setPortfolioLikes] = useState(39);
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
        const response = await fetch(`/api/engagement?targets=${targets.join(",")}`, { cache: "no-store" });
        if (!response.ok) throw new Error("Unable to load engagement statistics");
        const payload = await response.json();
        if (!active) return;

        const portfolio = payload.stats?.["portfolio-site"];
        if (portfolio) {
          setPortfolioViews(portfolio.views);
          setPortfolioLikes(portfolio.likes);
        }
        setHasLikedPortfolio(payload.liked?.["portfolio-site"] === true);
        setProjectsData((previous) => previous.map((project) => {
          const slug = project.caseStudy.split("/").filter(Boolean).pop();
          const stats = slug ? payload.stats?.[slug] : undefined;
          return stats ? { ...project, views: stats.views, likes: stats.likes } : project;
        }));
      } catch (error) {
        console.error("Engagement stats load failed:", error);
      }
    };

    void loadEngagement();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;

    const loadFirestoreProjects = async () => {
      try {
        const response = await fetch("/api/projects");
        if (!response.ok) throw new Error("Unable to load projects");
        const payload = (await response.json()) as { projects?: FirestoreProjectData[] };
        const firestoreProjects = Array.isArray(payload.projects) ? payload.projects : [];
        if (!active) return;

        const dynamicTargets = Array.from(new Set(
          firestoreProjects
            .map((project) => project.slug || project.id || "")
            .filter((target) => /^[a-z0-9-]{1,100}$/.test(target)),
        ));
        const dynamicEngagement: Record<string, { views: number; likes: number }> = {};

        for (let index = 0; index < dynamicTargets.length; index += 30) {
          const batch = dynamicTargets.slice(index, index + 30);
          const engagementResponse = await fetch(`/api/engagement?targets=${batch.join(",")}`, { cache: "no-store" });
          if (!engagementResponse.ok) throw new Error("Unable to load dynamic project engagement");
          const engagementPayload = await engagementResponse.json();
          Object.assign(dynamicEngagement, engagementPayload.stats || {});
        }

        if (!active) return;
        setProjectsData((previousProjects) => {
          const mergedProjects = [...previousProjects];
          for (const project of firestoreProjects) {
            const slug = project.slug || project.id;
            if (!slug) continue;
            const existingIndex = mergedProjects.findIndex((item) => item.id === slug || item.caseStudy.split("/").filter(Boolean).pop() === slug);
            const existing = existingIndex >= 0 ? mergedProjects[existingIndex] : undefined;
            const syncedProject: HomeProject = {
              ...existing,
              id: existing?.id || slug,
              title: project.title || existing?.title || "Untitled Project",
              category: project.category || existing?.category || "Web Development",
              desc: project.description || existing?.desc || "",
              stack: Array.isArray(project.tags) ? project.tags : existing?.stack || [],
              image: project.image || existing?.image,
              liveUrl: project.liveUrl || existing?.liveUrl || "",
              github: project.githubUrl || existing?.github || "",
              caseStudy: `/projects/${slug}`,
              views: dynamicEngagement[slug]?.views ?? existing?.views ?? 0,
              likes: dynamicEngagement[slug]?.likes ?? existing?.likes ?? 0,
            };
            if (existingIndex >= 0) mergedProjects[existingIndex] = syncedProject;
            else mergedProjects.push(syncedProject);
          }
          return mergedProjects;
        });
      } catch (error) {
        console.error("Firestore projects sync failed:", error);
      }
    };

    void loadFirestoreProjects();
    return () => { active = false; };
  }, []);

  const handlePortfolioLike = async () => {
    try {
      const response = await fetch("/api/engagement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggleLike", target: "portfolio-site" }),
      });
      if (!response.ok) throw new Error("Unable to update portfolio like");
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
    const slug = project?.caseStudy.split("/").filter(Boolean).pop();
    if (!slug) return;

    try {
      const response = await fetch("/api/engagement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like", target: slug }),
      });
      if (!response.ok) throw new Error("Unable to update project like");
      const payload = await response.json();
      setProjectsData((previous) => previous.map((item) => item.id === id
        ? { ...item, views: payload.stats.views, likes: payload.stats.likes }
        : item));
    } catch (error) {
      console.error("Project like failed:", error);
    }
  };

  return (
    <main className="min-h-screen bg-home-bg text-home-text selection:bg-home-accent selection:text-home-text">
      <EngagementViewTracker target="portfolio-site" />
      <div className="mx-auto max-w-7xl space-y-4 px-3 pb-6 pt-24 sm:px-6 md:pt-28">
        <HomeHero hasLikedPortfolio={hasLikedPortfolio} onLike={handlePortfolioLike} />
        <HomeServices />
        <HomeProjects projects={projectsData} onLike={handleProjectLike} />
        <HomeResources />
        <HomeFAQ />
        <HomeFooter />
      </div>
    </main>
  );
}
