import type { Metadata } from "next";
import BlogListingClient from "./BlogListingClient";
import { getPublishedBlogs } from "@/lib/publicBlogs";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { siteConfig } from "@/lib/siteMetadata";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";

export const dynamic = "force-dynamic";

const blogTitle = "Developer Blog | Muhammad Mohsin Shahzad";
const blogDescription = "Practical tutorials and guides on Next.js, full-stack development, AI automation and technical SEO from Muhammad Mohsin Shahzad.";

export async function generateMetadata(): Promise<Metadata> {
  let blogs: Awaited<ReturnType<typeof getPublishedBlogs>> = [];

  try {
    blogs = await getPublishedBlogs();
  } catch {
    blogs = [];
  }

  if (blogs.length === 0) {
    return {
      title: blogTitle,
      description: blogDescription,
      alternates: { canonical: `${siteConfig.url}/blog` },
      robots: { index: false, follow: true },
    };
  }

  return createSeoMetadata({ title: blogTitle, description: blogDescription, path: "/blog" });
}

function getDateValue(date: unknown): number {
  if (!date) return 0;

  if (date instanceof Date) {
    return Number.isNaN(date.getTime()) ? 0 : date.getTime();
  }

  if (typeof date === "string" || typeof date === "number") {
    const parsed = new Date(date).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  if (typeof date !== "object") return 0;

  if ("toDate" in date && typeof date.toDate === "function") {
    const converted = date.toDate();
    return converted instanceof Date && !Number.isNaN(converted.getTime())
      ? converted.getTime()
      : 0;
  }

  if ("seconds" in date && typeof date.seconds === "number") {
    return date.seconds * 1000;
  }

  if ("_seconds" in date && typeof date._seconds === "number") {
    return date._seconds * 1000;
  }

  return 0;
}

export default async function BlogPage() {
  let blogs: Awaited<ReturnType<typeof getPublishedBlogs>> = [];
  let loadError = false;

  try {
    blogs = await getPublishedBlogs();

    blogs.sort(
      (a, b) => getDateValue(b.createdAt) - getDateValue(a.createdAt)
    );
  } catch {
    loadError = true;
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: `${siteConfig.url}/` },
        { name: "Blog", url: `${siteConfig.url}/blog` },
      ]} />
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <span className="text-blue-400 uppercase tracking-widest text-sm font-semibold">
            Insights & Knowledge
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-4">
            Developer <span className="text-blue-500">Blog</span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Tutorials, technology insights, and practical guides
            for modern web development and software engineering.
          </p>
        </div>

        {loadError && (
          <div className="text-center py-12 text-red-400">
            Unable to load articles. Please try again later.
          </div>
        )}

        {!loadError && blogs.length === 0 && (
          <div className="text-center py-20 border border-slate-800 rounded-2xl">
            <h2 className="text-xl font-bold">
              No Published Articles Yet
            </h2>

            <p className="text-slate-400 mt-3">
              New articles will appear here once they are published.
            </p>
          </div>
        )}

        {!loadError && blogs.length > 0 && (
          <BlogListingClient
            posts={blogs.map((blog) => ({
              ...blog,
              createdAt: getDateValue(blog.createdAt),
            }))}
          />
        )}
      </section>
    </main>
  );
}
