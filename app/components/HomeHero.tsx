"use client";

import Link from "next/link";
import useSWR from "swr";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroBackdrop from "@/app/components/HeroBackdrop";

type Availability = { available: boolean; label: string };

const fetchAvailability = async (url: string): Promise<Availability> => {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Availability could not be loaded.");
  return response.json();
};

export default function HomeHero() {
  const { data: availability } = useSWR<Availability>("/api/availability", fetchAvailability, {
    fallbackData: { available: true, label: "Available for new projects" },
    refreshInterval: 60_000,
  });
  const available = availability?.available ?? true;
  const statusLabel = availability?.label || "Available for new projects";

  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-home-surface/70 bg-home-bg">
      <HeroBackdrop />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-6 pb-12 pt-32 sm:px-8 md:min-h-[620px] md:pb-16 md:pt-36">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-home-surface bg-home-surface/40 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-home-muted">
            <span className="relative flex size-1.5" aria-hidden="true">
              {available ? (
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 motion-safe:animate-ping" />
              ) : null}
              <span className={`relative inline-flex size-1.5 rounded-full ${available ? "bg-emerald-400" : "bg-home-muted"}`} />
            </span>
            {statusLabel}
          </p>

          <h1 className="mt-7 text-balance text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] text-home-text sm:text-6xl lg:text-[4.25rem]">
            Full stack systems and <span className="text-home-accent">AI tools,</span> built to ship.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-home-muted sm:text-lg">
            I build fast, scalable web apps with Next.js, React, Node.js and Python, from SaaS dashboards to AI-powered
            tools. I focus on clean code, performance, security and clear communication from start to launch.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-home-accent px-5 text-sm font-semibold text-home-text shadow-lg shadow-home-accent/20 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg"
            >
              View projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/book-call"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-home-surface px-5 text-sm font-semibold text-home-text transition hover:border-home-accent/60 hover:bg-home-surface/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
            >
              Book a call <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-home-muted">
          <p>Pakistan · Remote for global clients</p>
          <p>UTC+5</p>
        </div>
      </div>
    </section>
  );
}
