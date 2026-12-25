import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Download, Sparkles, Bot } from "lucide-react";
import GalaxyBackground from "@/app/components/GalaxyBackground";

export default function HomeHero() {
  return (
    <section id="home" className="relative mx-auto flex min-h-[480px] max-w-6xl items-center overflow-hidden rounded-[2rem] border border-home-surface bg-home-bg px-6 py-16 sm:px-10 sm:py-20 md:min-h-[520px] md:px-14 lg:px-20 lg:py-24">
      <GalaxyBackground />
      <div className="relative z-10 w-full space-y-8 text-center">
        <div className="space-y-6">
          <p className="text-sm font-medium tracking-wide text-home-accent">Full Stack &amp; AI Developer</p>
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-home-text sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
            Freelance Full Stack Developer in Pakistan
            <span className="mt-3 block text-home-muted">I&apos;m Muhammad Mohsin Shahzad, building scalable web apps.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-home-muted sm:text-lg">
            I build fast, scalable web apps with Next.js, React, Node.js and Python, from SaaS dashboards to AI-powered tools.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-home-accent px-5 text-sm font-semibold text-home-text transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg">
            Explore case studies <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button type="button" onClick={() => window.dispatchEvent(new Event("open-portfolio-assistant"))} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-home-accent/50 px-5 text-sm font-semibold text-home-text transition hover:bg-home-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
            Test my AI <Bot size={16} aria-hidden="true" />
          </button>
          <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-home-surface px-5 text-sm font-semibold text-home-text transition hover:border-home-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
            Let&apos;s connect
          </Link>
          <a href="/resume.pdf" download target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-sm font-medium text-home-muted transition hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
            Download CV <Download size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-home-surface/70 pt-6 text-sm text-home-muted">
          <Link href="/card" className="inline-flex items-center gap-2 transition hover:text-home-text">
            <Sparkles size={15} className="text-home-accent" aria-hidden="true" /> Digital business card
          </Link>
          <Link href="/mohsin" className="inline-flex items-center gap-2 transition hover:text-home-text">
            <BriefcaseBusiness size={15} className="text-home-accent" aria-hidden="true" /> Freelance profile
          </Link>
        </div>
      </div>
    </section>
  );
}
