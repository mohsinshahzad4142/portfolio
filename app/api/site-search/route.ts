import { NextResponse } from "next/server";
import { projectCaseStudyCatalog } from "@/data/projectCaseStudyCatalog";
import { getPublishedBlogs } from "@/lib/publicBlogs";
import { getPublicProjects } from "@/lib/publicProjects";

export const dynamic = "force-dynamic";

function createSlug(blog: { id: string; slug?: string; title?: string }) {
  return blog.slug || blog.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || blog.id;
}

export async function GET() {
  const projectsBySlug = new Map(projectCaseStudyCatalog.map((project) => [project.slug, {
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    tags: project.stack,
  }]));

  try {
    const projects = await getPublicProjects();
    for (const project of projects) {
      const existing = projectsBySlug.get(project.slug);
      projectsBySlug.set(project.slug, {
        title: project.title || existing?.title || "Project",
        slug: project.slug,
        category: project.category || existing?.category || "",
        description: project.description || existing?.description || "",
        tags: project.tags.length ? project.tags : existing?.tags || [],
      });
    }
  } catch {
    // The public catalog remains available when Firestore is not configured.
  }

  let blogs: Array<{ title: string; slug: string; excerpt: string; tags: string[] }> = [];
  try {
    const published = await getPublishedBlogs();
    blogs = published.map((blog) => ({
      title: blog.title || "Untitled Article",
      slug: createSlug(blog),
      excerpt: blog.excerpt || "",
      tags: Array.isArray(blog.tags)
        ? blog.tags
        : typeof blog.tags === "string"
          ? blog.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
          : [],
    }));
  } catch {
    // Search remains usable for pages and projects if blog storage is unavailable.
  }

  return NextResponse.json(
    { projects: Array.from(projectsBySlug.values()), blogs },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
