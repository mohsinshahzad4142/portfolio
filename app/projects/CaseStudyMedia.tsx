"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  title: string;
  screenshots: string[];
  architecture: string;
};

export default function CaseStudyMedia({ title, screenshots, architecture }: Props) {
  const components = architecture.split(/\r?\n/).map((item) => item.trim()).filter(Boolean).slice(0, 24);
  const hasScreenshots = screenshots.length > 0;
  const hasArchitecture = components.length > 0;
  const [view, setView] = useState<"ui" | "architecture">(hasScreenshots ? "ui" : "architecture");

  if (!hasScreenshots && !hasArchitecture) return null;

  return (
    <section className="space-y-5" aria-label="Case study visuals">
      {hasScreenshots && hasArchitecture ? (
        <div className="inline-flex rounded-full border border-slate-800 bg-slate-900 p-1" role="group" aria-label="Choose case study view">
          <button type="button" onClick={() => setView("ui")} aria-pressed={view === "ui"} className={`rounded-full px-4 py-2 text-sm font-medium transition ${view === "ui" ? "bg-blue-600 text-white" : "text-slate-300 hover:text-white"}`}>UI</button>
          <button type="button" onClick={() => setView("architecture")} aria-pressed={view === "architecture"} className={`rounded-full px-4 py-2 text-sm font-medium transition ${view === "architecture" ? "bg-blue-600 text-white" : "text-slate-300 hover:text-white"}`}>Architecture</button>
        </div>
      ) : null}

      {view === "ui" && hasScreenshots ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {screenshots.map((screenshot, index) => (
            <a key={`${screenshot}-${index}`} href={screenshot} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400">
              <Image src={screenshot} alt={`${title} interface screenshot ${index + 1}`} width={1200} height={800} unoptimized className="aspect-video w-full object-cover" />
            </a>
          ))}
        </div>
      ) : null}

      {view === "architecture" && hasArchitecture ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 md:p-8">
          <h2 className="text-lg font-semibold text-white">Architecture components</h2>
          <p className="mt-2 text-sm text-slate-400">Only components supplied for this project are shown; relationships are not inferred.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Project architecture components">
            {components.map((component) => (
              <div key={component} role="listitem" className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-4 text-sm font-medium text-slate-200">{component}</div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
