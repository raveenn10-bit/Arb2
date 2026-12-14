"use client";

import { useEffect, useRef } from "react";

export function VantaNetBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallOrLowPower = window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
    if (prefersReduced || isSmallOrLowPower) return;

    let vantaEffect: { destroy: () => void } | null = null;
    let cancelled = false;
    let loading = false;

    // three.js + Vanta (~150 kB) load only when this section nears the viewport, and the WebGL loop
    // is destroyed again when it scrolls away, so it never costs anything during page load.
    async function start() {
      if (vantaEffect || loading) return;
      loading = true;
      try {
        const THREE = await import("three");
        const VANTA = await import("vanta/dist/vanta.net.min");
        if (cancelled || !el || !visible) return;
        const Net = VANTA.default || VANTA;
        vantaEffect = Net({
          el,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0xd40820,
          backgroundColor: 0x0B1F33,
          points: 9.0,
          maxDistance: 21.0,
          spacing: 17.0,
          showDots: true,
        });
      } catch {
        // Static dark industrial fallback remains visible if WebGL is unavailable
      } finally {
        loading = false;
      }
    }

    function stop() {
      vantaEffect?.destroy();
      vantaEffect = null;
    }

    let visible = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-navy-900 opacity-70"
    />
  );
}
