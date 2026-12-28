"use client";

import { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { ArrowUpRight, Award, Eye, Heart } from "lucide-react";
import HeroBackdrop from "@/app/components/HeroBackdrop";

type Availability = { available: boolean; label: string };
type PortfolioEngagement = {
  stats?: Record<string, { views?: number | null; likes?: number | null }>;
  liked?: Record<string, boolean>;
};

const fetchAvailability = async (url: string): Promise<Availability> => {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Availability could not be loaded.");
  return response.json();
};

const fetchPortfolioEngagement = async (url: string): Promise<PortfolioEngagement> => {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Portfolio engagement could not be loaded.");
  return response.json();
};

export default function HomeHero() {
  const { data: availability } = useSWR<Availability>("/api/availability", fetchAvailability, {
    fallbackData: { available: true, label: "Available for new projects" },
    refreshInterval: 60_000,
  });
  const available = availability?.available ?? true;
  const statusLabel = availability?.label || "Available for new projects";

  const { data: engagement, error: engagementError, mutate: mutateEngagement } = useSWR<PortfolioEngagement>(
    "/api/engagement?targets=portfolio-site",
    fetchPortfolioEngagement,
    { revalidateOnFocus: false },
  );
  const portfolioStats = engagement?.stats?.["portfolio-site"];
  const portfolioViews = typeof portfolioStats?.views === "number" ? portfolioStats.views : null;
  const portfolioLikes = typeof portfolioStats?.likes === "number" ? portfolioStats.likes : null;
  const isEngagementLoading = engagement === undefined && !engagementError;
  const hasLikedPortfolio = engagement?.liked?.["portfolio-site"] === true;
  const [isTogglingLike, setIsTogglingLike] = useState(false);

  const handleTogglePortfolioLike = async () => {
    if (isTogglingLike || portfolioLikes === null) return;
    setIsTogglingLike(true);

    const nextLiked = !hasLikedPortfolio;
    const optimistic = (current?: PortfolioEngagement): PortfolioEngagement => {
      const currentStats = current?.stats?.["portfolio-site"] ?? { views: portfolioViews, likes: portfolioLikes };
      const currentLikes = currentStats.likes ?? portfolioLikes;
      return {
        stats: {
          ...current?.stats,
          "portfolio-site": {
            views: currentStats.views,
            likes: Math.max(0, currentLikes + (nextLiked ? 1 : -1)),
          },
        },
        liked: { ...current?.liked, "portfolio-site": nextLiked },
      };
    };

    try {
      await mutateEngagement(optimistic, { revalidate: false });
      const response = await fetch("/api/engagement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggleLike", target: "portfolio-site" }),
      });
      if (!response.ok) throw new Error("Portfolio like could not be updated.");
      const payload = await response.json();
      await mutateEngagement(
        (current) => ({
          stats: {
            ...current?.stats,
            "portfolio-site": { views: payload.stats.views, likes: payload.stats.likes },
          },
          liked: { ...current?.liked, "portfolio-site": payload.stats.liked === true },
        }),
        { revalidate: false },
      );
    } catch {
      await mutateEngagement();
    } finally {
      setIsTogglingLike(false);
    }
  };

  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-home-surface/70 bg-home-bg">
      <HeroBackdrop />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-6 pb-12 pt-32 sm:px-8 md:min-h-[620px] md:pb-16 md:pt-36">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="inline-flex items-center gap-2 rounded-full border border-home-surface bg-home-surface/40 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-home-muted">
              <span className="relative flex size-1.5" aria-hidden="true">
                {available ? (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 motion-safe:animate-ping" />
                ) : null}
                <span className={`relative inline-flex size-1.5 rounded-full ${available ? "bg-emerald-400" : "bg-home-muted"}`} />
              </span>
              {statusLabel}
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-home-surface bg-home-surface/40 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-home-muted">
              <Eye size={13} className="text-home-accent" aria-hidden="true" />
              <span className="inline-flex min-w-[11.25rem] items-center tabular-nums">
                {isEngagementLoading ? (
                  <>
                    <span className="inline-block h-3 w-16 rounded-full bg-home-surface motion-safe:animate-pulse" aria-hidden="true" />
                    <span className="sr-only">Loading portfolio views</span>
                  </>
                ) : portfolioViews !== null ? (
                  <>{portfolioViews.toLocaleString("en-US")} portfolio views</>
                ) : (
                  <span aria-label="Portfolio views are temporarily unavailable">&mdash; portfolio views</span>
                )}
              </span>
            </p>
            <button
              type="button"
              onClick={handleTogglePortfolioLike}
              disabled={isEngagementLoading || portfolioLikes === null || isTogglingLike}
              aria-pressed={hasLikedPortfolio}
              aria-label={
                portfolioLikes === null
                  ? "Portfolio likes are temporarily unavailable"
                  : hasLikedPortfolio
                    ? `Unlike the portfolio (${portfolioLikes} likes)`
                    : `Like the portfolio (${portfolioLikes} likes)`
              }
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent disabled:cursor-not-allowed ${
                hasLikedPortfolio && portfolioLikes !== null
                  ? "border-home-accent/60 bg-home-accent/15 text-home-text"
                  : "border-home-surface bg-home-surface/40 text-home-muted hover:border-home-accent/50 hover:text-home-text"
              }`}
            >
              <Heart size={13} className={hasLikedPortfolio && portfolioLikes !== null ? "fill-home-accent text-home-accent" : "text-home-accent"} aria-hidden="true" />
              <span className="inline-flex min-w-[4.75rem] items-center tabular-nums">
                {isEngagementLoading ? (
                  <>
                    <span className="inline-block h-3 w-10 rounded-full bg-home-surface motion-safe:animate-pulse" aria-hidden="true" />
                    <span className="sr-only">Loading portfolio likes</span>
                  </>
                ) : portfolioLikes !== null ? (
                  <>{portfolioLikes.toLocaleString("en-US")} likes</>
                ) : (
                  <span aria-hidden="true">&mdash; likes</span>
                )}
              </span>
            </button>
          </div>

          <h1 className="mt-7 text-balance text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] text-home-text sm:text-6xl lg:text-[4.25rem]">
            Full stack developer in Pakistan, building <span className="text-home-accent">Next.js apps and AI tools</span>.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-home-muted sm:text-lg">
            I build fast, scalable web apps with Next.js, React, Node.js and Python, from SaaS dashboards to AI-powered
            tools. I focus on clean code, performance, security and clear communication from start to launch.
          </p>

          <p className="mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-home-muted sm:text-[15px]">
            <span className="font-semibold text-home-text">Cost and fit:</span> projects start at $99 for an SEO and
            performance fix, $149 for a WordPress site, $199 for an API, $299 for a full stack web app, $349 for an
            online store, $399 for an AI feature and $499 for a SaaS dashboard. If your idea falls outside these, the
            free call is where we scope it.{" "}
            <Link
              href="/services"
              className="font-semibold text-home-accent underline decoration-home-accent/40 underline-offset-4 transition hover:decoration-home-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
            >
              See services and pricing
            </Link>
            .
          </p>

          <div className="mt-9 flex flex-col gap-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-5">
              <div className="shrink-0">
                <Link
                  href="/book-call"
                  aria-describedby="free-call-note"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-home-accent px-5 text-sm font-semibold text-home-text shadow-lg shadow-home-accent/20 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg"
                >
                  Book a free call <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <p id="free-call-note" className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-home-muted">
                  30 minutes on Google Meet: we review your idea, goals and stack, and you leave with a clear scope and
                  price range. Bring your idea, links to anything you already have, and a budget in mind.
                </p>
              </div>

              <a
                href="/DSTP_Certificate_%204BGXU6JMK%20mern.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-sm items-start gap-3 rounded-xl border border-home-surface bg-home-surface/30 px-4 py-3 text-left transition hover:border-home-accent/60 hover:bg-home-surface/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
              >
                <Award size={18} className="mt-0.5 shrink-0 text-home-accent" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-home-muted">
                    Certificate &middot; DigiSkills.pk
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug text-home-text">
                    Full Stack Development with MERN
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-home-muted">
                    ID 4BGXU6JMK &middot; view the certificate PDF (opens in a new tab)
                  </span>
                </span>
              </a>
            </div>

            <nav aria-label="More ways to check my work" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <Link
                href="/projects"
                className="text-home-muted underline decoration-home-surface underline-offset-4 transition hover:text-home-text hover:decoration-home-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
              >
                View projects and case studies
              </Link>
              <a
                href="/resume.pdf"
                download
                className="text-home-muted underline decoration-home-surface underline-offset-4 transition hover:text-home-text hover:decoration-home-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
              >
                Download CV (PDF)
              </a>
              <a
                href="https://github.com/mohsinshahzad4142"
                target="_blank"
                rel="noopener noreferrer"
                className="text-home-muted underline decoration-home-surface underline-offset-4 transition hover:text-home-text hover:decoration-home-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
              >
                Browse GitHub repositories
              </a>
            </nav>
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
