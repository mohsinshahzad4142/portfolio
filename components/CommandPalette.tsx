"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { BriefcaseBusiness, Download, FileText, Mail, Moon, Newspaper, Search, Sun, X } from "lucide-react";

type SearchEntry = {
  id: string;
  title: string;
  description: string;
  href: string;
  group: "Pages" | "Projects" | "Blog";
};

type SiteSearchResponse = {
  projects?: Array<{ title: string; slug: string; category: string; description: string; tags: string[] }>;
  blogs?: Array<{ title: string; slug: string; excerpt: string; tags: string[] }>;
};

async function fetchSiteSearch(url: string): Promise<SiteSearchResponse> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Search is unavailable");
  return response.json() as Promise<SiteSearchResponse>;
}

const pages: SearchEntry[] = [
  ["Home", "/", "Portfolio home"],
  ["About", "/about", "Profile, skills, and certifications"],
  ["Services", "/services", "Services and packages"],
  ["Projects", "/projects", "Project portfolio and case studies"],
  ["Blog", "/blog", "Articles and developer notes"],
  ["Reviews", "/reviews", "Client reviews"],
  ["Resources", "/resources", "Developer resources"],
  ["Contact", "/contact", "Contact and inquiry form"],
  ["Book a call", "/book-call", "Schedule a discovery call"],
  ["Website audit", "/tools/audit", "Website audit tool"],
  ["Project calculator", "/tools/calculator", "Estimate a project"],
  ["Changelog", "/changelog", "Recent site updates"],
  ["Digital business card", "/card", "Contact card and profile links"],
  ["Freelance profile", "/mohsin", "Freelance profile"],
  ["Status", "/status", "Service status"],
].map(([title, href, description]) => ({
  id: `page-${href}`,
  title,
  href,
  description,
  group: "Pages" as const,
}));

const siteActions = [
  { id: "copy-email", title: "Copy email", description: "Copy mohsinshahzad4142@gmail.com", action: "copy-email" as const },
  { id: "download-cv", title: "Download CV", description: "Download the existing resume PDF", action: "download-cv" as const },
  { id: "change-theme", title: "Change theme", description: "Switch between light and dark themes", action: "change-theme" as const },
];

export default function CommandPalette({ variant = "default" }: { variant?: "home" | "default" }) {
  const isHome = variant === "home";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { data: searchData, isLoading: loading, error: searchError } = useSWR<SiteSearchResponse>(
    open ? "/api/site-search" : null,
    fetchSiteSearch,
  );
  const remoteItems = useMemo(() => {
    const projects: SearchEntry[] = (searchData?.projects || []).map((project) => ({
      id: `project-${project.slug}`,
      title: project.title,
      description: [project.category, project.description, ...project.tags].filter(Boolean).join(" · "),
      href: `/projects/${encodeURIComponent(project.slug)}`,
      group: "Projects",
    }));
    const blogs: SearchEntry[] = (searchData?.blogs || []).map((blog) => ({
      id: `blog-${blog.slug}`,
      title: blog.title,
      description: [blog.excerpt, ...blog.tags].filter(Boolean).join(" · "),
      href: `/blog/${encodeURIComponent(blog.slug)}`,
      group: "Blog",
    }));
    return [...projects, ...blogs];
  }, [searchData]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);

  const entries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return [...pages, ...remoteItems]
      .filter((entry) => !normalizedQuery || `${entry.title} ${entry.description}`.toLowerCase().includes(normalizedQuery))
      .slice(0, 12);
  }, [query, remoteItems]);

  const matchingActions = siteActions.filter((action) =>
    !query.trim() || `${action.title} ${action.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const close = () => setOpen(false);
  const runAction = async (action: (typeof siteActions)[number]["action"]) => {
    if (action === "copy-email") {
      try {
        await navigator.clipboard.writeText("mohsinshahzad4142@gmail.com");
        setMessage("Email address copied");
      } catch {
        setMessage("Could not access the clipboard");
      }
      return;
    }
    if (action === "download-cv") {
      const link = document.createElement("a");
      link.href = "/resume.pdf";
      link.download = "resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setMessage("CV download started");
      return;
    }
    window.dispatchEvent(new Event("site:toggle-theme"));
    setMessage("Theme changed");
  };

  const selectEntry = (index: number) => {
    const entry = entries[index];
    if (!entry) return;
    close();
    router.push(entry.href);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site (Ctrl+K)"
        className={
          isHome
            ? "inline-flex size-10 items-center justify-center gap-2 rounded-full border border-home-surface bg-home-surface/40 text-home-muted transition hover:border-home-accent/50 hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent sm:w-auto sm:px-3.5"
            : "inline-flex size-9 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 transition hover:border-blue-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:h-10 sm:w-auto sm:px-3"
        }
      >
        <Search size={15} aria-hidden="true" />
        <span className={`hidden font-medium sm:inline ${isHome ? "text-sm" : "text-xs"}`}>Search</span>
        <kbd
          className={
            isHome
              ? "hidden rounded-md border border-home-surface px-1.5 py-0.5 font-mono text-[10px] text-home-muted sm:inline"
              : "hidden rounded border border-slate-700 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline"
          }
        >
          ⌘K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center bg-slate-950/75 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="command-palette-title" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl shadow-black/50">
            <div className="flex items-center gap-3 border-b border-slate-800 px-4">
              <Search size={18} className="shrink-0 text-blue-400" aria-hidden="true" />
              <h2 id="command-palette-title" className="sr-only">Search this site</h2>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); setMessage(""); }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(index + 1, Math.max(0, entries.length - 1))); }
                  if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(0, index - 1)); }
                  if (event.key === "Enter") { event.preventDefault(); selectEntry(activeIndex); }
                }}
                placeholder="Search pages, projects, and blog posts..."
                aria-label="Search pages, projects, and blog posts"
                aria-controls="command-palette-results"
                aria-activedescendant={entries[activeIndex] ? `command-item-${activeIndex}` : undefined}
                className="h-14 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
              <button type="button" onClick={close} aria-label="Close search" className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"><X size={17} /></button>
            </div>

            <div id="command-palette-results" role="listbox" aria-label="Search results" className="max-h-[55vh] overflow-y-auto p-3">
              {entries.length > 0 && (
                <div className="mb-3">
                  <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Search results</p>
                  {entries.map((entry, index) => {
                    const Icon = entry.group === "Projects" ? BriefcaseBusiness : entry.group === "Blog" ? Newspaper : FileText;
                    return (
                      <Link
                        id={`command-item-${index}`}
                        key={entry.id}
                        href={entry.href}
                        role="option"
                        aria-selected={activeIndex === index}
                        onClick={close}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition ${activeIndex === index ? "bg-blue-500/10 text-white" : "text-slate-200 hover:bg-slate-900"}`}
                      >
                        <Icon size={16} className="mt-0.5 shrink-0 text-blue-400" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{entry.title}</span>
                          <span className="mt-0.5 block truncate text-xs text-slate-500">{entry.description}</span>
                        </span>
                        <span className="pt-0.5 text-[10px] text-slate-500">{entry.group}</span>
                      </Link>
                    );
                  })}
                </div>
              )}

              {matchingActions.length > 0 && (
                <div>
                  <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Actions</p>
                  {matchingActions.map((action) => {
                    const Icon = action.action === "copy-email" ? Mail : action.action === "download-cv" ? Download : action.action === "change-theme" ? Sun : Moon;
                    return (
                      <button key={action.id} type="button" role="option" aria-selected="false" onClick={() => void runAction(action.action)} className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-slate-200 transition hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
                        <Icon size={16} className="mt-0.5 shrink-0 text-blue-400" aria-hidden="true" />
                        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{action.title}</span><span className="mt-0.5 block text-xs text-slate-500">{action.description}</span></span>
                        <span className="pt-0.5 text-[10px] text-slate-500">Action</span>
                      </button>
                    );
                  })}
                </div>
              )}
              {loading && <p className="px-3 py-4 text-sm text-slate-500">Loading project and article results…</p>}
              {searchError && <p role="alert" className="px-3 py-4 text-sm text-amber-300">Some project or article results could not be loaded.</p>}
              {!loading && !searchError && entries.length === 0 && matchingActions.length === 0 && <p className="px-3 py-8 text-center text-sm text-slate-400">No matching pages, projects, articles, or actions.</p>}
              {message && <p role="status" className="px-3 pb-2 pt-3 text-xs text-emerald-400">{message}</p>}
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3 text-[11px] text-slate-500">
              <span>{message || "Type to search across the portfolio"}</span>
              <span><kbd className="rounded border border-slate-700 px-1.5 py-0.5">Esc</kbd> to close</span>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
