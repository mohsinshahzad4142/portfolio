import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BriefcaseBusiness, Code2, Download, Heart, MapPin, Sparkles } from "lucide-react";
import GalaxyBackground from "@/app/components/GalaxyBackground";

type HomeHeroProps = {
  hasLikedPortfolio: boolean;
  onLike: () => void;
};

export default function HomeHero({ hasLikedPortfolio, onLike }: HomeHeroProps) {
  return (
    <section id="home" className="relative mx-auto grid min-h-[620px] max-w-6xl items-center gap-10 overflow-hidden rounded-[2rem] border border-home-surface bg-home-bg px-6 py-14 sm:px-10 md:min-h-[660px] md:grid-cols-[1.15fr_0.85fr] md:px-14 md:py-16 xl:gap-12">
      <GalaxyBackground />
      <div className="relative z-10 space-y-7">
        <div className="inline-flex items-center gap-2 rounded-full border border-home-accent/25 bg-home-surface px-4 py-2 text-xs font-medium text-home-muted">
          <span className="h-2 w-2 rounded-full bg-home-accent" />
          Available for projects
        </div>

        <div className="space-y-5">
          <p className="text-sm font-medium tracking-wide text-home-accent">Full Stack &amp; AI Developer</p>
          <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-home-text sm:text-5xl xl:text-6xl">
            Hi, I&apos;m Muhammad Mohsin Shahzad.
            <span className="mt-2 block text-home-muted">I build scalable web apps.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-home-muted">
            I build fast, scalable web apps with Next.js, React, Node.js and Python, from SaaS dashboards to AI-powered tools.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-home-accent px-5 text-sm font-semibold text-home-text transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg">
            View my work <ArrowRight size={16} aria-hidden="true" />
          </a>
          <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-home-surface px-5 text-sm font-semibold text-home-text transition hover:border-home-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
            Let&apos;s connect
          </Link>
          <a href="/resume.pdf" download target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-sm font-medium text-home-muted transition hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
            Download CV <Download size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-home-muted">
          <Link href="/card" className="inline-flex items-center gap-2 transition hover:text-home-text">
            <Sparkles size={15} className="text-home-accent" aria-hidden="true" /> Digital business card
          </Link>
          <Link href="/mohsin" className="inline-flex items-center gap-2 transition hover:text-home-text">
            <BriefcaseBusiness size={15} className="text-home-accent" aria-hidden="true" /> Freelance profile
          </Link>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[390px] md:ml-auto">
        <div className="pointer-events-none absolute inset-8 rounded-full bg-home-accent/20 blur-3xl" aria-hidden="true" />
        <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-home-surface bg-home-surface shadow-2xl shadow-home-accent/10">
          <Image
            src="/mohsin2.webp"
            alt="Muhammad Mohsin Shahzad"
            fill
            priority
            sizes="(max-width: 768px) 80vw, 390px"
            className="object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-home-bg/70 via-transparent to-transparent" aria-hidden="true" />
        </div>

        <div className="absolute -left-4 -top-8 flex max-w-[190px] items-center gap-3 rounded-2xl border border-home-surface bg-home-bg/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-10">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-home-accent/15 text-home-accent">
            <Code2 size={18} aria-hidden="true" />
          </span>
          <span className="text-xs leading-relaxed text-home-text">Next.js · React · TypeScript</span>
        </div>

        <div className="absolute -right-2 -top-8 flex max-w-[176px] items-center gap-3 rounded-2xl border border-home-surface bg-home-bg/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-9">
          <span className="text-xs leading-relaxed text-home-text">Python · FastAPI · AI</span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-home-accent/15 text-home-accent">
            <Sparkles size={18} aria-hidden="true" />
          </span>
        </div>

        <div className="absolute -bottom-5 left-4 flex items-center gap-2 rounded-2xl border border-home-surface bg-home-bg/95 px-4 py-3 text-xs text-home-text shadow-xl backdrop-blur sm:left-8">
          <MapPin size={15} className="text-home-accent" aria-hidden="true" /> Pakistan · Worldwide
        </div>

        <button
          type="button"
          onClick={onLike}
          aria-label={hasLikedPortfolio ? "Remove your appreciation" : "Appreciate this portfolio"}
          aria-pressed={hasLikedPortfolio}
          className="absolute -bottom-5 right-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-home-surface bg-home-bg/95 px-4 text-xs font-medium text-home-text shadow-xl backdrop-blur transition hover:border-home-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent sm:right-8"
        >
          <Heart size={15} className={hasLikedPortfolio ? "fill-home-accent text-home-accent" : "text-home-muted"} aria-hidden="true" />
          {hasLikedPortfolio ? "Thank you" : "Appreciate this work"}
        </button>

        <a href="#services" aria-label="Scroll to services" className="absolute -bottom-20 left-1/2 hidden -translate-x-1/2 text-home-muted transition hover:text-home-text md:block">
          <ArrowDown size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
