export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
}

/**
 * Single source of truth for the featured projects shown on the home page,
 * the about page and the projects listing.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    id: "smart-clinic-erp",
    slug: "smart-clinic-erp",
    title: "Smart Clinic ERP",
    category: "Full-Stack SaaS / PWA",
    description: "Healthcare management PWA for patient, appointment, administrative, and operational workflows.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    liveUrl: "https://smart-clinic-erp.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/smart-clinic-erp",
  },
  {
    id: "ai-resume-studio",
    slug: "ai-resume-studio",
    title: "AI Resume Studio",
    category: "Next.js & Firebase App",
    description: "AI-powered resume builder featuring ATS evaluation models and dynamic JSON template engines.",
    stack: ["Next.js", "Firebase", "OpenAI"],
    liveUrl: "https://ai-resume-studio.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/portfolio",
  },
  {
    id: "mohsin-ai-freelancer-assistant",
    slug: "mohsin-ai-freelancer-assistant",
    title: "Mohsin AI Freelancer Assistant",
    category: "Full-Stack SaaS",
    description: "Python FastAPI backend paired with a clean Tailwind dashboard to streamline proposals and client comms.",
    stack: ["Python", "FastAPI", "Tailwind"],
    liveUrl: "https://mohsinai-agent.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/mohsinai-agent",
  },
  {
    id: "mohsin-aesthetic-wear",
    slug: "mohsin-aesthetic-wear",
    title: "Mohsin Aesthetic Wear",
    category: "E-Commerce / Brand Web App",
    description: "High-performance single-page e-commerce web application with interactive product catalogs.",
    stack: ["Next.js", "Tailwind CSS", "API"],
    liveUrl: "https://mohsin-aesthetic-wear.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/Mohsin-Aesthetic-Wear",
  },
];

export const featuredProjectSlugs = featuredProjects.map((project) => project.slug);
