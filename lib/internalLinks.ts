import { projectCaseStudyCatalog } from "@/data/projectCaseStudyCatalog";

export interface InternalLink {
  href: string;
  label: string;
  description?: string;
}

const SERVICES = {
  nextjsFullStack: {
    href: "/services/nextjs-full-stack-developer",
    label: "Next.js development services",
    description: "Full stack Next.js apps with auth, database and API integrations.",
  },
  saasDashboard: {
    href: "/services/saas-dashboard",
    label: "SaaS admin panel development",
    description: "Role-based dashboards, analytics, data tables and billing views.",
  },
  aiWebApp: {
    href: "/services/ai-web-app",
    label: "RAG chatbot & FastAPI AI apps",
    description: "Retrieval-augmented chatbots, embeddings and Python AI services.",
  },
  nextjsSeo: {
    href: "/services/nextjs-seo",
    label: "Next.js SEO & performance optimization",
    description: "Metadata, structured data, sitemap and Core Web Vitals work.",
  },
  nextjsDevelopment: {
    href: "/services/nextjs-development",
    label: "Next.js development",
    description: "App Router websites and web applications.",
  },
  saasDevelopment: {
    href: "/services/saas-development",
    label: "SaaS development",
    description: "Subscription products with accounts, billing and workspaces.",
  },
  aiWebApps: {
    href: "/services/ai-web-apps",
    label: "AI web app development",
    description: "OpenAI and Gemini integrations, chatbots and automation.",
  },
  ecommerce: {
    href: "/services/ecommerce",
    label: "eCommerce development",
    description: "Storefronts, checkout and payment integrations.",
  },
  wordpress: {
    href: "/services/wordpress",
    label: "WordPress & WooCommerce",
    description: "Custom WordPress websites and online stores.",
  },
  api: {
    href: "/services/api-development",
    label: "Node.js REST API development",
    description: "Secure REST endpoints and backend integrations.",
  },
  python: {
    href: "/services/python",
    label: "Python FastAPI development",
    description: "Async Python APIs and microservices.",
  },
  mern: {
    href: "/services/mern",
    label: "MERN stack development",
    description: "MongoDB, Express, React and Node.js applications.",
  },
} satisfies Record<string, InternalLink>;

type ServiceKey = keyof typeof SERVICES;

const projectServiceMap: Record<string, ServiceKey[]> = {
  "smart-clinic-erp": ["nextjsFullStack", "saasDashboard"],
  "ai-resume-studio": ["aiWebApp", "nextjsFullStack"],
  "mohsin-ai-freelancer-assistant": ["aiWebApp", "python"],
  "mohsin-aesthetic-wear": ["ecommerce", "nextjsSeo"],
  "pharmacy-management-system": ["api", "nextjsFullStack"],
  portfolio: ["nextjsSeo", "nextjsDevelopment"],
  mohsinai: ["aiWebApps", "nextjsFullStack"],
  "ai-seo-orchestrator": ["aiWebApp", "nextjsSeo"],
  "ai-company-os": ["saasDashboard", "nextjsFullStack"],
  nexacommerce: ["ecommerce", "nextjsSeo"],
  "school-fee-management-system": ["saasDashboard", "mern"],
  "doctor-management": ["nextjsFullStack", "saasDashboard"],
  "aesthetic-gym": ["mern", "nextjsDevelopment"],
  "modern-booking-restaurant": ["nextjsFullStack", "saasDashboard"],
  "graphic-design-landing-page": ["nextjsDevelopment", "nextjsSeo"],
  "invoice-maker": ["saasDashboard", "nextjsFullStack"],
};

export function getRelatedServicesForProject(project: {
  slug: string;
  stack?: string[];
  category?: string;
}): InternalLink[] {
  const mapped = projectServiceMap[project.slug];
  if (mapped?.length) return mapped.map((key) => SERVICES[key]);

  const text = `${project.category ?? ""} ${(project.stack ?? []).join(" ")}`.toLowerCase();
  const derived: ServiceKey[] = [];

  if (/python|fastapi|ai|llm|openai/.test(text)) derived.push("aiWebApp");
  if (/saas|dashboard|admin/.test(text)) derived.push("saasDashboard");
  if (/ecommerce|shopify|woocommerce|store/.test(text)) derived.push("ecommerce");
  if (/wordpress/.test(text)) derived.push("wordpress");
  if (/\bnext(\.js)?\b|react|typescript/.test(text)) derived.push("nextjsFullStack");
  if (/api|node|express/.test(text)) derived.push("api");

  const unique = Array.from(new Set(derived)).slice(0, 3);
  return (unique.length ? unique : (["nextjsFullStack"] as ServiceKey[])).map((key) => SERVICES[key]);
}

export function getRelatedServicesForPost(post: {
  title?: string;
  tags?: string[] | string;
  content?: string;
}): InternalLink[] {
  const tags = Array.isArray(post.tags)
    ? post.tags
    : typeof post.tags === "string"
      ? post.tags.split(",")
      : [];
  const text = `${post.title ?? ""} ${tags.join(" ")}`.toLowerCase();
  const keys: ServiceKey[] = [];

  if (/\b(rag|llm|chatbot|embedding|vector|fastapi|python|ai)\b/.test(text)) keys.push("aiWebApp");
  if (/\b(saas|rbac|role-based|admin panel|multi-tenant)\b/.test(text)) keys.push("saasDashboard");
  if (/\b(seo|metadata|sitemap|json-ld|structured data|core web vitals)\b/.test(text)) keys.push("nextjsSeo");
  if (/\b(next\.?js|react|full stack|full-stack)\b/.test(text)) keys.push("nextjsFullStack");
  if (/\b(ecommerce|woocommerce|shopify)\b/.test(text)) keys.push("ecommerce");

  const unique = Array.from(new Set(keys)).slice(0, 3);
  return (unique.length ? unique : (["nextjsFullStack", "nextjsSeo"] as ServiceKey[])).map((key) => SERVICES[key]);
}

export function getProjectsBySlugs(slugs: string[]): InternalLink[] {
  return slugs.flatMap((slug) => {
    const project = projectCaseStudyCatalog.find((item) => item.slug === slug);
    if (!project) return [];
    return [{
      href: `/projects/${project.slug}`,
      label: project.title,
      description: project.description,
    }];
  });
}
