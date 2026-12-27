"use client";

import { createPortal } from "react-dom";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUp,
  BriefcaseBusiness,
  Code2,
  ContactRound,
  ExternalLink,
  Grip,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
  Monitor,
} from "lucide-react";

type ThemeChoice = "dark" | "light" | "system";

const pageGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Projects", href: "/projects" },
      { label: "Blog", href: "/blog" },
      { label: "Reviews", href: "/reviews" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
      { label: "Book a call", href: "/book-call" },
      { label: "Book", href: "/book" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "All services", href: "/services" },
      { label: "Next.js development", href: "/services/nextjs-development" },
      { label: "Full-stack development", href: "/services/nextjs-full-stack-developer" },
      { label: "SaaS development", href: "/services/saas-development" },
      { label: "SaaS dashboards", href: "/services/saas-dashboard" },
      { label: "AI web apps", href: "/services/ai-web-apps" },
      { label: "AI web app", href: "/services/ai-web-app" },
      { label: "E-commerce", href: "/services/ecommerce" },
      { label: "WordPress", href: "/services/wordpress" },
      { label: "WordPress & WooCommerce", href: "/services/wordpress-woocommerce" },
      { label: "MERN development", href: "/services/mern" },
      { label: "API development", href: "/services/api-development" },
      { label: "Next.js SEO", href: "/services/nextjs-seo" },
      { label: "Python development", href: "/services/python" },
    ],
  },
  {
    title: "Tools & more",
    links: [
      { label: "Website audit", href: "/tools/audit" },
      { label: "Project calculator", href: "/tools/calculator" },
      { label: "Calculator", href: "/calculator" },
      { label: "Changelog", href: "/changelog" },
      { label: "Digital business card", href: "/card" },
      { label: "Digital card", href: "/digital-card" },
      { label: "Freelance profile", href: "/mohsin" },
      { label: "Status", href: "/status" },
      { label: "Client portal", href: "/portal" },
      { label: "Invoices", href: "/invoices" },
      { label: "Chat", href: "/chat" },
    ],
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/mohsinshahzad4142", Icon: Code2 },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/", Icon: ContactRound },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~0171c1dda123ee65e4", Icon: BriefcaseBusiness },
  { label: "PeoplePerHour", href: "https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy", Icon: ExternalLink },
  { label: "Fiverr", href: "https://www.fiverr.com/s/9d2vwoA", Icon: ExternalLink },
  { label: "WhatsApp", href: "https://wa.me/923464301992", Icon: MessageCircle },
];

function getSavedTheme(): ThemeChoice {
  if (typeof window === "undefined") return "system";
  try {
    const savedTheme = window.localStorage.getItem("mohsin-site-theme");
    return savedTheme === "dark" || savedTheme === "light" || savedTheme === "system" ? savedTheme : "system";
  } catch {
    return "system";
  }
}

function getSavedBrightness() {
  if (typeof window === "undefined") return 100;
  try {
    const savedBrightness = Number(window.localStorage.getItem("mohsin-site-brightness"));
    return Number.isFinite(savedBrightness) && savedBrightness >= 85 && savedBrightness <= 115 ? savedBrightness : 100;
  } catch {
    return 100;
  }
}

const subscribeToMount = () => () => {};
const getClientMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

function applyAppearance(theme: ThemeChoice, brightness: number) {
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolvedTheme = theme === "system" ? (prefersDark ? "dark" : "light") : theme;
  const adjustment = Math.round(Math.abs(brightness - 100) * 0.7);

  root.dataset.siteTheme = resolvedTheme;
  root.dataset.siteThemeChoice = theme;
  root.classList.toggle("dark", resolvedTheme === "dark");
  root.style.colorScheme = resolvedTheme;
  root.style.setProperty("--site-surface-adjustment", `${adjustment}%`);
  root.style.setProperty("--site-surface-adjustment-color", brightness < 100 ? "#000000" : "#ffffff");
}

export default function SiteExperienceControls({ variant = "default" }: { variant?: "home" | "default" }) {
  const isHome = variant === "home";
  const iconButtonClass = isHome
    ? "inline-flex size-10 items-center justify-center rounded-full border border-home-surface bg-home-surface/40 text-home-muted transition hover:border-home-accent/50 hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
    : "inline-flex size-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 transition hover:border-blue-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:size-10";
  const [menuOpen, setMenuOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeChoice>(getSavedTheme);
  const [brightness, setBrightness] = useState(getSavedBrightness);
  const mounted = useSyncExternalStore(subscribeToMount, getClientMountSnapshot, getServerMountSnapshot);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const themeButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
    window.addEventListener("site:toggle-theme", toggleTheme);
    return () => window.removeEventListener("site:toggle-theme", toggleTheme);
  }, []);

  useEffect(() => {
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = () => applyAppearance("system", brightness);
    media.addEventListener("change", updateSystemTheme);
    return () => media.removeEventListener("change", updateSystemTheme);
  }, [theme, brightness]);

  useEffect(() => {
    applyAppearance(theme, brightness);
    try {
      window.localStorage.setItem("mohsin-site-theme", theme);
      window.localStorage.setItem("mohsin-site-brightness", String(brightness));
    } catch {
      return;
    }
  }, [theme, brightness]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const menuTrigger = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !menuPanelRef.current) return;
      const focusable = Array.from(menuPanelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuTrigger?.focus();
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    if (!appearanceOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAppearanceOpen(false);
        themeButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [appearanceOpen]);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? Math.min(100, Math.round((window.scrollY / scrollableHeight) * 100)) : 0);
        setShowBackToTop(window.scrollY > 520);
      });
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    document.addEventListener("load", updateScrollState, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      document.removeEventListener("load", updateScrollState, true);
    };
  }, []);

  const chooseTheme = (choice: ThemeChoice) => {
    setTheme(choice);
    applyAppearance(choice, brightness);
  };

  const changeBrightness = (value: number) => {
    setBrightness(value);
    applyAppearance(theme, value);
  };

  return (
    <>
      <button
        ref={themeButtonRef}
        type="button"
        onClick={() => setAppearanceOpen((open) => !open)}
        aria-label="Open appearance controls"
        aria-expanded={appearanceOpen}
        aria-controls="site-appearance-panel"
        className={iconButtonClass}
      >
        <Sun size={17} aria-hidden="true" />
      </button>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open site menu"
        aria-expanded={menuOpen}
        aria-haspopup="dialog"
        aria-controls="site-fullscreen-menu"
        className={`${iconButtonClass}${isHome ? " lg:hidden" : ""}`}
      >
        {isHome ? (
          <Menu size={19} aria-hidden="true" />
        ) : (
          <>
            <Grip size={19} className="hidden md:block" aria-hidden="true" />
            <Menu size={19} className="md:hidden" aria-hidden="true" />
          </>
        )}
      </button>

      {mounted && createPortal(
        <>
          <div
            className="pointer-events-none fixed left-0 top-0 z-[110] h-[3px] bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.65)] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
            role="progressbar"
            aria-label="Page scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={scrollProgress}
          />

          {menuOpen && (
            <div
              ref={menuPanelRef}
              id="site-fullscreen-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby="site-menu-title"
              className="site-experience-glass fixed inset-0 z-[120] overflow-y-auto backdrop-blur-2xl"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) closeMenu();
              }}
            >
              <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col px-5 py-6 sm:px-8 sm:py-8 lg:px-12">
                <div className="flex items-center justify-between gap-4 border-b border-current/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">Navigation</p>
                    <h2 id="site-menu-title" className="mt-1 text-2xl font-semibold tracking-tight">Explore the site</h2>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMenu}
                    data-menu-close
                    aria-label="Close site menu"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-current/15 bg-current/5 transition hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="All site pages" className="grid flex-1 grid-cols-1 gap-x-10 gap-y-8 py-8 sm:grid-cols-2 lg:grid-cols-3">
                  {pageGroups.map((group) => (
                    <section key={group.title} aria-labelledby={`menu-${group.title.replaceAll(" ", "-")}`}>
                      <h3 id={`menu-${group.title.replaceAll(" ", "-")}`} className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-current/55">
                        {group.title}
                      </h3>
                      <ul className="grid grid-cols-1 gap-1">
                        {group.links.map((link) => (
                          <li key={`${link.href}-${link.label}`}>
                            <Link
                              href={link.href}
                              onClick={closeMenu}
                              className="group flex min-h-10 items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-current/80 transition hover:bg-current/5 hover:text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                              {link.label}
                              <span className="text-current/30 transition group-hover:translate-x-1 group-hover:text-blue-500" aria-hidden="true">↗</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </nav>

                <div className="flex flex-col gap-4 border-t border-current/10 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-current/55">Find me online</h3>
                  <ul className="flex flex-wrap gap-2" aria-label="Social and professional profiles">
                    {socialLinks.map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-current/15 bg-current/5 px-3 text-xs font-medium text-current/80 transition hover:border-blue-500/50 hover:text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          <Icon size={14} aria-hidden="true" /> {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {appearanceOpen && (
            <div
              id="site-appearance-panel"
              role="dialog"
              aria-labelledby="site-appearance-title"
              className="site-experience-glass fixed right-4 top-[4.5rem] z-[121] w-[min(22rem,calc(100vw-2rem))] rounded-2xl border p-5 shadow-2xl backdrop-blur-2xl"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 id="site-appearance-title" className="text-sm font-semibold">Appearance</h2>
                <button
                  type="button"
                  onClick={() => setAppearanceOpen(false)}
                  aria-label="Close appearance controls"
                  className="inline-flex size-8 items-center justify-center rounded-full border border-current/15 text-current/70 hover:text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
              <div role="group" aria-label="Color theme" className="grid grid-cols-3 gap-2">
                {([
                  { value: "dark", label: "Dark", Icon: Moon },
                  { value: "light", label: "Light", Icon: Sun },
                  { value: "system", label: "System", Icon: Monitor },
                ] as const).map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => chooseTheme(value)}
                    aria-pressed={theme === value}
                    className={`site-theme-choice flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${theme === value ? "border-blue-500 bg-blue-500/10 text-blue-600" : "border-current/15 bg-current/5 text-current/75 hover:bg-current/10"}`}
                  >
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="site-brightness" className="text-xs font-medium">Brightness</label>
                  <output htmlFor="site-brightness" className="text-xs tabular-nums text-current/65">{brightness}%</output>
                </div>
                <input
                  id="site-brightness"
                  type="range"
                  min={85}
                  max={115}
                  step={1}
                  value={brightness}
                  onChange={(event) => changeBrightness(Number(event.target.value))}
                  aria-valuetext={`${brightness} percent brightness`}
                  className="h-2 w-full cursor-pointer accent-blue-500"
                />
                <p className="mt-2 text-xs leading-relaxed text-current/60">Adjusts surface brightness while keeping text contrast unchanged.</p>
              </div>
            </div>
          )}

          {showBackToTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="site-experience-glass fixed bottom-20 left-5 z-[105] inline-flex size-11 items-center justify-center rounded-full border shadow-lg backdrop-blur-xl transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:bottom-20 sm:left-7"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </button>
          )}
        </>,
        document.body,
      )}
    </>
  );
}
