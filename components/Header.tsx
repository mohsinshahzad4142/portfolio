"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import SiteExperienceControls from "@/components/SiteExperienceControls";
import CommandPalette from "@/components/CommandPalette";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Reviews", href: "/reviews" },
  { name: "Blog", href: "/blog" },
  { name: "Resume", href: "/resume.pdf", external: true },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const headerClass = isHome
    ? "fixed inset-x-0 top-0 z-50 border-b border-home-surface/70 bg-home-bg/85 backdrop-blur-xl"
    : "fixed left-0 right-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 px-4 py-2.5 backdrop-blur-md";
  const containerClass = isHome
    ? "mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8"
    : "mx-auto flex max-w-7xl items-center justify-between";

  return (
    <header className={headerClass}>
      <div className={containerClass}>
        <Link href="/" aria-label="Mohsin Shahzad — home" className="group flex min-w-0 shrink items-center gap-2.5 sm:gap-3">
          {isHome ? (
            <span className="relative size-10 shrink-0 overflow-hidden rounded-full border-2 border-home-accent/40 bg-home-surface/40 transition group-hover:border-home-accent/80">
              <Image
                src="/mohsin2.webp"
                alt="Muhammad Mohsin Shahzad"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </span>
          ) : (
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-blue-500/80 bg-slate-900 transition-colors group-hover:border-blue-400">
              <Image
                src="/mohsin2.webp"
                alt="Muhammad Mohsin Shahzad"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </span>
          )}
          <span className="flex flex-col text-left">
            <span
              className={
                isHome
                  ? "truncate whitespace-nowrap text-sm font-semibold leading-tight tracking-tight text-home-text transition group-hover:text-home-accent sm:text-[15px]"
                  : "whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-white transition-colors group-hover:text-blue-400 md:text-base"
              }
            >
              Mohsin Shahzad
            </span>
            <span
              className={
                isHome
                  ? "whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.16em] text-home-muted sm:text-[10px] sm:tracking-[0.2em]"
                  : "text-[10px] font-semibold uppercase tracking-wider text-slate-400"
              }
            >
              Full Stack &amp; AI
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className={isHome ? "hidden items-center gap-0.5 xl:flex" : "hidden items-center gap-4 text-xs font-semibold text-slate-300 lg:flex"}
        >
          {navLinks.map((link) => {
            const isActive = link.name === "Home" ? isHome : pathname === link.href || pathname.startsWith(`${link.href}/`);
            const linkClass = isHome
              ? `rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent ${
                  isActive ? "text-home-text" : "text-home-muted hover:text-home-text"
                }`
              : `transition-colors hover:text-white ${isActive ? "font-bold text-blue-400" : "text-slate-300"}`;

            if (link.external) {
              return (
                <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.name}
                </a>
              );
            }
            return (
              <Link key={link.name} href={link.href} aria-current={isActive ? "page" : undefined} className={linkClass}>
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className={isHome ? "flex shrink-0 items-center gap-1.5 sm:gap-3" : "flex shrink-0 items-center gap-2 sm:gap-3"}>
          <CommandPalette variant={isHome ? "home" : "default"} />
          <SiteExperienceControls variant={isHome ? "home" : "default"} />
          <Link
            href="/book-call"
            aria-label={isHome ? "Book a call" : undefined}
            className={
              isHome
                ? "inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-home-accent px-3 text-xs font-semibold text-home-text transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg sm:px-4 sm:text-sm"
                : "hidden whitespace-nowrap rounded-xl bg-blue-600 px-2 py-2 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-500 sm:inline-flex sm:px-4"
            }
          >
            {isHome ? (
              <>
                <span className="hidden sm:inline">Book a call</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </>
            ) : (
              "Book Call"
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
