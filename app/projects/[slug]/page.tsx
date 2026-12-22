import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, Cpu, ExternalLink, Layers, ShieldCheck } from "lucide-react";
import EngagementViewTracker from "@/app/components/EngagementViewTracker";
import { getProjectCaseStudyBySlug, projectCaseStudyCatalog } from "@/data/projectCaseStudyCatalog";
import { optimizeCloudinaryImageUrl } from "@/lib/cloudinary";
import { getPublicProjects, type PublicProject } from "@/lib/publicProjects";
import ProjectShareButton from "../ProjectShareButton";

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
    } catch (error) {
      console.warn("Project case study: Firestore lookup failed:", error);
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
    stack: tags,
    screenshots,
    liveUrl: getExternalUrl(firestoreProject?.liveUrl) || getExternalUrl(catalogProject?.liveUrl),
    codeUrl: getExternalUrl(firestoreProject?.githubUrl) || getExternalUrl(catalogProject?.githubUrl),
  };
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

  const canonical = `${BASE_URL}/projects/${encodeURIComponent(normalizedSlug)}`;
  const description = project.description || `Case study for ${project.title}.`;
  const imageUrl = optimizeCloudinaryImageUrl(project.screenshots[0] || `${BASE_URL}/mohsin2.webp`);

  return {
    title: `${project.title} | Project Case Study`,
    description: description.slice(0, 160),
    alternates: { canonical },
    openGraph: {
      title: `${project.title} | Project Case Study`,
      description: description.slice(0, 160),
      url: canonical,
      type: "article",
      siteName: "Muhammad Mohsin Shahzad Portfolio",
      images: [{ url: imageUrl, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Project Case Study`,
      description: description.slice(0, 160),
      images: [imageUrl],
    },
  };
}

function MissingDetail({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-slate-400">{children} <span className="text-amber-300">Not provided yet.</span></p>;
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const normalizedSlug = (resolvedParams.slug || "").toLowerCase().trim();
  const project = await loadProject(normalizedSlug);

  if (!project) notFound();
  const projectNeighbors = await getProjectNeighbors(normalizedSlug);

  const projectUrl = `${BASE_URL}/projects/${encodeURIComponent(normalizedSlug)}`;
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description || undefined,
    genre: project.category || undefined,
    url: projectUrl,
    mainEntityOfPage: projectUrl,
    author: { "@id": `${BASE_URL}/#person` },
  };

  const missingItems = [
    !project.problem && "Problem / challenge",
    !project.built && "What was built",
    project.stack.length === 0 && "Technology used",
    project.screenshots.length === 0 && "Screenshots",
    !project.liveUrl && "Live link",
    !project.codeUrl && "Code link",
  ].filter(Boolean) as string[];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-5xl mx-auto space-y-12">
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
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{project.title}</h1>
        {project.description ? (
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">{project.description}</p>
        ) : (
          <MissingDetail>Project summary:</MissingDetail>
        )}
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

      <section aria-label="Project case study" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
            <Layers size={16} /> Problem
          </h2>
          {project.problem ? <p className="text-sm text-slate-300 leading-relaxed">{project.problem}</p> : <MissingDetail>Problem / challenge:</MissingDetail>}
        </article>
        <article className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={16} /> What I Built
          </h2>
          {project.built ? <p className="text-sm text-slate-300 leading-relaxed">{project.built}</p> : <MissingDetail>Build details:</MissingDetail>}
        </article>
      </section>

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

      <section className="space-y-4" aria-labelledby="technology-heading">
        <h2 id="technology-heading" className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Cpu size={16} className="text-blue-400" /> Technology Used
        </h2>
        {project.stack.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200">{item}</span>
            ))}
          </div>
        ) : (
          <MissingDetail>Technology details:</MissingDetail>
        )}
      </section>

      <section className="space-y-4" aria-labelledby="screenshots-heading">
        <h2 id="screenshots-heading" className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <CheckCircle2 size={16} className="text-blue-400" /> Screenshots
        </h2>
        {project.screenshots.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.screenshots.map((screenshot, index) => (
              <a key={`${screenshot}-${index}`} href={screenshot} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400">
                <Image
                  src={optimizeCloudinaryImageUrl(screenshot)}
                  alt={`${project.title} screenshot ${index + 1}`}
                  width={1200}
                  height={800}
                  unoptimized
                  className="w-full aspect-video object-cover"
                />
              </a>
            ))}
          </div>
        ) : (
          <MissingDetail>Project screenshots:</MissingDetail>
        )}
      </section>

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

      {missingItems.length > 0 && (
        <section className="p-6 rounded-3xl bg-slate-900/80 border border-amber-900/50 space-y-3" aria-labelledby="missing-details-heading">
          <h2 id="missing-details-heading" className="text-sm font-bold text-amber-300 uppercase tracking-wider">Details still needed</h2>
          <p className="text-sm text-slate-400">These case-study details are not in the project information currently available:</p>
          <ul className="list-disc pl-5 text-sm text-slate-300 space-y-1">
            {missingItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-4">
        <h2 className="text-xl md:text-2xl font-extrabold text-white">Want a Similar Custom Application Built?</h2>
        <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          Let&apos;s discuss technical requirements and architecture for your application.
        </p>
        <Link href="/book-call" className="inline-block px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors">
          Book 30-Min Discovery Call
        </Link>
      </div>
    </main>
  );
}
