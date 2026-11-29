"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowLeft, FileText, Upload, Trash2, Rocket, Loader2 } from "lucide-react";
type BlogRecord = {
  id: string;
  title?: string;
  slug?: string;
  status?: string;
  date?: string;
  excerpt?: string;
  coverImage?: string;
  tags?: string[];
  createdAt?: unknown;
};

type CloudinaryWidget = {
  open: () => void;
};

type CloudinaryUploadResult = {
  event?: string;
  info?: {
    secure_url?: string;
  };
};

declare global {
  interface Window {
    cloudinary?: {
      createUploadWidget: (
        options: {
          cloudName: string;
          uploadPreset: string;
          sources: string[];
          multiple: boolean;
        },
        callback: (error: unknown, result: unknown) => void
      ) => CloudinaryWidget;
    };
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function getTimestamp(value: unknown): number {
  if (isRecord(value) && typeof value.seconds === "number") {
    return value.seconds * 1000;
  }

  if (typeof value !== "string" && typeof value !== "number") {
    return 0;
  }

  const timestamp = new Date(value).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function normalizeBlogs(value: unknown): BlogRecord[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (item): item is Record<string, unknown> =>
        isRecord(item) &&
        (typeof item.id === "string" || typeof item.id === "number")
    )
    .map((item) => ({
      id: String(item.id),
      title: getString(item.title),
      slug: getString(item.slug),
      status: getString(item.status),
      date: getString(item.date),
      excerpt: getString(item.excerpt),
      coverImage: getString(item.coverImage ?? item.image),
      tags: Array.isArray(item.tags)
        ? item.tags.filter((tag): tag is string => typeof tag === "string")
        : [],
      createdAt: item.createdAt,
    }));
}


export default function AdminBlog() {
  const [blogs, setBlogs] = useState<BlogRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [publishNow, setPublishNow] = useState(true);

  // Fetch blogs from Firebase Firestore on load
  useEffect(() => {
    async function fetchBlogs() {
      try {
        const response = await fetch("/api/admin/data", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch blogs. Please check admin login.");
        }

        const result: unknown = await response.json();
        const collections =
          isRecord(result) && Array.isArray(result.collections)
            ? result.collections.filter(isRecord)
            : [];

        const blogCollection = collections.find(
          (item) => item.collection === "blogs"
        );

        const blogList = normalizeBlogs(blogCollection?.records).sort(
          (a, b) =>
            getTimestamp(b.createdAt) - getTimestamp(a.createdAt)
        );

        setBlogs(blogList);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setFetching(false);
      }
    }
    fetchBlogs();
  }, []);

  // Cloudinary Upload Widget Handler
  const openCloudinaryWidget = () => {
    if (!window.cloudinary) {
      alert("Cloudinary script not loaded yet. Please paste image URL directly or try again.");
      return;
    }
    const myWidget = window.cloudinary.createUploadWidget(
      {
        cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "your_cloud_name",
        uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "your_upload_preset",
        sources: ["local", "url", "camera"],
        multiple: false,
      },
      (error: unknown, result: unknown) => {
        if (
          !error &&
          isRecord(result) &&
          result.event === "success" &&
          isRecord(result.info) &&
          typeof result.info.secure_url === "string"
        ) {
          setCoverImage(result.info.secure_url);
          alert("Cover image uploaded successfully to Cloudinary!");
        }
      }
    );
    myWidget.open();
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    setLoading(true);

    try {
      const tagArray = tags ? tags.split(",").map(t => t.trim()) : ["#Next.js", "#WebDevelopment"];
      const newBlogPost = {
        title,
        slug: (slug || title).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
        image: coverImage || "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
        excerpt: excerpt || "Discover how modern web applications are built...",
        content,
        tags: tagArray,
        published: publishNow
      };

      const response = await fetch("/api/admin/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "blogs",
          data: newBlogPost,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to publish blog.");
      }

      const createdBlog: unknown = await response.json();

      if (
        !isRecord(createdBlog) ||
        (typeof createdBlog.id !== "string" &&
          typeof createdBlog.id !== "number")
      ) {
        throw new Error("Blog was saved, but the server did not return its ID.");
      }

      setBlogs((current) => [
        {
          ...newBlogPost,
          id: String(createdBlog.id),
          status: publishNow ? "Published" : "Draft",
          coverImage: newBlogPost.image,
          date: new Date().toLocaleDateString(),
        },
        ...current,
      ]);

      setTitle("");
      setSlug("");
      setCoverImage("");
      setExcerpt("");
      setContent("");
      setTags("");
      alert("?? Blog Post successfully published!");
    } catch (error) {
      console.error("Error adding blog: ", error);
      alert("Failed to publish blog. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    try {
      const response = await fetch("/api/admin/data", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "blogs",
          id,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete blog.");
      }
      setBlogs(blogs.filter(b => b.id !== id));
      alert("Blog deleted successfully.");
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 text-xs">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <Link href="/admin" className="text-slate-400 hover:text-white flex items-center gap-1 bg-slate-900 w-fit px-3 py-1.5 rounded-full border border-slate-800">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="text-indigo-400"/> Blog Management (Firebase + Cloudinary)
          </h1>
          <p className="text-slate-400">Create, manage, and publish articles directly to Firestore with Cloudinary assets.</p>
        </div>

        {/* Create Form */}
        <form onSubmit={handlePublish} className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">? Create New Blog Post</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Blog Title</label>
              <input type="text" placeholder="Article Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500" required />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">URL Slug</label>
              <input type="text" placeholder="building-modern-web-apps" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-bold">Cover Image (Cloudinary URL or Upload)</label>
            <div className="flex gap-2">
              <input type="text" placeholder="https://res.cloudinary.com/..." value={coverImage} onChange={(e) => setCoverImage(e.target.value)} className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500" />
              <button type="button" onClick={openCloudinaryWidget} className="px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center gap-1 shadow-md">
                <Upload size={14} /> Cloudinary Upload
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-bold">Tags (comma separated)</label>
            <input type="text" placeholder="#Next.js, #TypeScript, #SaaS" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500" />
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-bold">Short Excerpt (Card Summary)</label>
            <textarea rows={2} placeholder="Brief card summary..." value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500" />
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-bold">Full Article Content (Markdown / HTML / Text)</label>
            <textarea rows={5} placeholder="Write your full article here..." value={content} onChange={(e) => setContent(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500" />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="pub" checked={publishNow} onChange={(e) => setPublishNow(e.target.checked)} className="w-4 h-4 rounded bg-slate-950 border-slate-800" />
            <label htmlFor="pub" className="text-slate-300 font-bold">Publish immediately</label>
          </div>

          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin" size={16} /> : <>Publish Blog Post <Rocket size={16} /></>}
          </button>
        </form>

        {/* Published Articles List */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-white">?? Firestore Articles ({blogs.length})</h2>
          {fetching ? (
            <p className="text-slate-500">Loading articles from Firestore...</p>
          ) : blogs.length === 0 ? (
            <p className="text-slate-500">No blog articles found in Firestore database.</p>
          ) : (
            blogs.map((b) => (
              <div key={b.id} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-900 font-bold text-[10px]">{b.status}</span>
                    <h3 className="font-bold text-white text-base mt-2">{b.title}</h3>
                    <p className="text-slate-400 text-[10px] mt-0.5">{b.date}</p>
                  </div>
                  <button onClick={() => deleteBlog(b.id)} className="p-2 bg-red-950/60 border border-red-900 text-red-400 rounded-xl hover:bg-red-900">
                    <Trash2 size={14} />
                  </button>
                </div>

                <p className="text-slate-300 leading-relaxed">{b.excerpt}</p>

                {b.coverImage && (
                  <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-800">
                    <img src={b.coverImage} alt={b.title} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {b.tags?.map((t: string, idx: number) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800 text-[10px]">{t}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </main>
  );
}
