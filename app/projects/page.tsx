import type { Metadata } from "next";
import { getPublicProjects } from "@/lib/publicProjects";
import type { PublicProject } from "@/lib/publicProjects";
import ProjectsListingClient from "./ProjectsListingClient";

export const dynamic = "force-dynamic";

const BASE_URL = "https://mohsinshahzad.vercel.app";

export const metadata: Metadata = {
  title: "Web Development Projects & Case Studies | Mohsin Shahzad",
  description:
    "Explore full-stack projects, Next.js applications, SaaS platforms, AI automation tools, and software development case studies by Muhammad Mohsin Shahzad.",
  alternates: {
    canonical: `${BASE_URL}/projects`,
  },
  openGraph: {
    title: "Web Development Projects & Case Studies | Mohsin Shahzad",
    description:
      "Explore full-stack projects, Next.js applications, SaaS platforms, AI automation tools, and software development case studies by Muhammad Mohsin Shahzad.",
    url: `${BASE_URL}/projects`,
    siteName: "Muhammad Mohsin Shahzad Portfolio",
    type: "website",
    images: [{
      url: "https://mohsinshahzad.vercel.app/mohsin2.webp",
      width: 763,
      height: 1017,
      alt: "Muhammad Mohsin Shahzad - Full Stack & AI Developer",
    }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://mohsinshahzad.vercel.app/mohsin2.webp"],
    title: "Web Development Projects & Case Studies | Mohsin Shahzad",
    description:
      "Explore full-stack projects, Next.js applications, SaaS platforms, AI automation tools, and software development case studies by Muhammad Mohsin Shahzad.",
  },
};

export default async function ProjectsPage() {
  let firestoreProjects: PublicProject[] = [];

  try {
    firestoreProjects = await getPublicProjects();
  } catch (error) {
    console.error("Projects listing: Unable to load Firestore projects:", error);
  }

  return <ProjectsListingClient firestoreProjects={firestoreProjects} />;
}