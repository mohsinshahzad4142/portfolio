"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  drift: number;
  phase: number;
};

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 640px)");
    let visible = false;
    let frame = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let pointerX = 0;
    let pointerY = 0;
    let stars: Star[] = [];

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = mobile.matches ? 38 : Math.min(112, Math.round((width * height) / 6500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.25,
        alpha: Math.random() * 0.55 + 0.2,
        drift: Math.random() * 0.12 + 0.025,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      if (!visible) return;
      context.clearRect(0, 0, width, height);
      const parallaxX = pointerX * (mobile.matches ? 0 : 9);
      const parallaxY = pointerY * (mobile.matches ? 0 : 7);
      const glow = context.createRadialGradient(
        width * 0.55 + parallaxX,
        height * 0.42 + parallaxY,
        0,
        width * 0.55 + parallaxX,
        height * 0.42 + parallaxY,
        Math.max(width, height) * 0.72,
      );
      glow.addColorStop(0, "rgba(37, 99, 235, 0.17)");
      glow.addColorStop(0.42, "rgba(29, 78, 216, 0.08)");
      glow.addColorStop(1, "rgba(2, 6, 23, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      for (const star of stars) {
        const drift = reducedMotion.matches ? 0 : time * star.drift;
        const x = (star.x + drift + parallaxX * (star.radius / 1.5)) % width;
        const y = (star.y + parallaxY * (star.radius / 1.5) + height) % height;
        const twinkle = reducedMotion.matches ? 0 : Math.sin(time * 0.018 + star.phase) * 0.12;
        context.beginPath();
        context.arc(x, y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(219, 234, 254, ${Math.max(0.12, star.alpha + twinkle)})`;
        context.fill();
      }
      if (!reducedMotion.matches) {
        time += 1;
        frame = window.requestAnimationFrame(draw);
      } else {
        frame = 0;
      }
    };

    const start = () => {
      if (visible && !frame) frame = window.requestAnimationFrame(draw);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    observer.observe(canvas);

    const container = canvas.parentElement;
    const trackPointer = (event: PointerEvent) => {
      if (!container) return;
      const bounds = container.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const handleMotionChange = () => {
      stop();
      if (visible) start();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    container?.addEventListener("pointermove", trackPointer, { passive: true });
    container?.addEventListener("pointerleave", resetPointer, { passive: true });
    reducedMotion.addEventListener("change", handleMotionChange);
    mobile.addEventListener("change", resize);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", trackPointer);
      canvas.removeEventListener("pointerleave", resetPointer);
      reducedMotion.removeEventListener("change", handleMotionChange);
      mobile.removeEventListener("change", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="galaxy-canvas" aria-hidden="true" />;
}
