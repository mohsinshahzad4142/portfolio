"use client";
import React, { useState } from "react";
import Navbar from "@/components/navbar";
import { Download, FileText, Code, CheckSquare, Sparkles, Check } from "lucide-react";

export default function ResourcesPage() {
  const [downloaded, setDownloaded] = useState<Record<string, boolean>>({});

  const handleDownload = (title: string, category: string) => {
    setDownloaded(prev => ({ ...prev, [title]: true }));

    // Generate a real downloadable file content dynamically
    let fileContent = `# ${title}\n\nThank you for downloading from Mohsin Shahzad!\nCategory: ${category}\n\nThis is your starter resource file. For custom development or full source code access, contact Mohsin directly via /chat or /book-call.`;
    let fileName = `${title.toLowerCase().replace(/[^a-z0-9]/g, "-")}.txt`;

    if (category === "Boilerplate") {
      fileContent = `# ${title}\n\n// Quick Setup Instructions:\n1. Clone the repository\n2. Run 'npm install'\n3. Configure your .env.local keys (Firebase / API keys)\n4. Run 'npm run dev' to start local server.\n\nDeveloped by Muhammad Mohsin (Mohsin Shahzad)`;
      fileName = "nextjs-enterprise-boilerplate.txt";
    } else if (category === "Checklist") {
      fileContent = `# ${title}\n\n- [ ] Setup Next.js 14 App Router\n- [ ] Configure dynamic metadata & OpenGraph tags\n- [ ] Implement sitemap.ts and robots.ts\n- [ ] Optimize Core Web Vitals & Image loading\n- [ ] Deploy to Vercel with custom domain\n\nDeveloper: Muhammad Mohsin`;
      fileName = "fullstack-seo-checklist-2026.txt";
    }

    const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resources = [
    {
      title: "Next.js 14 Enterprise Boilerplate",
      category: "Boilerplate",
      description: "Production-ready starter template with TypeScript, Tailwind CSS, Authentication, and Firebase integration.",
      downloads: "1.2k",
      icon: <Code className="text-blue-400" size={20} />
    },
    {
      title: "Full-Stack SEO Checklist 2026",
      category: "Checklist",
      description: "A comprehensive 40-point technical SEO checklist for Next.js apps, metadata, sitemaps, and core Web Vitals.",
      downloads: "3.4k",
      icon: <CheckSquare className="text-emerald-400" size={20} />
    },
    {
      title: "Tailwind CSS UI Component Kit",
      category: "UI Templates",
      description: "Modern dark-mode glassmorphic components, cards, navigation bars, and pricing sections.",
      downloads: "2.1k",
      icon: <FileText className="text-purple-400" size={20} />
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 pt-32 pb-20">
        <div className="space-y-3 mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-xs">
            <Sparkles size={14} /> Free Developer Assets
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">Free Developer Resources</h1>
          <p className="text-slate-400 text-sm">Download high-quality boilerplates, checklists, and UI templates built for modern web developers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resources.map((res, idx) => {
            const isDownloaded = downloaded[res.title];
            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-700 transition-all shadow-xl">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                    {res.icon}
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">{res.category}</span>
                  <h3 className="text-base font-bold text-white">{res.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{res.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">{res.downloads} downloads</span>
                  <button 
                    onClick={() => handleDownload(res.title, res.category)}
                    className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                      isDownloaded 
                        ? "bg-emerald-600 text-white" 
                        : "bg-blue-600 hover:bg-blue-500 text-white"
                    }`}
                  >
                    {isDownloaded ? <Check size={14} /> : <Download size={14} />}
                    {isDownloaded ? "Downloaded" : "Download"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}