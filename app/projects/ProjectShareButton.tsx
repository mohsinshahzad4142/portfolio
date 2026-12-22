"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export default function ProjectShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
        setMessage("Project shared");
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setMessage("Link copied");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setMessage("Unable to share this project");
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button type="button" onClick={() => void share()} className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
        <Share2 size={15} aria-hidden="true" /> Share project
      </button>
      <span aria-live="polite" className="sr-only">{message}</span>
    </span>
  );
}
