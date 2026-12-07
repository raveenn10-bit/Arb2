"use client";

/**
 * Small, dependency-light motion primitives for the homepage story (GSAP based).
 * All respect prefers-reduced-motion. Nothing glossy — motion only, no shine.
 */
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fade/slide up when scrolled into view */
export function Reveal({ children, className = "", delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(
      el,
      { opacity: 0, y },
      { opacity: 1, y: 0, duration: 0.9, delay, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [delay, y]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Children with [data-stagger] fade up one after another */
export function Stagger({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const items = el.querySelectorAll("[data-stagger]");
    const t = gsap.fromTo(
      items,
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [children]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Headline that rises word by word (masked) */
export function KineticText({ text, as: Tag = "h2", className = "", delay = 0 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const words = el.querySelectorAll("[data-word]");
    const t = gsap.fromTo(
      words,
      { yPercent: 110 },
      { yPercent: 0, duration: 0.9, delay, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [delay, text]);
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i, all) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span data-word className="inline-block">
              {w}
            </span>
          </span>
          {i < all.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Small uppercase label that "decodes" when it enters */
export function ScrambleEyebrow({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: () => gsap.to(el, { duration: 1.1, scrambleText: { text, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", speed: 0.5 } }),
    });
    return () => st.kill();
  }, [text]);
  return (
    <p ref={ref} className={`text-xs font-bold uppercase tracking-[0.2em] ${className}`}>
      {text}
    </p>
  );
}

/** Statement whose words light up as you scroll through it */
export function ScrollTextReveal({ text, highlight = [], className = "" }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-w]");
    if (reduced()) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    const t = gsap.fromTo(
      words,
      { opacity: 0.16 },
      { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [text]);
  const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9-]/g, "");
  return (
    <p ref={ref} className={`font-display font-extrabold tracking-tight ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w className={`inline ${highlight.includes(clean(w)) ? "text-brand-light" : "text-white"}`}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * Muted looping background video: loads only near the viewport, pauses off-screen,
 * and shows the poster image instead for reduced motion or data-saver users.
 */
export function BgVideo({ src, poster, className = "" }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduced() || conn?.saveData) return;
    setEnabled(true);
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !enabled) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [enabled, src]);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" aria-hidden="true" loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover ${className}`} />
      {enabled && (
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
        />
      )}
    </>
  );
}

/** Fixed vertical chapter progress (desktop) */
export function ChapterRail({ chapters }: { chapters: { id: string; label: string }[] }) {
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const triggers = chapters.map((c, i) =>
      ScrollTrigger.create({
        trigger: `#${c.id}`,
        start: "top 55%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(i),
      })
    );
    const hide = ScrollTrigger.create({
      trigger: `#${chapters[0].id}`,
      start: "top 55%",
      onLeaveBack: () => setActive(-1),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      hide.kill();
    };
  }, [chapters]);
  return (
    <nav
      aria-label="Page chapters"
      className={`fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 transition-opacity duration-300 xl:flex ${active < 0 ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      {chapters.map((c, i) => (
        <a key={c.id} href={`#${c.id}`} className="group flex items-center justify-end gap-2" aria-current={active === i ? "true" : undefined}>
          <span
            className={`rounded-md bg-navy-950/85 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wider text-white transition-opacity ${
              active === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            {c.label}
          </span>
          <span className={`block rounded-full transition-all duration-300 ${active === i ? "h-3 w-3 bg-brand ring-4 ring-brand/25" : "h-2 w-2 bg-steel group-hover:bg-navy-700"}`} />
        </a>
      ))}
    </nav>
  );
}
