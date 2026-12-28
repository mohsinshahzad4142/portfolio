import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-300">
          <FileText size={20} aria-hidden="true" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Developer resources are not published yet
          </h1>
          <p className="text-sm leading-relaxed text-slate-400">
            Downloadable templates, checklists and boilerplates will be listed here once real files are ready.
            There is nothing to download right now.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition-all hover:bg-blue-500"
          >
            Read the developer blog <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-bold text-slate-200 transition-all hover:border-blue-500"
          >
            View services
          </Link>
        </div>
      </div>
    </main>
  );
}
