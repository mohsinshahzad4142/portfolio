import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator, Code2, Cpu, ExternalLink, Heart, QrCode, Search, ShieldCheck, UserCheck, Zap } from "lucide-react";

export interface HomeProject {
  id: string;
  title: string;
  category: string;
  desc: string;
  stack: string[];
  caseStudy: string;
  liveUrl: string;
  github: string;
  views: number | null;
  likes: number | null;
  image?: string;
}

const services = [
  {
    title: "Full Stack Development",
    description: "Custom SaaS, responsive web portals, dynamic web apps, and clean REST APIs.",
    href: "/services/nextjs-full-stack-developer",
    icon: Code2,
  },
  {
    title: "AI & Automation",
    description: "LLM integrations, AI tools, automated workflow engines, and Python microservices.",
    href: "/services/ai-web-app",
    icon: Cpu,
  },
  {
    title: "Performance & Next.js SEO",
    description: "Core Web Vitals optimization, technical SEO setup, fast page speeds, and schema markup.",
    href: "/services/nextjs-seo",
    icon: Zap,
  },
];

const stack = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "Supabase", "WordPress", "WooCommerce",
];

const credentials = [
  { title: "Full Stack Development with MERN", issuer: "DigiSkills.pk", id: "4BGXU6JMK" },
  { title: "Artificial Intelligence Using Python", issuer: "DigiSkills.pk", id: "VCM5HYDMK" },
  { title: "Mastering UI/UX Course", issuer: "Innovista Learn Easy", id: "589-12054-82320" },
  { title: "WordPress", issuer: "DigiSkills.pk", id: "7DXJ7YXMK" },
];

export const homeFaqs = [
  {
    question: "What tech stack do you use for full-stack web applications?",
    answer: "I primarily specialize in Next.js (App Router), React, TypeScript, Node.js, Express, Python (FastAPI), along with PostgreSQL, MongoDB, and Supabase for backend and database management.",
  },
  {
    question: "Do you offer custom WordPress and eCommerce development?",
    answer: "Yes, I build high-performance WordPress sites using Elementor, WooCommerce customization, custom theme development, and Headless WordPress integrations with Next.js.",
  },
  {
    question: "How do you handle project timelines and communication?",
    answer: "I provide daily or weekly asynchronous updates via Upwork/Fiverr/Slack, clear milestone planning, GitHub commits visibility, and interactive preview deployments on Vercel.",
  },
  {
    question: "Can you integrate AI features into existing web applications?",
    answer: "Absolutely. I integrate OpenAI API, Anthropic Claude, LangChain, custom vector databases, and Python FastAPI AI microservices into production web apps.",
  },
  {
    question: "What is included in your Next.js SEO and Speed Optimization service?",
    answer: "Technical SEO review and prioritized improvements for Core Web Vitals, SSR/SSG caching, JSON-LD structured data, canonical tags, XML sitemaps, and page speed bottlenecks. Results depend on the website, hosting, and third-party scripts.",
  },
];

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-9 max-w-2xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-home-accent">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-home-text sm:text-4xl">{title}</h2>
      {description ? <p className="max-w-xl text-sm leading-relaxed text-home-muted sm:text-base">{description}</p> : null}
    </div>
  );
}

export function HomeServices() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-8 md:py-24">
      <SectionHeading eyebrow="What I do" title="Services built around your product" description="From a first release to a focused improvement, I build and refine modern web products." />
      <div className="grid gap-4 md:grid-cols-3">
        {services.map(({ title, description, href, icon: Icon }) => (
          <Link key={title} href={href} data-visual-card data-reveal className="group flex min-h-64 flex-col justify-between rounded-3xl border border-home-surface bg-home-surface/45 p-6 transition hover:-translate-y-1 hover:border-home-accent/50 hover:bg-home-surface/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
            <div>
              <span className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-home-accent/20 bg-home-accent/10 text-home-accent">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold text-home-text">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-home-muted">{description}</p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-home-accent">
              Explore service <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <div id="about" data-visual-card data-reveal className="mt-16 grid gap-8 rounded-3xl border border-home-surface bg-home-surface/30 p-6 sm:p-8 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-home-accent">A little about me</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-home-text">Fast, thoughtful, full-stack work.</h3>
          <p className="mt-4 text-sm leading-relaxed text-home-muted">I am a full stack developer based in Pakistan, working with clients on Upwork, PeoplePerHour and Fiverr. I build SaaS applications, eCommerce stores, dashboards, APIs and AI-powered web apps.</p>
          <p className="mt-3 text-sm leading-relaxed text-home-muted">My main stack is Next.js, React, TypeScript, Node.js and Python (FastAPI), with PostgreSQL, MongoDB and Supabase for data. I also build WordPress websites with Elementor and WooCommerce.</p>
          <p className="mt-3 text-sm leading-relaxed text-home-muted">Every project focuses on clean code, fast performance, strong security and clear communication from start to launch.</p>
          <Link href="/about" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-home-accent hover:underline">
            More about my work <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-home-muted">Tools I work with</p>
          <ul className="flex flex-wrap gap-2" aria-label="Technical skills">
            {stack.map((item) => <li key={item} className="rounded-full border border-home-surface bg-home-bg px-3 py-2 text-xs text-home-text">{item}</li>)}
          </ul>
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-home-accent">Selected credentials</p>
            <h3 className="mt-2 text-xl font-semibold text-home-text">Training &amp; professional development</h3>
          </div>
          <Link href="/about#certifications" className="inline-flex items-center gap-2 text-sm text-home-muted transition hover:text-home-text">View credentials <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((credential) => (
            <div key={credential.title} data-visual-card data-reveal className="rounded-2xl border border-home-surface bg-home-surface/35 p-4">
              <ShieldCheck size={17} className="mb-4 text-home-accent" aria-hidden="true" />
              <h4 className="text-sm font-medium leading-snug text-home-text">{credential.title}</h4>
              <p className="mt-2 text-xs text-home-muted">{credential.issuer}</p>
              <p className="mt-2 text-xs text-home-muted">Certificate ID: {credential.id}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeProjects({ projects, onLike }: { projects: HomeProject[]; onLike: (id: string) => void }) {
  return (
    <section id="projects" className="scroll-mt-28 border-y border-home-surface/80 bg-home-surface/20 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Selected work" title="Projects made for real workflows" description="A selection of web applications and tools from my portfolio." />
          <Link href="/projects" className="mb-9 inline-flex items-center gap-2 rounded-full border border-home-surface px-4 py-2.5 text-sm font-medium text-home-text transition hover:border-home-accent/60">
            All projects <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.id} data-visual-card data-reveal className="group flex min-h-full flex-col overflow-hidden rounded-3xl border border-home-surface bg-home-bg transition hover:border-home-accent/40">
              {project.image ? (
                <div className="aspect-[16/8] overflow-hidden border-b border-home-surface bg-home-surface">
                  <Image src={project.image} alt={`${project.title} project preview`} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-home-accent">{project.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-home-text">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-home-muted">{project.desc}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                  {project.stack.map((technology) => <li key={technology} className="rounded-full border border-home-surface bg-home-surface/60 px-3 py-1.5 text-xs text-home-muted">{technology}</li>)}
                </ul>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-home-surface pt-5">
                  <div className="flex flex-wrap items-center gap-4">
                    {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-home-accent hover:underline">Live project <ExternalLink size={14} aria-hidden="true" /></a> : null}
                    <Link href={project.caseStudy} className="inline-flex items-center gap-2 text-sm text-home-muted hover:text-home-text">Case study <ArrowRight size={14} aria-hidden="true" /></Link>
                    {project.github ? <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code on GitHub`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-home-surface text-home-muted transition hover:text-home-text"><Code2 size={16} aria-hidden="true" /></a> : null}
                  </div>
                  <button type="button" onClick={() => onLike(project.id)} aria-label={`Like ${project.title}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-home-surface text-home-muted transition hover:border-home-accent/50 hover:text-home-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
                    <Heart size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeResources() {
  return (
    <section id="resources" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 sm:px-8">
      <SectionHeading eyebrow="Tools & pages" title="Free tools, business card & profile" description="Free tools and resources, plus the card and profile I share with clients." />
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/tools/audit" data-visual-card data-reveal className="group rounded-3xl border border-home-surface bg-home-surface/40 p-6 transition hover:border-home-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
          <Search size={20} className="text-home-accent" aria-hidden="true" />
          <h3 className="mt-5 text-lg font-semibold text-home-text">Technical SEO Review</h3>
          <p className="mt-2 text-sm leading-relaxed text-home-muted">See how a technical SEO and performance review is scoped, and what gets checked before changes.</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-home-accent">See what gets checked <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
        <Link href="/tools/calculator" data-visual-card data-reveal className="group rounded-3xl border border-home-surface bg-home-surface/40 p-6 transition hover:border-home-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
          <Calculator size={20} className="text-home-accent" aria-hidden="true" />
          <h3 className="mt-5 text-lg font-semibold text-home-text">ROI &amp; Growth Calculator</h3>
          <p className="mt-2 text-sm leading-relaxed text-home-muted">Estimate revenue boost and growth impact of upgrading to a high-speed web application.</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-home-accent">Open calculator <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
        <Link href="/card" data-visual-card data-reveal className="group rounded-3xl border border-home-surface bg-home-surface/40 p-6 transition hover:border-home-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
          <QrCode size={20} className="text-home-accent" aria-hidden="true" />
          <h3 className="mt-5 text-lg font-semibold text-home-text">Digital Business Card</h3>
          <p className="mt-2 text-sm leading-relaxed text-home-muted">A scannable mobile card with QR sharing, contact details and a one-tap CV download.</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-home-accent">Open business card <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
        <Link href="/mohsin" data-visual-card data-reveal className="group rounded-3xl border border-home-surface bg-home-surface/40 p-6 transition hover:border-home-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
          <UserCheck size={20} className="text-home-accent" aria-hidden="true" />
          <h3 className="mt-5 text-lg font-semibold text-home-text">Freelance Profile</h3>
          <p className="mt-2 text-sm leading-relaxed text-home-muted">A client-ready profile with experience, marketplace links and credentials in one place.</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-home-accent">View profile <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
      </div>
    </section>
  );
}

export function HomeFAQ() {
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-28 px-4 pb-20 pt-8 sm:px-8 md:pb-24">
      <SectionHeading eyebrow="A few answers" title="Frequently asked questions" description="Everything you need to know before starting a project." />
      <div className="space-y-3">
        {homeFaqs.map((faq, index) => (
          <details key={faq.question} open={index === 0} data-visual-card data-reveal className="group rounded-2xl border border-home-surface bg-home-surface/40 px-5 py-1 open:border-home-accent/35">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-sm font-medium text-home-text marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent">
              {faq.question}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-home-surface text-home-accent transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="border-t border-home-surface py-4 text-sm leading-relaxed text-home-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function HomeFooter() {
  return (
    <footer id="contact" className="border-t border-home-surface px-4 py-8 text-center sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-home-muted">
        <Link href="/about" className="transition hover:text-home-text">About</Link>
        <Link href="/blog" className="transition hover:text-home-text">Blog</Link>
        <Link href="/card" className="transition hover:text-home-text">Digital business card</Link>
        <Link href="/mohsin" className="transition hover:text-home-text">Freelance profile</Link>
        <Link href="/privacy" className="transition hover:text-home-text">Privacy</Link>
        <a href="https://www.upwork.com/freelancers/~0171c1dda123ee65e4" target="_blank" rel="noopener noreferrer" className="transition hover:text-home-text">Upwork</a>
        <a href="https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy" target="_blank" rel="noopener noreferrer" className="transition hover:text-home-text">PeoplePerHour</a>
        <a href="https://www.fiverr.com/s/9d2vwoA" target="_blank" rel="noopener noreferrer" className="transition hover:text-home-text">Fiverr</a>
        <a href="https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/" target="_blank" rel="noopener noreferrer" className="transition hover:text-home-text">LinkedIn</a>
        <a href="https://github.com/mohsinshahzad4142" target="_blank" rel="noopener noreferrer" className="transition hover:text-home-text">GitHub</a>
      </div>
      <p className="mt-5 text-xs text-home-muted">© 2026 Muhammad Mohsin Shahzad. All rights reserved.</p>
    </footer>
  );
}
