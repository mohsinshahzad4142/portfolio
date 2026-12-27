// lib/siteMetadata.ts

export const siteConfig = {
  name: "Muhammad Mohsin Shahzad",
  shortName: "Mohsin Shahzad",
  jobTitle: "Full Stack & AI Developer",
  url: "https://mohsinshahzad.vercel.app",
  email: "mohsinshahzad4142@gmail.com",
  description:
    "Freelance full stack developer in Pakistan building Next.js web apps, SaaS products and AI tools for businesses worldwide.",
  logo: "/mohsin2.webp",
  sameAs: [
    "https://github.com/mohsinshahzad4142",
    "https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/",
    "https://www.upwork.com/freelancers/~0171c1dda123ee65e4",
    "https://www.fiverr.com/s/9d2vwoA",
    "https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy"
  ],
  keywords: [
    "freelance full stack developer",
    "hire Next.js developer",
    "React developer Pakistan",
    "AI web app developer",
    "SaaS application development",
    "Python FastAPI developer",
    "Next.js SEO expert",
    "MERN stack developer",
    "WordPress WooCommerce developer",
    "Mohsin Shahzad"
  ]
};

export const serviceCatalog = [
  {
    name: "Next.js Development",
    description: "Custom Next.js web applications with App Router, TypeScript, APIs and Vercel deployment.",
    path: "/services/nextjs-development"
  },
  {
    name: "Full Stack Development",
    description: "End-to-end web apps with Next.js, React, Node.js, PostgreSQL and Supabase.",
    path: "/services/nextjs-full-stack-developer"
  },
  {
    name: "SaaS Application Development",
    description: "Multi-tenant SaaS dashboards with authentication, billing and admin panels.",
    path: "/services/saas-development"
  },
  {
    name: "AI Web App Development",
    description: "OpenAI and Gemini integrations, chatbots, automation and streaming AI interfaces.",
    path: "/services/ai-web-apps"
  },
  {
    name: "E-commerce Development",
    description: "Fast online stores with product catalogs, cart, checkout and payment gateways.",
    path: "/services/ecommerce"
  },
  {
    name: "WordPress & WooCommerce",
    description: "Elementor and WooCommerce websites with speed optimization and SEO.",
    path: "/services/wordpress"
  },
  {
    name: "MERN Stack Development",
    description: "React, Node.js, Express and MongoDB applications with REST APIs.",
    path: "/services/mern"
  },
  {
    name: "REST API Development",
    description: "Secure FastAPI and Node.js APIs with JWT auth and database ORM.",
    path: "/services/api-development"
  },
  {
    name: "Next.js SEO & Core Web Vitals",
    description: "Technical SEO, schema markup and Core Web Vitals performance optimization.",
    path: "/services/nextjs-seo"
  }
];

export const pageSeoData = {
  home: {
    title: "Muhammad Mohsin Shahzad | Full Stack Developer, Pakistan",
    description: "Muhammad Mohsin Shahzad is a full stack developer in Pakistan building Next.js web apps, SaaS dashboards and AI tools for clients worldwide.",
    h1: "Full stack developer in Pakistan, building Next.js apps and AI tools.",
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
    title: "Technical SEO & Performance Review | Mohsin Shahzad",
    description: "How a technical SEO and performance review is scoped: crawlability, metadata, structured data and Core Web Vitals checks.",
    h1: "SEO & Performance Audit",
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
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.logo}`,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK"
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full Stack Developer",
      occupationLocation: { "@type": "Country", name: "Pakistan" }
    },
    sameAs: siteConfig.sameAs,
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "SaaS Development",
      "AI Web Applications",
      "Technical SEO",
      "WordPress",
      "WooCommerce"
    ]
  };
}

export function getProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#service`,
    name: `${siteConfig.shortName} — Full Stack & AI Development`,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/og-image.png`,
    email: siteConfig.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK"
    },
    areaServed: {
      "@type": "Place",
      name: "Worldwide"
    },
    founder: { "@id": `${siteConfig.url}/#person` },
    knowsAbout: ["Web Application Development", "SaaS Development", "AI Integration", "Technical SEO"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelance development services",
      itemListElement: serviceCatalog.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: `${siteConfig.url}${service.path}`,
          provider: { "@id": `${siteConfig.url}/#person` }
        }
      }))
    }
  };
}

export function getFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}
