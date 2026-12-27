import type { Metadata } from "next";
import { getPublicProjects } from "@/lib/publicProjects";
import { createSeoMetadata } from "@/lib/seoMetadata";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import type { PublicProject } from "@/lib/publicProjects";
import ProjectsListingClient from "./ProjectsListingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createSeoMetadata({
  title: "Next.js Projects and Case Studies",
  description: "Browse Next.js projects and case studies, including SaaS products, clinic systems, AI tools, and eCommerce apps built by Muhammad Mohsin Shahzad.",
  path: "/projects",
});

export default async function ProjectsPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] || "" : value || "";
  const requestedSort = first(params.sort);
  const initialFilters = {
    query: first(params.q),
    category: first(params.category) || "All",
    technology: first(params.tech) || "All",
    sort: ["title-asc", "title-desc", "views", "likes"].includes(requestedSort) ? requestedSort : "title-asc",
  };
  let firestoreProjects: PublicProject[] = [];

  try {
    firestoreProjects = await getPublicProjects();
  } catch {
  }

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Next.js Projects and Case Studies", url: "https://mohsinshahzad.vercel.app/projects" },
      ]} />
      <ProjectsListingClient firestoreProjects={firestoreProjects} initialFilters={initialFilters} />
    </>
  );
}
