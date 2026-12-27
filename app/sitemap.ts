import type { MetadataRoute } from "next";
import { projectCaseStudyCatalog } from "@/data/projectCaseStudyCatalog";
import { getPublishedBlogs } from "@/lib/publicBlogs";
import { getPublicProjects } from "@/lib/publicProjects";
import { getApprovedReviews } from "@/lib/publicReviews";

export const dynamic = "force-dynamic";

const BASE_URL = "https://mohsinshahzad.vercel.app";

const indexableRoutes = [
  "/",
  "/about",
  "/contact",
  "/services",
  "/services/nextjs-development",
  "/services/nextjs-full-stack-developer",
  "/services/saas-development",
  "/services/saas-dashboard",
  "/services/ai-web-apps",
  "/services/ai-web-app",
  "/services/ecommerce",
  "/services/wordpress",
  "/services/wordpress-woocommerce",
  "/services/mern",
  "/services/api-development",
  "/services/nextjs-seo",
  "/services/python",
  "/projects",
  "/blog",
  "/resources",
  "/book-call",
  "/changelog",
  "/privacy",
  "/calculator",
  "/tools/audit",
  "/tools/calculator",
];

function getValidDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  let date: Date | undefined;

  if (value instanceof Date) date = value;
  else if (typeof value === "object" && value !== null && "toDate" in value && typeof value.toDate === "function") date = value.toDate();
  else if (typeof value === "object" && value !== null && "seconds" in value && typeof value.seconds === "number") date = new Date(value.seconds * 1000);
  else if (typeof value === "string" || typeof value === "number") date = new Date(value);

  return date && !Number.isNaN(date.getTime()) ? date : undefined;
}

function makeEntry(url: string, priority: number, changeFrequency: "weekly" | "monthly" = "weekly") {
  return { url, priority, changeFrequency } as const;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = indexableRoutes.map((route) => ({
    ...makeEntry(`${BASE_URL}${route === "/" ? "/" : route}`, route === "/" ? 1 : route === "/services" || route === "/projects" || route === "/blog" ? 0.9 : 0.7),
    lastModified,
  }));

  const projectSlugs = new Set(projectCaseStudyCatalog.map((project) => project.slug));
  try {
    const projects = await getPublicProjects();
    for (const project of projects) {
      if (project.slug) projectSlugs.add(project.slug);
    }
    for (const slug of projectSlugs) {
      const project = projects.find((item) => item.slug === slug);
      const lastModified = getValidDate(project?.createdAt);
      entries.push({
        ...makeEntry(`${BASE_URL}/projects/${encodeURIComponent(slug)}`, 0.7, "monthly"),
        ...(lastModified ? { lastModified } : {}),
      });
    }
  } catch {
    for (const slug of projectSlugs) {
      entries.push(makeEntry(`${BASE_URL}/projects/${encodeURIComponent(slug)}`, 0.7, "monthly"));
    }
  }

  try {
    const blogs = await getPublishedBlogs();
    if (blogs.length > 0) entries.push(makeEntry(`${BASE_URL}/blog`, 0.9));
    for (const post of blogs) {
      const slug = typeof post.slug === "string" && post.slug
        ? post.slug
        : post.title?.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (!slug) continue;
      const lastModified = getValidDate(post.createdAt);
      entries.push({
        ...makeEntry(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, 0.7, "monthly"),
        ...(lastModified ? { lastModified } : {}),
      });
    }
  } catch {
  }

  if (((await getApprovedReviews())?.length ?? 0) > 0) {
    entries.push(makeEntry(`${BASE_URL}/reviews`, 0.5, "monthly"));
  }

  return entries;
}
