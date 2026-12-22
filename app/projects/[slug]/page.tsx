import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicProjectBySlug } from "@/lib/publicProjects";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary";
import type { PublicProject } from "@/lib/publicProjects";
import { ArrowLeft, CheckCircle2, Code2, Cpu, Layers, ShieldCheck } from "lucide-react";
import EngagementViewTracker from "@/app/components/EngagementViewTracker";

interface ProjectData {
  title: string;
  category: string;
  desc: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  result?: string;
}

const projectsMap: Record<string, ProjectData> = {
  "smart-clinic-erp": {
    title: "Smart Clinic ERP",
    category: "Full-Stack SaaS / PWA",
    desc: "Healthcare management PWA for patient, appointment, administrative, and operational workflows.",
    overview: "A comprehensive healthcare management solution built for clinics to streamline patient check-ins, medical history tracking, prescription generation, and operational billing.",
    problem: "Traditional clinic software was slow, relied on local hardware, had high latency, and lacked multi-device sync for doctors and reception staff.",
    solution: "Engineered a Progressive Web App (PWA) using Next.js, React, TypeScript, and Supabase (PostgreSQL) with instant offline caching and sub-second data synchronization.",
    features: [
      "Patient Registration & Electronic Health Records (EHR)",
      "Automated Appointment Scheduling & Queue Management",
      "Digital Prescription Generator with PDF Export",
      "Role-Based Access Control (Admin, Doctor, Receptionist)",
      "Responsive PWA UI optimized for Desktop and Tablets"
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"]
  },
  "ai-resume-studio": {
    title: "AI Resume Studio",
    category: "Next.js & Firebase App",
    desc: "AI-powered resume builder featuring ATS evaluation models and dynamic JSON template engines.",
    overview: "An intelligent resume builder that analyzes candidate experience against ATS algorithms and provides real-time scoring and optimization suggestions.",
    problem: "Job seekers struggle to tailor their resumes for Applicant Tracking Systems (ATS), leading to low interview callback rates.",
    solution: "Integrated AI processing models with Next.js App Router and dynamic rendering to generate optimized, ATS-friendly resume templates in seconds.",
    features: [
      "Real-time ATS Score Evaluation & Keyword Suggestions",
      "Dynamic Drag-and-Drop Resume Section Builder",
      "Instant PDF Export with Clean Typography",
      "Firebase Auth & Cloud Storage for Saved Resumes",
      "Interactive Live Preview Side-by-Side Editor"
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "OpenAI API", "Vercel"]
  },
  "mohsin-ai-freelancer-assistant": {
    title: "Mohsin AI Freelancer Assistant",
    category: "Full-Stack SaaS",
    desc: "Python FastAPI backend paired with a clean Tailwind dashboard to streamline proposals and client comms.",
    overview: "A productivity assistant designed for freelancers to generate personalized proposal drafts, calculate project estimates, and handle client inquiries.",
    problem: "Freelancers spend hours writing customized proposals on Upwork and Fiverr, reducing time spent on billable client development work.",
    solution: "Developed a Python FastAPI microservice that processes job descriptions and generates tailored technical proposals via an interactive Next.js dashboard.",
    features: [
      "Automated Upwork & Fiverr Proposal Draft Generator",
      "Job Description Analyzer & Skill Match Scoring",
      "Client Communication & Follow-up Draft Assistant",
      "Project Estimation & Hourly Rate ROI Calculator",
      "FastAPI Async Microservice Integration"
    ],
    stack: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "Tailwind CSS"]
  },
  "mohsin-aesthetic-wear": {
    title: "Mohsin Aesthetic Wear",
    category: "E-Commerce / Brand Web App",
    desc: "High-performance single-page e-commerce web application with interactive product catalogs.",
    overview: "A custom apparel and retail e-commerce storefront crafted for high page-load speeds, low layout shifts, and seamless mobile checkouts.",
    problem: "Generic e-commerce platforms suffered from heavy bloat, slow mobile loading times, and high cart abandonment rates.",
    solution: "Built a custom Next.js storefront with sub-second image loading, mini-cart drawers, and responsive checkout flows.",
    features: [
      "Sub-Second Page Load Times with Next/Image Caching",
      "Interactive Product Variant & Color Selector",
      "Slide-out Mini-Cart Drawer with Dynamic Subtotaling",
      "Seamless Checkout Flow & Order Confirmation",
      "Mobile-First Responsive Layout with Core Web Vitals 95+"
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "WooCommerce API", "Vercel"]
  }
};


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase().trim();
  const staticProject = projectsMap[normalizedSlug];

  let firestoreProject: PublicProject | null = null;

  try {
    firestoreProject = await getPublicProjectBySlug(normalizedSlug);
  } catch (error) {
    console.error("Project metadata: Firestore lookup failed:", error);
  }

  const title = firestoreProject?.title || staticProject?.title;

  if (!title) {
    return {
      title: "Project Not Found | Muhammad Mohsin Shahzad",
      robots: { index: false, follow: false },
    };
  }

  const description =
    firestoreProject?.description ||
    staticProject?.desc ||
    "Project case study by Muhammad Mohsin Shahzad.";

  const canonical =
    `https://mohsinshahzad.vercel.app/projects/${encodeURIComponent(normalizedSlug)}`;
  const imageUrl =
    optimizeCloudinaryImageUrl(firestoreProject?.image || "https://mohsinshahzad.vercel.app/mohsin2.webp");

  return {
    title: `${title} | Project Case Study`,
    description: description.slice(0, 160),
    alternates: { canonical },
    openGraph: {
      title: `${title} | Project Case Study`,
      description: description.slice(0, 160),
      url: canonical,
      type: "article",
      siteName: "Muhammad Mohsin Shahzad Portfolio",
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Project Case Study`,
      description: description.slice(0, 160),
      images: [imageUrl],
    },
  };
}
export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const normalizedKey = (resolvedParams.slug || "").toLowerCase().trim();

  const staticProject = projectsMap[normalizedKey];
  let firestoreProject: PublicProject | null = null;

  try {
    firestoreProject = await getPublicProjectBySlug(normalizedKey);
  } catch (error) {
    console.error("Project detail: Firestore lookup failed:", error);
  }

  if (!staticProject && !firestoreProject) {
    notFound();
  }

  let project: ProjectData = staticProject ?? {
    title: firestoreProject!.title,
    category: firestoreProject!.category || "Full-Stack Web Application",
    desc: firestoreProject!.description || "",
    overview: firestoreProject!.description || "",
    problem: firestoreProject!.challenge || "",
    solution: firestoreProject!.solution || "",
    features: firestoreProject!.tags,
    stack: firestoreProject!.tags,
    result: firestoreProject!.result || undefined,
  };

  if (firestoreProject) {
    project = {
      ...project,
      title: firestoreProject.title || project.title,
      category: firestoreProject.category || project.category,
      desc: firestoreProject.description || project.desc,
      overview: firestoreProject.description || project.overview,
      problem: firestoreProject.challenge || project.problem,
      solution: firestoreProject.solution || project.solution,
      features: staticProject?.features ?? firestoreProject.tags,
      stack: firestoreProject.tags.length
        ? firestoreProject.tags
        : project.stack,
      result: firestoreProject.result || project.result,
    };
  }

  const projectUrl = `https://mohsinshahzad.vercel.app/projects/${encodeURIComponent(normalizedKey)}`;
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.title,
    "description": project.desc,
    "genre": project.category,
    "url": projectUrl,
    "mainEntityOfPage": projectUrl,
    "author": { "@id": "https://mohsinshahzad.vercel.app/#person" },
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-5xl mx-auto space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c"),
        }}
      />
      <EngagementViewTracker target={normalizedKey} />
      <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
        <ArrowLeft size={14} /> Back to All Projects
      </Link>

      <div className="space-y-4">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          {project.category}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{project.title}</h1>
        <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-2xl">{project.desc}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
            <Layers size={16} /> The Problem Statement
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">{project.problem}</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={16} /> Technical Solution
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">{project.solution}</p>
        </div>
      </div>

      {project.result && (
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">
            Project Results
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">{project.result}</p>
        </div>
      )}

      <div className="bg-slate-900/80 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Code2 className="text-blue-400" size={20} /> Key Architectural Features & Deliverables
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {project.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 size={16} className="text-blue-400 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Cpu size={16} className="text-purple-400" /> Tech Stack & Tools Used
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item, idx) => (
            <span key={idx} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950/80 to-slate-900 border border-blue-900/50 text-center space-y-4">
        <h2 className="text-xl md:text-2xl font-extrabold text-white">Want a Similar Custom Application Built?</h2>
        <p className="text-xs text-slate-300 max-w-lg mx-auto">
          Let&apos;s discuss technical requirements, project timelines, and architecture for your SaaS, Web App, or Storefront.
        </p>
        <Link href="/book-call" className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/20">
          Book 30-Min Discovery Call
        </Link>
      </div>
    </main>
  );
}


