"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary";

interface BlogListingPost {
  id: string;
  title?: string;
  slug?: string;
  content?: string;
  excerpt?: string;
  tags?: string[] | string;
  createdAt?: number;
  image?: string;
  coverImage?: string;
}

function getTags(value: BlogListingPost["tags"]): string[] {
  if (Array.isArray(value)) return value.filter(Boolean);
  return typeof value === "string"
    ? value.split(",").map((tag) => tag.trim()).filter(Boolean)
    : [];
}

function createSlug(blog: BlogListingPost) {
  return (
    blog.slug ||
    blog.title
      ?.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") ||
    blog.id
  );
}

function formatDate(timestamp?: number): string {
  if (!timestamp) return "Recently Published";
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function getReadingTime(post: BlogListingPost): number {
  const words = (post.content || post.excerpt || "")
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export default function BlogListingClient({ posts }: { posts: BlogListingPost[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const tags = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => getTags(post.tags)))).sort((a, b) => a.localeCompare(b)),
    [posts],
  );
  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const postTags = getTags(post.tags);
      const matchesTag = activeTag === "All" || postTags.includes(activeTag);
      const searchable = [post.title, post.excerpt, post.content, ...postTags]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return matchesTag && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeTag, posts, query]);

  return (
    <section aria-label="Search and filter articles" className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative block w-full md:max-w-md">
          <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles, topics, and tags"
            className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </label>
        <p className="text-sm text-slate-400" aria-live="polite">
          {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
        </p>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by tag">
          {["All", ...tags].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              aria-pressed={activeTag === tag}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${activeTag === tag ? "border-blue-500 bg-blue-600 text-white" : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-600 hover:text-white"}`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-white">No articles found</h2>
          <p className="mt-2 text-sm text-slate-400">Try another search or clear the selected tag.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setActiveTag("All"); }}
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-blue-500 hover:text-white"
          >
            <X size={14} aria-hidden="true" /> Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((blog) => {
            const image = optimizeCloudinaryImageUrl(blog.image || blog.coverImage || "");
            const postTags = getTags(blog.tags);
            return (
              <article
                key={blog.id}
                className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition-all hover:border-blue-500/50"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-800">
                  {image ? (
                    <Image src={image} alt={blog.title || "Blog cover"} fill unoptimized sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-blue-400">DEV</div>
                  )}
                </div>
                <div className="space-y-4 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {postTags.map((tag) => (
                        <button key={tag} type="button" onClick={() => setActiveTag(tag)} className="text-xs font-semibold text-blue-400 hover:text-blue-300">{tag}</button>
                      ))}
                    </div>
                    <time className="shrink-0 whitespace-nowrap text-xs text-slate-500">
                      {formatDate(blog.createdAt)}
                    </time>
                  </div>
                  <h2 className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-blue-400">
                    {blog.title || "Untitled Article"}
                  </h2>
                  <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">
                    {blog.excerpt || "Explore this article and discover more about modern technology."}
                  </p>
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <Link href={`/blog/${createSlug(blog)}`} className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300">
                      Read Article <span aria-hidden="true">→</span>
                    </Link>
                    <span className="whitespace-nowrap text-xs text-slate-500">{getReadingTime(blog)} min read</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
