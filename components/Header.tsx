"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import useSWR from "swr";
import SiteExperienceControls from "@/components/SiteExperienceControls";
import CommandPalette from "@/components/CommandPalette";

type Availability = { available: boolean; label: string };

const fetcher = async (url: string): Promise<Availability> => {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Availability could not be loaded.");
  return response.json();
};

export default function Header() {
  const pathname = usePathname();
  const [karachiTime, setKarachiTime] = useState("");
  const { data: availability } = useSWR<Availability>("/api/availability", fetcher, {
    fallbackData: { available: true, label: "Available for projects" },
    refreshInterval: 60_000,
  });

  useEffect(() => {
    const updateKarachiTime = () => setKarachiTime(new Intl.DateTimeFormat("en-PK", {
      timeZone: "Asia/Karachi",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date()));
    updateKarachiTime();
    const interval = window.setInterval(updateKarachiTime, 30_000);
    return () => window.clearInterval(interval);
  }, []);
  const isHome = pathname === "/";
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: isHome ? "#about" : "/about" },
    { name: "Services", href: isHome ? "#services" : "/services" },
    { name: "Projects", href: isHome ? "#projects" : "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: isHome ? "#contact" : "/contact" },
  ];

  const headerClass = isHome
    ? "fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2"
    : "fixed left-0 right-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 px-4 py-2.5 backdrop-blur-md";
  const containerClass = isHome
    ? "relative mx-auto flex min-h-14 items-center justify-between rounded-full border border-home-surface bg-home-bg/95 px-3 shadow-lg shadow-black/20 backdrop-blur-xl sm:px-5"
    : "mx-auto flex max-w-7xl items-center justify-between";

  return (
    <header className={headerClass}>
      <div className={containerClass}>
        <Link href="/" className={`group flex min-w-0 items-center ${isHome ? "gap-2.5" : "gap-3"}`}>
          <span className={isHome ? "relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-home-accent/60 bg-home-surface transition group-hover:border-home-accent sm:h-9 sm:w-9" : "relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-blue-500/80 bg-slate-900 transition-colors group-hover:border-blue-400"}>
            <Image src="/mohsin2.webp" alt="Mohsin Shahzad" fill sizes="36px" className="object-cover" />
          </span>
          <span className="flex flex-col text-left">
            <span className={isHome ? "whitespace-nowrap text-sm font-semibold leading-tight tracking-tight text-home-text transition group-hover:text-home-accent" : "whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-white transition-colors group-hover:text-blue-400 md:text-base"}>Mohsin Shahzad</span>
            <span className={isHome ? "hidden text-[10px] font-medium uppercase tracking-wider text-home-muted sm:block" : "text-[10px] font-semibold uppercase tracking-wider text-slate-400"}>Full Stack &amp; AI Dev</span>
            <span className="mt-1 flex items-center gap-1 text-sm leading-none text-slate-300" title={availability?.label || "Available for projects"}>
              <span className={`inline-flex max-w-32 items-center gap-1 truncate rounded-full border px-1.5 py-1 ${availability?.available ? "border-emerald-500/30 text-emerald-300" : "border-slate-700 text-slate-300"}`}>
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${availability?.available ? "bg-emerald-400" : "bg-slate-500"}`} aria-hidden="true" />
                <span className="truncate">{availability?.label || "Available for projects"}</span>
              </span>
              <time className="hidden whitespace-nowrap text-slate-400 sm:inline">PKT {karachiTime || "--:--"}</time>
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className={isHome ? "hidden items-center gap-3 text-xs font-medium lg:flex xl:gap-5" : "hidden items-center gap-5 text-xs font-semibold text-slate-300 md:flex"}>
          {navLinks.map((link) => {
            const isActive = link.name === "Home" ? isHome : pathname === link.href;
            const linkClass = isHome
              ? `rounded-full px-2 py-2 transition-colors hover:text-home-text ${isActive ? "text-home-accent" : "text-home-muted"}`
              : `transition-colors hover:text-white ${isActive ? "font-bold text-blue-400" : "text-slate-300"}`;
            return <Link key={link.name} href={link.href} className={linkClass}>{link.name}</Link>;
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <CommandPalette />
          <Link
            href="/book-call"
            className={isHome ? "hidden whitespace-nowrap rounded-full bg-home-accent px-2 py-2.5 text-xs font-semibold text-home-text transition hover:brightness-110 sm:inline-flex sm:px-4" : "hidden whitespace-nowrap rounded-xl bg-blue-600 px-2 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-500 sm:inline-flex sm:px-4"}
          >
            {isHome ? "Book a call" : "Book Call"}
          </Link>
          <SiteExperienceControls />
        </div>

      </div>
    </header>
  );
}
