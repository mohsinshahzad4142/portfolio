import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, Cpu, ExternalLink, Layers, ShieldCheck } from "lucide-react";
import EngagementViewTracker from "@/app/components/EngagementViewTracker";
import { getProjectCaseStudyBySlug, projectCaseStudyCatalog } from "@/data/projectCaseStudyCatalog";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary";
import { getPublicProjects, type PublicProject } from "@/lib/publicProjects";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { getRelatedServicesForProject } from "@/lib/internalLinks";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import ProjectShareButton from "../ProjectShareButton";
import CaseStudyMedia from "../CaseStudyMedia";

const BASE_URL = "https://mohsinshahzad.vercel.app";

function getExternalUrl(value?: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    if (url.hostname === "github.com" && url.pathname === "/") return null;
    return url.toString();
  } catch {
    return null;
  }
}

async function getProjectNeighbors(slug: string) {
  const projects = projectCaseStudyCatalog.map(({ slug: projectSlug, title }) => ({ slug: projectSlug, title }));
  try {
    const publicProjects = await getPublicProjects();
    for (const project of publicProjects) {
      if (!projects.some((item) => item.slug === project.slug)) {
        projects.push({ slug: project.slug, title: project.title });
      }
    }
  } catch {
    // Keep navigation available from the local case-study catalog.
  }
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}

async function loadProject(slug: string) {
  const catalogProject = getProjectCaseStudyBySlug(slug);
  let firestoreProject: PublicProject | null = null;

  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    try {
      const { getPublicProjectBySlug } = await import("@/lib/publicProjects");
      firestoreProject = await getPublicProjectBySlug(slug);
    } catch {
      }
  }

  if (!catalogProject && !firestoreProject) return null;

  const title = firestoreProject?.title || catalogProject?.title || "";
  const image = firestoreProject?.image;
  const screenshots = firestoreProject?.screenshots.length
    ? firestoreProject.screenshots
    : image
      ? [image]
      : [];
  const tags = firestoreProject?.tags.length
    ? firestoreProject.tags
    : catalogProject?.stack || [];

  return {
    slug,
    title,
    category: firestoreProject?.category || catalogProject?.category || "",
    description: firestoreProject?.description || catalogProject?.description || "",
    problem: firestoreProject?.challenge || catalogProject?.problem || "",
    built: firestoreProject?.solution || catalogProject?.built || "",
    features: catalogProject?.features || [],
    result: firestoreProject?.result || catalogProject?.result || "",
    architecture: firestoreProject?.architecture || "",
    stack: tags,
    screenshots,
    liveUrl: getExternalUrl(firestoreProject?.liveUrl) || getExternalUrl(catalogProject?.liveUrl),
    codeUrl: getExternalUrl(firestoreProject?.githubUrl) || getExternalUrl(catalogProject?.githubUrl),
  };
}

function getCaseStudyTitle(project: Awaited<ReturnType<typeof loadProject>>) {
  if (!project) return "Project Case Study";
  const technology = project.stack.find((item) => /next\.js|react|node|python|fastapi|wordpress|firebase|supabase/i.test(item)) || project.stack[0] || "Web Development";
  const suffix = ` in ${technology}`;
  return `${project.title.slice(0, Math.max(1, 59 - suffix.length)).trimEnd()}${suffix}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase().trim();
  const project = await loadProject(normalizedSlug);

  if (!project) {
    return {
      title: "Project Not Found | Muhammad Mohsin Shahzad",
      robots: { index: false, follow: false },
    };
  }

  const description = project.description || `Case study for ${project.title}.`;
  const imageUrl = optimizeCloudinaryImageUrl(project.screenshots[0] || `${BASE_URL}/mohsin2.webp`);

  return createSeoMetadata({
    title: getCaseStudyTitle(project),
    description,
    path: `/projects/${encodeURIComponent(normalizedSlug)}`,
    image: imageUrl,
    imageAlt: `${project.title} case study built with ${project.stack.join(", ") || "web technologies"}`,
    type: "article",
    keywords: project.stack.length > 0 ? project.stack : undefined,
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const normalizedSlug = (resolvedParams.slug || "").toLowerCase().trim();
  const project = await loadProject(normalizedSlug);

  if (!project) notFound();
  const projectNeighbors = await getProjectNeighbors(normalizedSlug);

  const projectUrl = `${BASE_URL}/projects/${encodeURIComponent(normalizedSlug)}`;
  const caseStudyTitle = getCaseStudyTitle(project);
  const relatedServices = getRelatedServicesForProject({
    slug: normalizedSlug,
    stack: project.stack,
    category: project.category,
  });
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: caseStudyTitle,
    description: project.description || undefined,
    genre: project.category || undefined,
    url: projectUrl,
    mainEntityOfPage: projectUrl,
    creator: { "@id": `${BASE_URL}/#person` },
    keywords: project.stack.length > 0 ? project.stack.join(", ") : undefined,
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-5xl mx-auto space-y-12">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: `${BASE_URL}/` },
        { name: "Projects", url: `${BASE_URL}/projects` },
        { name: project.title, url: projectUrl },
      ]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c"),
        }}
      />
      <EngagementViewTracker target={normalizedSlug} />
      <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
        <ArrowLeft size={14} /> Back to All Projects
      </Link>

      <header className="space-y-4">
        {project.category && (
          <span className="inline-flex text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
            {project.category}
          </span>
        )}
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{caseStudyTitle}</h1>
        <p className="text-sm font-semibold text-slate-400">{project.title}</p>
        {project.description ? <p className="max-w-2xl text-sm leading-relaxed text-slate-300">{project.description}</p> : null}
        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">
              Live project <ExternalLink size={15} />
            </a>
          ) : (
            <span className="text-sm text-slate-400">Live link not provided yet.</span>
          )}
          {project.codeUrl ? (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-500">
              Source code <Code2 size={15} />
            </a>
          ) : (
            <span className="text-sm text-slate-400">Code link not provided yet.</span>
          )}
          <ProjectShareButton title={project.title} />
        </div>
      </header>

      {(project.problem || project.built) && (
        <section aria-label="Project case study" className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.problem ? (
            <article className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-red-400"><Layers size={16} /> Problem</h2>
              <p className="text-sm leading-relaxed text-slate-300">{project.problem}</p>
            </article>
          ) : null}
          {project.built ? (
            <article className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-400"><ShieldCheck size={16} /> Solution</h2>
              <p className="text-sm leading-relaxed text-slate-300">{project.built}</p>
            </article>
          ) : null}
        </section>
      )}

      {project.features.length > 0 && (
        <section className="bg-slate-900/80 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-lg font-bold text-white flex items-center gap-2">
            <Code2 className="text-blue-400" size={20} /> Key Features & Deliverables
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                <CheckCircle2 size={16} className="text-blue-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.result && (
        <section className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">Project Result</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{project.result}</p>
        </section>
      )}

      {project.stack.length > 0 ? (
        <section className="space-y-4" aria-labelledby="technology-heading">
          <h2 id="technology-heading" className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400"><Cpu size={16} className="text-blue-400" /> Technology Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((item) => <span key={item} className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200">{item}</span>)}
          </div>
        </section>
      ) : null}

      <CaseStudyMedia title={project.title} screenshots={project.screenshots.map(optimizeCloudinaryImageUrl)} architecture={project.architecture} />

      {(projectNeighbors.previous || projectNeighbors.next) && (
        <nav aria-label="Project navigation" className="flex items-center justify-between gap-4 border-y border-slate-800 py-5">
          {projectNeighbors.previous ? (
            <Link href={`/projects/${encodeURIComponent(projectNeighbors.previous.slug)}`} className="group max-w-[48%] text-left">
              <span className="block text-xs text-slate-500">Previous project</span>
              <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition group-hover:text-white"><ArrowLeft size={14} aria-hidden="true" />{projectNeighbors.previous.title}</span>
            </Link>
          ) : <span />}
          {projectNeighbors.next ? (
            <Link href={`/projects/${encodeURIComponent(projectNeighbors.next.slug)}`} className="group max-w-[48%] text-right">
              <span className="block text-xs text-slate-500">Next project</span>
              <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition group-hover:text-white">{projectNeighbors.next.title}<ArrowRight size={14} aria-hidden="true" /></span>
            </Link>
          ) : <span />}
        </nav>
      )}

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-2xl font-extrabold text-white">Want a Similar Custom Application Built?</h2>
        <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          Let&apos;s discuss technical requirements and architecture for your application.
        </p>
        <Link href="/book-call" className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors">
          Book 30-Min Discovery Call
        </Link>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <span className="text-xs text-slate-400">Related services:</span>
          {relatedServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-blue-500/60 hover:text-white"
            >
              {service.label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
