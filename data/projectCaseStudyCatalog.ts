export interface ProjectCaseStudyCatalogEntry {
  slug: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  problem?: string;
  built?: string;
  features?: string[];
  result?: string;
}

export const projectCaseStudyCatalog: ProjectCaseStudyCatalogEntry[] = [
  {
    slug: "smart-clinic-erp",
    title: "Smart Clinic ERP",
    category: "Full-Stack SaaS / PWA",
    description: "Healthcare management PWA for patient, appointment, administrative, and operational workflows.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    liveUrl: "https://smart-clinic-erp.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/smart-clinic-erp",
    problem: "Traditional clinic software was slow, relied on local hardware, had high latency, and lacked multi-device sync for doctors and reception staff.",
    built: "Engineered a Progressive Web App (PWA) using Next.js, React, TypeScript, and Supabase (PostgreSQL) with instant offline caching and sub-second data synchronization.",
    features: [
      "Patient Registration & Electronic Health Records (EHR)",
      "Automated Appointment Scheduling & Queue Management",
      "Digital Prescription Generator with PDF Export",
      "Role-Based Access Control (Admin, Doctor, Receptionist)",
      "Responsive PWA UI optimized for Desktop and Tablets",
    ],
  },
  {
    slug: "ai-resume-studio",
    title: "AI Resume Studio",
    category: "Next.js & Firebase App",
    description: "AI-powered resume builder featuring ATS evaluation models and dynamic JSON template engines.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "OpenAI API", "Vercel"],
    liveUrl: "https://ai-resume-studio.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/portfolio",
    problem: "Job seekers struggle to tailor their resumes for Applicant Tracking Systems (ATS), leading to low interview callback rates.",
    built: "Integrated AI processing models with Next.js App Router and dynamic rendering to generate optimized, ATS-friendly resume templates in seconds.",
    features: [
      "Real-time ATS Score Evaluation & Keyword Suggestions",
      "Dynamic Drag-and-Drop Resume Section Builder",
      "Instant PDF Export with Clean Typography",
      "Firebase Auth & Cloud Storage for Saved Resumes",
      "Interactive Live Preview Side-by-Side Editor",
    ],
  },
  {
    slug: "mohsin-ai-freelancer-assistant",
    title: "Mohsin AI Freelancer Assistant",
    category: "Full-Stack SaaS",
    description: "Python FastAPI backend paired with a clean Tailwind dashboard to streamline proposals and client comms.",
    stack: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "Tailwind CSS"],
    liveUrl: "https://mohsinai-agent.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/mohsinai-agent",
    problem: "Freelancers spend hours writing customized proposals on Upwork and Fiverr, reducing time spent on billable client development work.",
    built: "Developed a Python FastAPI microservice that processes job descriptions and generates tailored technical proposals via an interactive Next.js dashboard.",
    features: [
      "Automated Upwork & Fiverr Proposal Draft Generator",
      "Job Description Analyzer & Skill Match Scoring",
      "Client Communication & Follow-up Draft Assistant",
      "Project Estimation & Hourly Rate ROI Calculator",
      "FastAPI Async Microservice Integration",
    ],
  },
  {
    slug: "pharmacy-management-system",
    title: "Pharmacy Management System",
    category: "Backend & Database",
    description: "Database-driven pharmacy application covering medicine inventory, sales, stock tracking, and auth.",
    stack: ["Node.js", "Prisma", "PostgreSQL"],
    liveUrl: "https://pharmacy-management-system.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/pharmacy-management-system",
  },
  {
    slug: "portfolio",
    title: "Developer Portfolio",
    category: "Next.js & Tailwind",
    description: "Production-ready professional portfolio and admin dashboard with SEO metadata and dynamic routes.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://mohsinshahzad.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/portfolio",
  },
  {
    slug: "mohsinai",
    title: "Mohsin AI Hub",
    category: "AI Web Application",
    description: "Advanced AI-powered web platform integrating custom prompt workflows and responsive interfaces.",
    stack: ["React", "Node.js", "AI API"],
    liveUrl: "https://mohsinai.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/mohsinai",
  },
  {
    slug: "mohsinai-agent",
    title: "Mohsin AI Agent",
    category: "Automation Agent",
    description: "Autonomous agent microservice designed for processing data tasks and automated workflows.",
    stack: ["Python", "FastAPI", "AI"],
    liveUrl: "https://mohsinai-agent.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/mohsinai-agent",
  },
  {
    slug: "ai-seo-orchestrator",
    title: "AI SEO Orchestrator",
    category: "AI & Automation",
    description: "Automated SEO auditing tool leveraging Python microservices and AI analysis pipelines.",
    stack: ["Python", "FastAPI", "Next.js"],
    liveUrl: "https://ai-seo-orchestrator.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/ai-seo-orchestrator",
  },
  {
    slug: "ai-company-os",
    title: "AI Company OS",
    category: "Enterprise SaaS",
    description: "Comprehensive enterprise operating system driven by AI assistant workflows and business modules.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    liveUrl: "https://ai-company-os.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/ai-company-os",
  },
  {
    slug: "nexacommerce",
    title: "NexaCommerce Storefront",
    category: "E-Commerce / Next.js",
    description: "High-performance headless eCommerce storefront built with advanced product catalog filtering.",
    stack: ["Next.js", "Tailwind CSS", "WooCommerce"],
    liveUrl: "https://nexacommerce.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/NexaCommerce",
  },
  {
    slug: "school-fee-management-system",
    title: "School Fee Management System",
    category: "Enterprise System",
    description: "Automated fee invoicing, student ledger tracking, and role-based administrative dashboard.",
    stack: ["React", "Node.js", "Express"],
    liveUrl: "https://school-fee-management.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/school-fee-management-system",
  },
  {
    slug: "doctor-management",
    title: "Doctor Management System",
    category: "Healthcare Portal",
    description: "Specialized portal for doctors to manage schedules, patient diagnostics, and prescriptions.",
    stack: ["Next.js", "PostgreSQL", "Tailwind"],
    liveUrl: "https://doctor-management.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/doctor-management",
  },
  {
    slug: "mohsin-aesthetic-wear",
    title: "Mohsin Aesthetic Wear",
    category: "E-Commerce / Brand Web App",
    description: "High-performance single-page e-commerce web application with interactive product catalogs.",
    stack: ["Next.js", "React", "Tailwind CSS", "WooCommerce API", "Vercel"],
    liveUrl: "https://mohsin-aesthetic-wear.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/Mohsin-Aesthetic-Wear",
    problem: "Generic e-commerce platforms suffered from heavy bloat, slow mobile loading times, and high cart abandonment rates.",
    built: "Built a custom Next.js storefront with sub-second image loading, mini-cart drawers, and responsive checkout flows.",
    features: [
      "Sub-Second Page Load Times with Next/Image Caching",
      "Interactive Product Variant & Color Selector",
      "Slide-out Mini-Cart Drawer with Dynamic Subtotaling",
      "Seamless Checkout Flow & Order Confirmation",
      "Mobile-First Responsive Layout with Core Web Vitals 95+",
    ],
  },
  {
    slug: "aesthetic-gym",
    title: "Aesthetic Gym",
    category: "Fitness Platform",
    description: "Membership management and workout booking web application for modern fitness centers.",
    stack: ["React", "Tailwind CSS", "Node.js"],
    liveUrl: "https://aesthetic-gym.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/Aesthetic-Gym.",
  },
  {
    slug: "modern-booking-restaurant",
    title: "Modern Restaurant Booking",
    category: "Hospitality Web App",
    description: "Table reservation and online menu ordering platform with real-time slot availability.",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://modern-booking-restaurant.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/Modern-booking-restaurant",
  },
  {
    slug: "graphic-design-landing-page",
    title: "Graphic Design Landing Page",
    category: "Landing Page",
    description: "Conversion-optimized landing page featuring smooth UI animations and lead capture forms.",
    stack: ["React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://graphic-design-landing.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/graphic-design-landing-page",
  },
  {
    slug: "invoice-maker",
    title: "Invoice Maker SaaS",
    category: "Productivity Tool",
    description: "Quick invoice generation tool with PDF export and custom client itemized billing lists.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "https://invoice-maker-saas.vercel.app",
    githubUrl: "https://github.com/mohsinshahzad4142/invoice-maker",
  },
];

export function getProjectCaseStudyBySlug(slug: string) {
  return projectCaseStudyCatalog.find((project) => project.slug === slug) ?? null;
}
