import type { MetadataRoute } from "next";
import { projectCaseStudyCatalog } from "@/data/projectCaseStudyCatalog";
import { getBlogPostSlug, getPublishedBlogs } from "@/lib/publicBlogs";
import { getPublicProjects } from "@/lib/publicProjects";
import { getApprovedReviews } from "@/lib/publicReviews";
import { siteConfig } from "@/lib/siteMetadata";

export const dynamic = "force-dynamic";

const BASE_URL = siteConfig.url;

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
  "/resources",
  "/changelog",
  "/privacy",
  "/calculator",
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
    ...makeEntry(`${BASE_URL}${route}`, route === "/" ? 1 : route === "/services" || route === "/projects" ? 0.9 : 0.7),
    lastModified,
  }));

  const projectSlugs = new Set(projectCaseStudyCatalog.map((project) => project.slug));
  let publicProjects: Awaited<ReturnType<typeof getPublicProjects>> = [];

  try {
    publicProjects = await getPublicProjects();
    for (const project of publicProjects) {
      if (project.slug) projectSlugs.add(project.slug);
    }
  } catch {
    publicProjects = [];
  }

  for (const slug of projectSlugs) {
    const project = publicProjects.find((item) => item.slug === slug);
    const projectLastModified = getValidDate(project?.createdAt);
    entries.push({
      ...makeEntry(`${BASE_URL}/projects/${encodeURIComponent(slug)}`, 0.7, "monthly"),
      ...(projectLastModified ? { lastModified: projectLastModified } : {}),
    });
  }

  try {
    const blogs = await getPublishedBlogs();
    if (blogs.length > 0) {
      entries.push(makeEntry(`${BASE_URL}/blog`, 0.9));
    }
    for (const post of blogs) {
      const slug = getBlogPostSlug(post);
      if (!slug) continue;
      const postLastModified = getValidDate(post.createdAt);
      entries.push({
        ...makeEntry(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, 0.7, "monthly"),
        ...(postLastModified ? { lastModified: postLastModified } : {}),
      });
    }
  } catch {
    // Blog entries are optional.
  }

  if (((await getApprovedReviews())?.length ?? 0) > 0) {
    entries.push(makeEntry(`${BASE_URL}/reviews`, 0.5, "monthly"));
  }

  return entries;
}
