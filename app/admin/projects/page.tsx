"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, FolderKanban, Rocket, Upload, Loader2 } from "lucide-react";
import { CloudinaryUploadButton } from "@/components/CloudinaryUploadButton";

export default function AdminProjects() {
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SaaS Web Apps");
  const [description, setDescription] = useState("");
  const [projectImage, setProjectImage] = useState("");
  const [screenshots, setScreenshots] = useState("");
  const [status, setStatus] = useState("🟢 Live");
  const [published, setPublished] = useState(true);
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [tags, setTags] = useState("");
  const [challenge, setChallenge] = useState("");
  const [solution, setSolution] = useState("");
  const [result, setResult] = useState("");
  const [architecture, setArchitecture] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    setLoading(true);

    try {
      const tagArray = tags ? tags.split(",").map(t => t.trim()) : ["Next.js", "Tailwind", "Firebase"];
      const newProject = {
  slug: title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
        title,
        category,
        description,
        image: projectImage,
        screenshots: screenshots.split(/\r?\n/).map((url) => url.trim()).filter(Boolean),
        status,
        published,
        liveUrl,
        githubUrl,
        tags: tagArray,
        challenge,
        solution,
        result,
        architecture,
        createdAt: new Date().toISOString()
      };

      const response = await fetch("/api/admin/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "projects",
          data: {
            ...newProject,
            createdAt: new Date().toISOString(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Project save failed. Please check admin login.");
      }
      alert("🚀 Project successfully published to Firestore database!");
      
      setTitle("");
      setDescription("");
      setProjectImage("");
      setPublished(true);
      setScreenshots("");
      setLiveUrl("");
      setGithubUrl("");
      setTags("");
      setChallenge("");
      setSolution("");
      setResult("");
      setArchitecture("");
    } catch {
        alert("Failed to save project to Firestore.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 text-xs">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link href="/admin" className="text-slate-400 hover:text-white flex items-center gap-1 bg-slate-900 w-fit px-3 py-1.5 rounded-full border border-slate-800">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <FolderKanban className="text-cyan-400"/> Add New Project (Firebase + Cloudinary)
        </h1>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Project Overview</h2>
            
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Project Title</label>
              <input type="text" placeholder="e.g. Smart Clinic ERP" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold">Category</label>
                <input type="text" placeholder="e.g. Full Stack SaaS" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
              </div>
              <div className="space-y-1">
                <label className="text-slate-300 font-bold">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500">
                  <option>🟢 Live</option>
                  <option>🟡 In Development</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="project-published"
                checked={published}
                onChange={(event) => setPublished(event.target.checked)}
                className="h-4 w-4 rounded border-slate-700 bg-slate-950"
              />
              <label htmlFor="project-published" className="text-slate-300 font-bold">
                Show this project on the public portfolio
              </label>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Description</label>
              <textarea rows={3} placeholder="Brief summary of the project..." value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Project Image (Cloudinary URL or Upload)</label>
              <div className="flex gap-2">
                <input type="text" placeholder="https://res.cloudinary.com/..." value={projectImage} onChange={(e) => setProjectImage(e.target.value)} className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
                <CloudinaryUploadButton
                  folder="projects"
                  onUpload={setProjectImage}
                  className="px-4 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold flex items-center gap-1 shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Upload size={14} /> Cloudinary Upload
                </CloudinaryUploadButton>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Case Study Screenshots (HTTPS URLs, one per line)</label>
              <textarea rows={3} placeholder="https://..." value={screenshots} onChange={(e) => setScreenshots(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
              <p className="text-slate-500">Up to 12 screenshot URLs. This field is optional.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold">Live Demo URL (Optional)</label>
                <input type="text" placeholder="https://..." value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
              </div>
              <div className="space-y-1">
                <label className="text-slate-300 font-bold">GitHub URL (Optional)</label>
                <input type="text" placeholder="https://github.com/..." value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Tech Stack Tags (Comma separated)</label>
              <input type="text" placeholder="Next.js, React, Tailwind, Python FastAPI" value={tags} onChange={(e) => setTags(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Case Study Details (Optional)</h2>
            
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Challenge</label>
              <textarea rows={2} placeholder="What was the core problem?" value={challenge} onChange={(e) => setChallenge(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Solution</label>
              <textarea rows={2} placeholder="How did you solve it?" value={solution} onChange={(e) => setSolution(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Result / Key Takeaway</label>
              <textarea rows={2} placeholder="What was the ultimate outcome?" value={result} onChange={(e) => setResult(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
            </div>
            <div className="space-y-1">
              <label className="text-slate-300 font-bold">Architecture components (one verified component per line)</label>
              <textarea rows={3} maxLength={4000} placeholder="Leave blank to keep the architecture diagram hidden." value={architecture} onChange={(e) => setArchitecture(e.target.value)} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-extrabold flex items-center justify-center gap-2 shadow-lg disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin" size={16} /> : <><Rocket size={16} /> Publish Project</>}
          </button>
        </form>
      </div>
    </main>
  );
}

