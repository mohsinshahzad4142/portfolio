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
    name: "Full Stack Web Development",
    description: "Build a modern, responsive, and scalable web application using React, Next.js, Node.js and Databases.",
    path: "/services/nextjs-full-stack-developer"
  },
  {
    name: "SaaS & Dashboard Development",
    description: "Custom SaaS web applications, admin panels, role-based access control, and subscription billing systems.",
    path: "/services/saas-dashboard"
  },
  {
    name: "WordPress Development",
    description: "Professional, fast-loading, and SEO-friendly WordPress websites, landing pages, and custom themes.",
    path: "/services/wordpress"
  },
  {
    name: "eCommerce Store Development",
    description: "Full-featured online stores with product management, secure checkout, cart, and payment gateway integration.",
    path: "/services/ecommerce"
  },
  {
    name: "Backend & API Development",
    description: "Robust and secure RESTful APIs, microservices, and database architecture using Python FastAPI or Node.js.",
    path: "/services/api-development"
  },
  {
    name: "Website Performance & SEO",
    description: "Boost your Google PageSpeed scores, optimize Core Web Vitals, fix lag, and improve on-page technical SEO.",
    path: "/services/nextjs-seo"
  },
  {
    name: "AI-Powered Web Applications",
    description: "Integrate OpenAI, Gemini API, or custom LLMs into your web apps for smart automation and content generation.",
    path: "/services/ai-web-app"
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
    path: "/services/nextjs-full-stack-developer"
  },
  saas: {
    title: "Custom SaaS Application Development | Next.js & PostgreSQL",
    description: "Build scalable SaaS applications with secure authentication, backend APIs, database integration, and cloud deployment. Custom SaaS projects from $499.",
    h1: "Custom SaaS Application Development",
    path: "/services/saas-dashboard"
  },
  ai: {
    title: "AI Web App Development | OpenAI & Gemini Integration",
    description: "Add OpenAI or Gemini AI to your web app: chatbots, automation, content generation and streaming UI. Production-ready, from $399.",
    h1: "AI-Powered Web App Development with OpenAI & Gemini",
    path: "/services/ai-web-app"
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
    title: "Node.js REST API Development | Express & TypeScript",
    description: "Node.js REST API development with Express, TypeScript, authentication, database integration and OpenAPI documentation. From $199.",
    h1: "Node.js REST API Development Services",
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
