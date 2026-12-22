import type { MetadataRoute } from "next";
import { getPublishedBlogs } from "@/lib/publicBlogs";
import { getPublicProjects } from "@/lib/publicProjects";

export const dynamic = "force-dynamic";

const BASE_URL = "https://mohsinshahzad.vercel.app";

const staticRoutes = [
  "",
  "/about",
  "/mohsin",
  "/contact",
  "/calculator",
  "/reviews",
  "/changelog",
  "/book-call",
  "/card",
  "/services",
  "/services/nextjs-development",
  "/services/nextjs-full-stack-developer",
  "/services/saas-development",
  "/services/saas-dashboard",
  "/services/ai-web-apps",
  "/services/ai-web-app",
  "/services/ecommerce",
  "/services/wordpress",
  "/services/mern",
  "/services/api-development",
  "/services/nextjs-seo",
  "/services/python",
  "/projects",
  "/blog",
  "/tools/audit",
  "/tools/calculator",
];

const staticProjectSlugs = [
  "smart-clinic-erp",
  "ai-resume-studio",
  "mohsin-ai-freelancer-assistant",
  "mohsin-aesthetic-wear",
];

function getValidDate(value: unknown): Date | undefined {
  if (!value) return undefined;

  let date: Date | undefined;

  if (value instanceof Date) {
    date = value;
  } else if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    date = value.toDate();
  } else if (
    typeof value === "object" &&
    value !== null &&
    "seconds" in value &&
    typeof value.seconds === "number"
  ) {
    date = new Date(value.seconds * 1000);
  } else if (typeof value === "string" || typeof value === "number") {
    date = new Date(value);
  }

  return date && !Number.isNaN(date.getTime()) ? date : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route ? `${BASE_URL}${route}` : `${BASE_URL}/`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : route === "/services" || route === "/projects" || route === "/blog" ? 0.9 : 0.7,
  }));

  const projectSlugs = new Set(staticProjectSlugs);

  try {
    const projects = await getPublicProjects();

    for (const project of projects) {
      if (project.slug) projectSlugs.add(project.slug);
    }

    for (const slug of projectSlugs) {
      const project = projects.find((item) => item.slug === slug);
      const lastModified = getValidDate(project?.createdAt);

      entries.push({
        url: `${BASE_URL}/projects/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly",
        priority: 0.7,
        ...(lastModified ? { lastModified } : {}),
      });
    }
  } catch (error) {
    console.error("Sitemap: Unable to load public projects:", error);

    for (const slug of staticProjectSlugs) {
      entries.push({
        url: `${BASE_URL}/projects/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  try {
    const blogs = await getPublishedBlogs();

    for (const post of blogs) {
      const slug = typeof post.slug === "string" && post.slug
        ? post.slug
        : post.title?.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (!slug) continue;

      const lastModified = getValidDate(post.createdAt);

      entries.push({
        url: `${BASE_URL}/blog/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly",
        priority: 0.7,
        ...(lastModified ? { lastModified } : {}),
      });
    }
  } catch (error) {
    console.error("Sitemap: Unable to load published blogs:", error);
  }

  return entries;
}




