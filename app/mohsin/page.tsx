"use client";

import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Download, ExternalLink, Mail, Share2, Briefcase, Cpu } from "lucide-react";

const PEOPLE_PER_HOUR_PROFILE_URL =
  "https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy";

export default function PublicProfilePage() {
  const shareablePlatforms = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/", category: "Professional Network" },
    { name: "GitHub", url: "https://github.com/mohsinshahzad4142", category: "Code Repository" },
    { name: "Upwork", url: "https://www.upwork.com/freelancers/~0171c1dda123ee65e4", category: "Freelance Platform" },
    { name: "PeoplePerHour", url: PEOPLE_PER_HOUR_PROFILE_URL, category: "Freelance Platform" },
    { name: "Fiverr", url: "https://www.fiverr.com/s/9d2vwoA", category: "Freelance Marketplace" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 selection:bg-blue-600 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-6">
          <Link href="/" className="text-xs font-semibold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">Back to Home</Link>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link href="/card" className="inline-flex items-center justify-center text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 whitespace-nowrap">
              Digital Card
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 whitespace-nowrap"
            >
              <Download size={14} /> Download CV
            </a>
          </div>
        </div>

        {/* Profile Header */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <Image src="/mohsin2.webp" alt="Muhammad Mohsin Shahzad" width={112} height={112} sizes="112px" className="w-28 h-28 rounded-2xl object-cover border-2 border-slate-700 shadow-xl" />
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/60 text-blue-400 text-xs font-semibold">
                <ShieldCheck size={14} /> Professional Developer Profile
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white">
                Muhammad Mohsin Shahzad
              </h1>
              <p className="text-sm font-medium bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Full-Stack Developer | SaaS & AI Web Applications
              </p>
              <p className="text-xs text-slate-400">
                Pakistan | Remote Worldwide (UTC+5)
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="border-t border-slate-800/80 pt-4 text-slate-300 text-sm leading-relaxed space-y-2">
            <p>
              Hi, I&apos;m Muhammad Mohsin Shahzad, a full-stack developer building scalable web applications, SaaS products and AI-powered solutions. I work with Next.js, React, TypeScript, Node.js and Python FastAPI to deliver responsive user experiences, reliable APIs and maintainable software for businesses worldwide.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="mailto:mohsinshahzad4142@gmail.com" className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2">
              <Mail size={14} /> Hire Me / Contact
            </a>
            <Link href="/about" className="px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-500 text-white font-bold text-xs transition-all">
              View Full Credentials
            </Link>
          </div>
        </div>

        {/* Shareable Networks & Profiles */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Share2 className="text-blue-500" size={20} /> Professional Profiles & Networks
          </h2>
          <p className="text-xs text-slate-400">
            Connect through my professional profiles and developer portfolio:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {shareablePlatforms.map((platform, idx) => (
              <a
                key={idx}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 transition-all flex flex-col justify-between space-y-1 group"
              >
                <span className="text-[10px] text-slate-400">{platform.category}</span>
                <span className="text-xs font-bold text-white group-hover:text-blue-400 flex items-center justify-between">
                  {platform.name} <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Core Skills & Tech */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="text-blue-500" size={20} /> Core Skills & Technologies
          </h2>
          <div className="flex flex-wrap gap-2">
            {["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "MongoDB", "PostgreSQL", "Firebase", "Supabase", "AI Integration", "WordPress", "Git", "GitHub"].map((tech, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Previous Freelance Experience */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Briefcase className="text-blue-500" size={20} /> Previous Freelance Experience
            </h2>
            <a
              href={PEOPLE_PER_HOUR_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-500/60 hover:text-white"
            >
              View my PeoplePerHour profile <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            PeoplePerHour graphic design work
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Earlier marketplace work included graphic design projects. These figures represent previous freelance work and are not presented as full-stack development earnings.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-xl font-extrabold text-white">$270+</p>
              <p className="text-[11px] text-slate-400">PeoplePerHour earnings (graphic design work)</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-xl font-extrabold text-white">2</p>
              <p className="text-[11px] text-slate-400">Completed PeoplePerHour projects (graphic design work)</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-xl font-extrabold text-white">5.0/5</p>
              <p className="text-[11px] text-slate-400">PeoplePerHour client feedback rating (graphic design work)</p>
            </div>
          </div>
        </section>
        {/* Footer CTA */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
          <h2 className="text-xl font-bold text-white">Ready to Collaborate?</h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Reach out directly for freelance contracts, SaaS development, or full-stack engineering work.
          </p>
          <a
            href="mailto:mohsinshahzad4142@gmail.com"
            className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/30"
          >
            mohsinshahzad4142@gmail.com
          </a>
        </div>

      </div>
    </main>
  );
}
