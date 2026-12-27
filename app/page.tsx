import type { Metadata } from "next";
import HomePageClient from "@/app/HomePageClient";
import { homeFaqs } from "@/app/components/HomeSections";
import JsonLd from "@/app/components/JsonLd";
import { getFaqSchema } from "@/lib/siteMetadata";
import { getPublicProjects, type PublicProject } from "@/lib/publicProjects";
import { createSeoMetadata } from "@/lib/seoMetadata";

export const revalidate = 300;

export const metadata: Metadata = createSeoMetadata({
  title: "Muhammad Mohsin Shahzad | Full Stack Developer, Pakistan",
  description: "Muhammad Mohsin Shahzad is a full stack developer in Pakistan building Next.js web apps, SaaS dashboards and AI tools for clients worldwide.",
  path: "/",
  keywords: ["Muhammad Mohsin Shahzad", "full stack developer in Pakistan", "Next.js developer Pakistan", "hire React developer", "AI web app developer", "SaaS development"],
});

export default async function HomePage() {
  let firestoreProjects: PublicProject[] = [];

  try {
    firestoreProjects = await getPublicProjects();
  } catch {
    // The featured projects still render when the project database is unavailable.
  }

  return (
    <>
      <JsonLd data={getFaqSchema(homeFaqs)} />
      <HomePageClient firestoreProjects={firestoreProjects} />
    </>
  );
}
