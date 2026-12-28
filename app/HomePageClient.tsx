"use client";

import { useEffect, useState } from "react";
import EngagementViewTracker from "@/app/components/EngagementViewTracker";
import HomeHero from "@/app/components/HomeHero";
import { HomeFAQ, HomeFooter, HomeProjects, HomeResources, HomeServices, type HomeProject } from "@/app/components/HomeSections";
import { featuredProjects } from "@/data/featuredProjects";
import type { PublicProject } from "@/lib/publicProjects";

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

const initialProjects: HomeProject[] = featuredProjects.map((project) => ({
  id: project.id,
  title: project.title,
  category: project.category,
  desc: project.description,
  stack: project.stack,
  caseStudy: `/projects/${project.slug}`,
  liveUrl: project.liveUrl,
  github: project.githubUrl,
  views: null,
  likes: null,
}));

function mergeProjectsWithDatabase(base: HomeProject[], firestoreProjects: FirestoreProjectData[]): HomeProject[] {
  const mergedProjects = [...base];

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
      stack: Array.isArray(project.tags) && project.tags.length > 0 ? project.tags : existing?.stack || [],
      image: project.image || existing?.image,
      liveUrl: project.liveUrl || existing?.liveUrl || "",
      github: project.githubUrl || existing?.github || "",
      caseStudy: `/projects/${slug}`,
      views: existing?.views ?? null,
      likes: existing?.likes ?? null,
    };

    if (existingIndex >= 0) mergedProjects[existingIndex] = syncedProject;
    else mergedProjects.push(syncedProject);
  }

  return mergedProjects;
}

export default function HomePageClient({ firestoreProjects }: { firestoreProjects: PublicProject[] }) {
  const [projectsData, setProjectsData] = useState<HomeProject[]>(() => mergeProjectsWithDatabase(initialProjects, firestoreProjects));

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

        setProjectsData((previous) => previous.map((project) => {
          const slug = project.caseStudy.split("/").filter(Boolean).pop();
          const stats = slug ? payload.stats?.[slug] : undefined;
          if (!stats) return project;
          return {
            ...project,
            views: typeof stats.views === "number" ? stats.views : project.views,
            likes: typeof stats.likes === "number" ? stats.likes : project.likes,
          };
        }));
      } catch {
      }
    };

    void loadEngagement();
    return () => { active = false; };
  }, []);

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
    } catch {
    }
  };

  return (
    <main className="min-h-screen bg-home-bg text-home-text selection:bg-home-accent selection:text-home-text">
      <EngagementViewTracker target="portfolio-site" />
      <HomeHero />
      <div className="mx-auto max-w-7xl space-y-4 px-3 pb-6 pt-4 sm:px-6">
        <HomeServices />
        <HomeProjects projects={projectsData} onLike={handleProjectLike} />
        <HomeResources />
        <HomeFAQ />
        <HomeFooter />
      </div>
    </main>
  );
}
