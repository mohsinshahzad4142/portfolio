"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Pencil, Plus, Save, Trash2, X } from "lucide-react";

type BlogPost = {
  id: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  image?: string;
  coverImage?: string;
  tags?: string[] | string;
  createdAt?: unknown;
  published?: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

type BlogForm = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
};

const emptyForm: BlogForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: "",
  tags: "",
  published: false,
  seoTitle: "",
  seoDescription: "",
};

function toForm(post: BlogPost): BlogForm {
  return {
    title: post.title ?? "",
    slug: post.slug ?? "",
    excerpt: post.excerpt ?? "",
    content: post.content ?? "",
    image: post.image ?? post.coverImage ?? "",
    tags: Array.isArray(post.tags) ? post.tags.join(", ") : post.tags ?? "",
    published: post.published === true,
    seoTitle: post.seoTitle ?? "",
    seoDescription: post.seoDescription ?? "",
  };
}

function getDate(value: unknown): string {
  const date = typeof value === "string" || typeof value === "number" ? new Date(value) : null;
  return date && Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date)
    : "Date not set";
}

function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function AdminBlogsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [form, setForm] = useState<BlogForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/data", { cache: "no-store" });
      if (!response.ok) throw new Error(response.status === 401 ? "Sign in to the admin dashboard to manage posts." : "Unable to load blog posts.");
      const result = await response.json();
      const collection = result.collections?.find((item: { collection?: string }) => item.collection === "blogs");
      setPosts(Array.isArray(collection?.records) ? collection.records : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to load blog posts.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => { void loadPosts(); }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadPosts]);

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setNotice("");
  }

  function update<K extends keyof BlogForm>(field: K, value: BlogForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function savePost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const payload = {
      ...form,
      slug: slugify(form.slug || form.title),
      tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    };

    try {
      const response = await fetch("/api/admin/data", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "blogs", ...(editingId ? { id: editingId } : {}), data: payload }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save this post.");
      resetForm();
      setNotice(payload.published ? "Post published." : "Draft saved.");
      await loadPosts();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save this post.");
    } finally {
      setSaving(false);
    }
  }

  async function deletePost(id: string) {
    if (!window.confirm("Permanently delete this post?")) return;
    setError("");
    try {
      const response = await fetch("/api/admin/data", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "blogs", id }),
      });
      if (!response.ok) throw new Error("Unable to delete this post.");
      setPosts((current) => current.filter((post) => post.id !== id));
      if (editingId === id) resetForm();
      setNotice("Post deleted.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to delete this post.");
    }
  }

  const inputClass = "w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-sky-400";
  const labelClass = "mb-1.5 block text-sm font-medium text-slate-300";

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <Link href="/admin" className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={16} /> Admin dashboard</Link>
            <h1 className="flex items-center gap-3 text-3xl font-semibold tracking-tight"><FileText className="text-sky-400" /> Blog library</h1>
            <p className="mt-2 text-sm text-slate-400">Write and manage published articles and drafts. Nothing is published until you choose it.</p>
          </div>
          <button type="button" onClick={() => { resetForm(); document.getElementById("blog-editor")?.scrollIntoView({ behavior: "smooth" }); }} className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"><Plus size={16} /> New post</button>
        </header>

        {(error || notice) && <p role={error ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm ${error ? "border-rose-900 bg-rose-950/50 text-rose-200" : "border-emerald-900 bg-emerald-950/40 text-emerald-200"}`}>{error || notice}</p>}

        <section id="blog-editor" className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div><h2 className="text-lg font-semibold">{editingId ? "Edit post" : "Create a post"}</h2><p className="mt-1 text-sm text-slate-400">SEO fields are optional; the post content and excerpt remain the source of truth.</p></div>
            {editingId && <button type="button" onClick={resetForm} aria-label="Cancel editing" className="rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white"><X size={18} /></button>}
          </div>
          <form onSubmit={savePost} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div><label className={labelClass} htmlFor="post-title">Title</label><input id="post-title" className={inputClass} maxLength={180} required value={form.title} onChange={(event) => { const value = event.target.value; setForm((current) => ({ ...current, title: value, slug: editingId ? current.slug : slugify(value) })); }} /></div>
              <div><label className={labelClass} htmlFor="post-slug">URL slug</label><input id="post-slug" className={inputClass} maxLength={180} required value={form.slug} onChange={(event) => update("slug", slugify(event.target.value))} /><p className="mt-1 text-xs text-slate-500">/blog/{form.slug || "your-post-slug"}</p></div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div><label className={labelClass} htmlFor="post-image">Cover image URL</label><input id="post-image" type="url" className={inputClass} placeholder="https://…" value={form.image} onChange={(event) => update("image", event.target.value)} /></div>
              <div><label className={labelClass} htmlFor="post-tags">Tags</label><input id="post-tags" className={inputClass} placeholder="Next.js, engineering" value={form.tags} onChange={(event) => update("tags", event.target.value)} /></div>
            </div>
            <div><label className={labelClass} htmlFor="post-excerpt">Excerpt</label><textarea id="post-excerpt" className={inputClass} rows={3} maxLength={600} value={form.excerpt} onChange={(event) => update("excerpt", event.target.value)} /></div>
            <div><label className={labelClass} htmlFor="post-content">Article content</label><textarea id="post-content" className={`${inputClass} font-mono leading-relaxed`} rows={12} maxLength={100000} required value={form.content} onChange={(event) => update("content", event.target.value)} /></div>
            <fieldset className="rounded-lg border border-slate-800 p-4">
              <legend className="px-2 text-sm font-semibold text-slate-200">Search & social metadata</legend>
              <div className="grid gap-5 md:grid-cols-2">
                <div><label className={labelClass} htmlFor="seo-title">SEO title</label><input id="seo-title" className={inputClass} maxLength={70} value={form.seoTitle} onChange={(event) => update("seoTitle", event.target.value)} /><p className="mt-1 text-xs text-slate-500">{form.seoTitle.length}/70</p></div>
                <div><label className={labelClass} htmlFor="seo-description">Meta description</label><textarea id="seo-description" className={inputClass} rows={2} maxLength={200} value={form.seoDescription} onChange={(event) => update("seoDescription", event.target.value)} /><p className="mt-1 text-xs text-slate-500">{form.seoDescription.length}/200</p></div>
              </div>
            </fieldset>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
              <label className="inline-flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" checked={form.published} onChange={(event) => update("published", event.target.checked)} className="size-4 accent-sky-400" /> Publish this post</label>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300 disabled:opacity-50"><Save size={16} />{saving ? "Saving…" : editingId ? "Save changes" : form.published ? "Publish post" : "Save draft"}</button>
            </div>
          </form>
        </section>

        <section aria-labelledby="posts-heading">
          <div className="mb-4 flex items-end justify-between"><div><h2 id="posts-heading" className="text-xl font-semibold">Your posts</h2><p className="mt-1 text-sm text-slate-400">{posts.length} {posts.length === 1 ? "entry" : "entries"} in Firestore</p></div></div>
          {loading ? <p className="py-8 text-sm text-slate-400">Loading posts…</p> : posts.length === 0 ? <div className="rounded-xl border border-dashed border-slate-700 px-6 py-12 text-center"><FileText className="mx-auto mb-3 text-slate-500" size={24} /><p className="font-medium">No posts yet</p><p className="mt-1 text-sm text-slate-400">Create a post when you have content ready to publish.</p></div> : <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800">{posts.map((post) => <article key={post.id} className="flex flex-col justify-between gap-4 bg-slate-900/40 p-5 sm:flex-row sm:items-center"><div className="min-w-0"><div className="mb-2 flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${post.published ? "bg-emerald-950 text-emerald-300" : "bg-slate-800 text-slate-300"}`}>{post.published ? "Published" : "Draft"}</span><span className="text-xs text-slate-500">{getDate(post.createdAt)}</span></div><h3 className="truncate font-semibold">{post.title || "Untitled"}</h3><p className="mt-1 truncate text-sm text-slate-400">{post.excerpt || "No excerpt"}</p><p className="mt-1 truncate font-mono text-xs text-slate-500">/blog/{post.slug}</p></div><div className="flex shrink-0 gap-2"><button type="button" onClick={() => { setEditingId(post.id); setForm(toForm(post)); setError(""); setNotice(""); document.getElementById("blog-editor")?.scrollIntoView({ behavior: "smooth" }); }} className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm hover:bg-slate-800"><Pencil size={14} /> Edit</button><button type="button" onClick={() => void deletePost(post.id)} aria-label={`Delete ${post.title || "untitled post"}`} className="rounded-md border border-slate-700 p-2 text-rose-300 hover:bg-rose-950"><Trash2 size={16} /></button></div></article>)}</div>}
        </section>
      </div>
    </main>
  );
}
