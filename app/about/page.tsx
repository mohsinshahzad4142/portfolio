import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, CheckCircle2, Code2, GraduationCap, Award, Globe } from "lucide-react";
import { createSeoMetadata } from "@/lib/seoMetadata";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";

export const metadata: Metadata = createSeoMetadata({
  title: "Muhammad Mohsin Shahzad",
  description: "Muhammad Mohsin Shahzad is a full-stack developer in Pakistan who builds Next.js applications, SaaS products, and AI-powered tools for remote clients.",
  path: "/about",
});

export default function AboutPage() {

  const technologies = [
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "FastAPI",
    "Firebase",
    "PostgreSQL",
    "SQLite",
    "WordPress",
    "Elementor",
    "Vercel",
    "GitHub",
  ];

  const certificates = [
    {
      title: "Full Stack Development with MERN",
      issuer: "DigiSkills.pk",
      batch: "DSTP3.0-Batch-04",
      duration: "Aug 2026 – Oct 2026",
      issued: "18 November 2026",
      id: "4BGXU6JMK",
      file: "/DSTP_Certificate_%204BGXU6JMK%20mern.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Mobile Game and App Development",
      issuer: "DigiSkills.pk",
      batch: "DSTP3.0-Batch-04",
      duration: "Aug 2026 – Oct 2026",
      issued: "18 November 2026",
      id: "6646R28MK",
      file: "/DSTP_Certificate_%206646R28MK%20mobile%20game.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Communication and Soft Skills",
      issuer: "DigiSkills.pk",
      batch: "DSTP3.0-Batch-02",
      duration: "Dec 2025 – Mar 2026",
      issued: "14 March 2026",
      id: "AYC6HRJMK",
      file: "/DSTP_Certificate_%20AYC6HRJMK%20communication.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Digital Literacy",
      issuer: "DigiSkills.pk",
      batch: "DSTP2.0-Batch-07",
      duration: "Mar 2024 – Jul 2024",
      issued: "25 July 2024",
      id: "YFM2H94MK",
      file: "/DSTP_Certificate_%20Digital%20Literacy.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Freelancing",
      issuer: "DigiSkills.pk",
      batch: "DSTP2.0-Batch-06",
      duration: "Nov 2023 – Feb 2024",
      issued: "15 February 2024",
      id: "34VNQMJMK",
      file: "/DSTP_Certificate_%20freelancing.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Graphic Design",
      issuer: "DigiSkills.pk",
      batch: "DSTP2.0-Batch-06",
      duration: "Nov 2023 – Feb 2024",
      issued: "15 February 2024",
      id: "EQVAFHXMK",
      file: "/DSTP_Certificate_%20Graphic%20design.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "SEO (Search Engine Optimization)",
      issuer: "DigiSkills.pk",
      batch: "DSTP2.0-Batch-07",
      duration: "Mar 2024 – Jul 2024",
      issued: "25 July 2024",
      id: "NMA7X6SMK",
      file: "/DSTP_Certificate_%20SEO.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Artificial Intelligence Using Python",
      issuer: "DigiSkills.pk",
      batch: "DSTP3.0-Batch-03",
      duration: "Apr 2026 – Jul 2026",
      issued: "20 July 2026",
      id: "VCM5HYDMK",
      file: "/DSTP_Certificate_%20VCM5HYDMK%20python.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "WordPress",
      issuer: "DigiSkills.pk",
      batch: "DSTP2.0-Batch-08",
      duration: "Jul 2024 – Oct 2024",
      issued: "24 October 2024",
      id: "7DXJ7YXMK",
      file: "/DSTP_Certificate_%20WORDPRESS.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Shopify Development and Dropshipping",
      issuer: "DigiSkills.pk",
      batch: "DSTP3.0-Batch-04",
      duration: "Aug 2026 – Oct 2026",
      issued: "18 November 2026",
      id: "XNWC3BVMK",
      file: "/DSTP_Certificate_%20XNWC3BVMK%20shopify.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
    {
      title: "Mastering UI/UX Course",
      issuer: "Innovista Learn Easy",
      batch: "Professional Course",
      duration: "Course completion",
      issued: "8 December 2025",
      id: "589-12054-82320",
      file: "/UI%20UX%20course%20by%20innovista.pdf",
    },
    {
      title: "UI/UX & Webflow",
      issuer: "DigiSkills.pk",
      batch: "DSTP3.0-Batch-03",
      duration: "Apr 2026 – Jul 2026",
      issued: "20 July 2026",
      id: "29WX5XFMK",
      file: "/webflow.pdf",
      verifyUrl: "https://digiskills.pk/verify",
    },
  ];
  const projects = [
    {
      title: "Smart Clinic ERP",
      tech: "Next.js, Firebase/Supabase, PWA",
      desc: "Clinic management system with patient onboarding, token queues, consultation notes and revenue tracking. Works offline as a PWA.",
      link: "https://github.com/mohsinshahzad4142",
    },
    {
      title: "AI Resume Studio",
      tech: "Next.js, Firebase, AI",
      desc: "AI resume builder with ATS score evaluation and customizable templates.",
      link: "https://github.com/mohsinshahzad4142",
    },
    {
      title: "Freelancer AI Assistant",
      tech: "Python FastAPI",
      desc: "Backend tool that helps freelancers manage clients and track tasks automatically.",
      link: "https://github.com/mohsinshahzad4142",
    },
    {
      title: "Freelance Invoice Maker",
      tech: "Next.js",
      desc: "Invoice generator made for Upwork and PeoplePerHour freelancers.",
      link: "https://github.com/mohsinshahzad4142",
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Muhammad Mohsin Shahzad", url: "https://mohsinshahzad.vercel.app/about" },
      ]} />
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-12 font-sans">
        
        {/* Profile & Main Heading */}
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-slate-900 pb-10">
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden border-2 border-blue-500/80 shrink-0 bg-slate-900 shadow-xl shadow-blue-500/10">
            <Image
              src="/mohsin2.webp"
              alt="Muhammad Mohsin Shahzad, Full Stack & AI Developer"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-600/10 text-blue-400 border border-blue-500/20">
              Full Stack & AI Developer Based in Pakistan
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              About Muhammad Mohsin Shahzad
            </h1>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              I&apos;m Muhammad Mohsin Shahzad, a full stack developer who builds SaaS applications, web apps, dashboards and AI-powered tools. I work with clients on Upwork, PeoplePerHour and Fiverr.
            </p>
          </div>
        </div>

        {/* Bio Paragraphs */}
        <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80">
          <p>
            My main stack is Next.js, React, TypeScript and Tailwind CSS on the frontend, with Node.js and Python (FastAPI) on the backend. I deploy on Vercel and use Firebase, SQLite, PostgreSQL and Supabase for data. I also build WordPress websites with Elementor.
          </p>
          <p>
            I focus on clean code, fast performance, technical SEO and clear communication, so your project launches on time and is easy to maintain.
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-blue-400" /> Technologies & Tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 hover:border-blue-500/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Professional Certifications */}
        <section id="certifications" className="space-y-5 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Professional Certifications & Training
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Professional training credentials and course certificates. Open each certificate PDF or visit the issuer&apos;s verification portal where available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.map((certificate) => (
              <article
                key={certificate.id}
                className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white">{certificate.title}</h3>
                    <p className="text-xs text-blue-400">{certificate.issuer}</p>
                  </div>
                  <Award className="w-5 h-5 text-amber-400 shrink-0" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-400">
                  <p><span className="text-slate-500">Batch:</span> {certificate.batch}</p>
                  <p><span className="text-slate-500">Duration:</span> {certificate.duration}</p>
                  <p><span className="text-slate-500">Issued:</span> {certificate.issued}</p>
                  <p><span className="text-slate-500">Certificate ID:</span> {certificate.id}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={certificate.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    View Certificate <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {certificate.verifyUrl && (
                    <a
                      href={certificate.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                    >
                      Issuer Verification <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        {/* Projects Showcase */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-400" /> Featured Case Studies & Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-3 hover:border-blue-500/40 transition-all"
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-white text-sm">{p.title}</h3>
                    <span className="text-[10px] text-blue-400 font-mono bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 shrink-0">
                      {p.tech}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
                <div>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 underline pt-1"
                  >
                    Live Demo / Code <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-purple-400" /> Education
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Full-Stack Web Development & AI Engineering | Professional Training & Self-Directed Practice, 2024-2026
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" /> Key Achievements
            </h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                Deployed multiple full stack SaaS applications and AI-powered tools to production.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                Built client management, invoicing and clinic management systems.
              </li>
            </ul>
          </div>
        </div>

        {/* Languages */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-400 flex flex-wrap gap-4 justify-between items-center">
          <span><strong>Languages:</strong> English (Professional Working), Urdu (Native)</span>
          <Link href="/book-call" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all">
            Book a Free Call
          </Link>
        </div>

      </div>
    </>
  );
}
