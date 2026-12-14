"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface GsapRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  bidirectional?: boolean;
}

/**
 * Scroll reveal (fade + rise) driven by one shared IntersectionObserver and a CSS transition.
 * Replaces the earlier per-element GSAP ScrollTrigger version, which measured every block during
 * hydration and caused ~0.7 s of forced layout on the home page.
 *  - Nothing is measured or hidden during page load; blocks already on screen stay as rendered.
 *  - Blocks below the fold are hidden only by the observer callback (async, no layout reads).
 *  - If JavaScript fails, everything stays visible. Reduced-motion visitors get no animation.
 */
type Entry = { el: HTMLElement; bidirectional: boolean };
const registry = new Map<Element, Entry>();
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const item = registry.get(e.target);
        if (!item) continue;
        const el = item.el;
        if (e.isIntersecting) {
          if (el.dataset.reveal === "pending") el.dataset.reveal = "in";
          if (!item.bidirectional) {
            observer?.unobserve(el);
            registry.delete(el);
          }
        } else if (e.boundingClientRect.top > 0) {
          // below the viewport: arm (first time) or re-arm (scrolling back up) the reveal
          if (el.dataset.reveal !== "pending") el.dataset.reveal = "pending";
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  return observer;
}

export function GsapReveal({
  children,
  className = "",
  y = 28,
  delay = 0,
  duration = 0.65,
  bidirectional = true,
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = getObserver();
    registry.set(el, { el, bidirectional });
    io.observe(el);
    return () => {
      io.unobserve(el);
      registry.delete(el);
      delete el.dataset.reveal;
    };
  }, [bidirectional]);

  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": `${delay}s`,
    "--reveal-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <div ref={ref} className={`reveal-block ${className}`} style={style}>
      {children}
    </div>
  );
}
