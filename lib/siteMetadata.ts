// lib/siteMetadata.ts

export const siteConfig = {
  name: "Muhammad Mohsin Shahzad",
  jobTitle: "Full Stack & AI Developer",
  url: "https://mohsinshahzad.vercel.app", // Apni actual domain yahan likhein
  email: "mohsinshahzad4142@gmail.com",
  sameAs: [
    "https://github.com/mohsinshahzad4142",
    "https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/",
    "https://www.upwork.com/freelancers/~0171c1dda123ee65e4", // Apni Upwork link yahan dalein
    "https://www.fiverr.com/s/9d2vwoA"
  ]
};

export const pageSeoData = {
  home: {
    title: "Full Stack & AI Developer for SaaS & MVPs | Mohsin Shahzad",
    description: "Full stack & AI developer building SaaS, eCommerce and web apps with Next.js, React, Node.js and Python. View live projects and get a quote.",
    h1: "Full Stack & AI Developer Building Scalable Web Apps",
    path: "/"
  },
  nextjs: {
    title: "Next.js Development Services | Custom Fast Web Apps",
    description: "Custom Next.js web application development with App Router, TypeScript, APIs, performance optimization and Vercel deployment.",
    h1: "Custom Next.js Web Application Development",
    path: "/services/nextjs-development"
  },
  saas: {
    title: "Custom SaaS Application Development | Next.js & PostgreSQL",
    description: "Build scalable SaaS applications with secure authentication, backend APIs, database integration, and cloud deployment. Custom SaaS projects from $499.",
    h1: "Custom SaaS Application Development",
    path: "/services/saas-development"
  },
  ai: {
    title: "AI Web App Development | OpenAI & Gemini Integration",
    description: "Add OpenAI or Gemini AI to your web app: chatbots, automation, content generation and streaming UI. Production-ready, from $399.",
    h1: "AI-Powered Web App Development with OpenAI & Gemini",
    path: "/services/ai-web-apps"
  },
  ecommerce: {
    title: "eCommerce Website Development | Next.js & Stripe",
    description: "Custom online stores with product management, cart, secure checkout and payment gateways. Fast, SEO-friendly and mobile-ready. From $349.",
    h1: "eCommerce Website Development That Converts",
    path: "/services/ecommerce"
  },
  wordpress: {
    title: "WordPress Developer for Hire | Elementor & WooCommerce",
    description: "Fast, SEO-friendly WordPress websites with Elementor and WooCommerce. Custom themes, speed optimization and migration. From $149.",
    h1: "WordPress Developer for Fast, SEO-Friendly Websites",
    path: "/services/wordpress"
  },
  mern: {
    title: "MERN Stack Developer for Hire | React & Node.js",
    description: "Hire a MERN stack developer for web apps with React, Node.js, Express and MongoDB. REST APIs, authentication and cloud deployment.",
    h1: "MERN Stack Developer for Full Stack Web Apps",
    path: "/services/mern"
  },
  api: {
    title: "Python FastAPI Developer | REST API Development",
    description: "Secure REST APIs with Python FastAPI or Node.js. JWT authentication, database ORM and Swagger docs. Delivered in 5-10 days, from $199.",
    h1: "Backend & REST API Development with FastAPI and Node.js",
    path: "/services/api-development"
  },
  nextjsSeo: {
    title: "Next.js SEO & Core Web Vitals Optimization",
    description: "Improve your Next.js site's speed, Core Web Vitals and technical SEO. Meta tags, schema, sitemap and image optimization. From $99.",
    h1: "Next.js SEO & Performance Optimization",
    path: "/services/nextjs-seo"
  },
  audit: {
    title: "Free SEO Audit Tool | Check Your Website Instantly",
    description: "Run a free AI-powered SEO audit. Check technical SEO, speed, meta tags and AI readiness in seconds. No signup needed.",
    h1: "Free AI SEO Audit Tool",
    path: "/tools/audit"
  },
  roiCalculator: {
    title: "Website ROI Calculator | Estimate Your Growth",
    description: "Estimate the revenue impact of a new website or AI automation with this free ROI and growth calculator.",
    h1: "Website & AI ROI Calculator",
    path: "/tools/calculator"
  }
};

// Google Person Schema (JSON-LD)
export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": siteConfig.name,
    "jobTitle": siteConfig.jobTitle,
    "url": siteConfig.url,
    "@id": `${siteConfig.url}/#person`,
    "email": siteConfig.email,
    "image": `${siteConfig.url}/mohsin2.webp`,
    "sameAs": [...siteConfig.sameAs, "https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy"],
    "knowsAbout": [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "SaaS Development",
      "AI Web Applications"
    ]
  };
}


