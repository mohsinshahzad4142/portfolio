export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  priceFrom: string;
  timeline: string;
  revisions: string;
  description: string;
  slug: string;
  included: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "1",
    title: "Next.js & React Web App Development",
    category: "Web Apps",
    priceFrom: "$299",
    timeline: "7-14 days",
    revisions: "2 revisions",
    description: "Fast, SEO-friendly web apps built with Next.js, React and TypeScript, from business websites to full web applications.",
    slug: "/services/nextjs-full-stack-developer",
    included: ["Responsive UI", "Next.js + TypeScript", "Backend / API", "Database integration", "Vercel deployment"]
  },
  {
    id: "2",
    title: "SaaS & Dashboard Development",
    category: "Web Apps",
    priceFrom: "$499",
    timeline: "10-20 days",
    revisions: "3 revisions",
    description: "Custom SaaS products with admin dashboards, user roles, authentication and subscription billing.",
    slug: "/services/saas-dashboard",
    included: ["Admin dashboard", "Authentication & role-based access", "Stripe integration", "Database design", "Deployment"]
  },
  {
    id: "3",
    title: "AI-Powered Web Applications",
    category: "AI",
    priceFrom: "$399",
    timeline: "7-14 days",
    revisions: "3 revisions",
    description: "Add OpenAI or Gemini to your product: chatbots, automation, content generation and smart workflows.",
    slug: "/services/ai-web-app",
    included: ["OpenAI / Gemini API", "Prompt design", "Streaming chat UI", "Usage limits & security"]
  },
  {
    id: "4",
    title: "eCommerce Store Development",
    category: "eCommerce",
    priceFrom: "$349",
    timeline: "7-12 days",
    revisions: "3 revisions",
    description: "Online stores with product management, cart, secure checkout and payment gateway integration.",
    slug: "/services/ecommerce",
    included: ["Product catalog", "Cart & checkout", "Stripe / payment gateway", "Inventory management", "Mobile-ready design"]
  },
  {
    id: "5",
    title: "WordPress Development",
    category: "WordPress",
    priceFrom: "$149",
    timeline: "3-7 days",
    revisions: "2 revisions",
    description: "Fast, SEO-friendly WordPress websites with Elementor, WooCommerce and custom theme setup.",
    slug: "/services/wordpress",
    included: ["Elementor / Gutenberg", "WooCommerce (if needed)", "Speed optimization", "Security setup"]
  },
  {
    id: "6",
    title: "MERN Stack Development",
    category: "Web Apps",
    priceFrom: "$299",
    timeline: "7-14 days",
    revisions: "2 revisions",
    description: "Full stack apps with MongoDB, Express, React and Node.js, including REST APIs and authentication.",
    slug: "/services/mern",
    included: ["React frontend", "Node.js + Express API", "MongoDB database", "JWT authentication", "Deployment"]
  },
  {
    id: "7",
    title: "Backend & API Development",
    category: "Web Apps",
    priceFrom: "$199",
    timeline: "5-10 days",
    revisions: "2 revisions",
    description: "Secure REST APIs and backend systems with Python FastAPI or Node.js.",
    slug: "/services/api-development",
    included: ["REST endpoints", "JWT authentication", "Database + ORM", "Swagger docs", "Testing"]
  },
  {
    id: "8",
    title: "Next.js SEO & Performance Optimization",
    category: "SEO",
    priceFrom: "$99",
    timeline: "2-4 days",
    revisions: "1 revision",
    description: "Improve your site's speed, Core Web Vitals and technical SEO.",
    slug: "/services/nextjs-seo",
    included: ["PageSpeed fixes", "Image optimization", "Meta tags & schema", "Before/after report"]
  }
];
