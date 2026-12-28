import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { ArrowLeft, Home, SearchX } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Muhammad Mohsin Shahzad",
  // Next.js already emits a noindex robots tag for 404 responses, so clear the inherited robots metadata to keep one tag.
  robots: null,
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <section className="min-h-[80vh] flex items-center justify-center px-4 py-24">
        <div className="max-w-xl mx-auto text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
            <SearchX className="h-10 w-10 text-blue-400" />
          </div>

          <p className="mb-3 text-sm font-bold tracking-[0.3em] text-blue-400">
            ERROR 404
          </p>

          <h1 className="mb-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
            Page Not Found
          </h1>

          <p className="mb-9 text-base leading-7 text-slate-400">
            The page you are looking for may have been moved, removed,
            or is temporarily unavailable.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              <Home size={18} />
              Back to Home
            </Link>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              <ArrowLeft size={18} />
              Explore Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
