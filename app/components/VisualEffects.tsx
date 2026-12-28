"use client";

import { useEffect } from "react";

export default function VisualEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = document.querySelectorAll<HTMLElement>("[data-visual-card]");
    const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let revealObserver: IntersectionObserver | undefined;

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

      revealTargets.forEach((target) => {
        target.classList.add("reveal-ready");
        revealObserver?.observe(target);
      });
    }

    const updateSpotlight = (event: PointerEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>("[data-visual-card]");
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
    };
    document.addEventListener("pointermove", updateSpotlight, { passive: true });

    const handleNavigation = (event: MouseEvent) => {
      if (reducedMotion.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download") || link.getAttribute("href")?.startsWith("#")) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      document.body.classList.remove("star-warp-active");
      void document.body.offsetWidth;
      document.body.classList.add("star-warp-active");
      window.setTimeout(() => document.body.classList.remove("star-warp-active"), 480);
    };
    document.addEventListener("click", handleNavigation, true);

    return () => {
      revealObserver?.disconnect();
      document.removeEventListener("pointermove", updateSpotlight);
      document.removeEventListener("click", handleNavigation, true);
    };
  }, []);

  return null;
}
