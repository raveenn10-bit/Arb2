"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardList,
  FileSignature,
  HardHat,
  ShieldCheck,
  Truck,
  UserCheck,
  Users,
  SlidersHorizontal,
  GraduationCap,
  Handshake,
  Clock,
  Wrench,
  Flame,
  Building2,
  Cable,
  Plus,
} from "lucide-react";
import { SERVICES, INDUSTRIES } from "@/data/services";
import { WORKFORCE_ROLES } from "@/data/workforce";
import { COMPANY } from "@/data/company";
import { selection, useWorkforceSelection } from "@/lib/workforce-selection";
import { BgVideo, KineticText, ScrambleEyebrow, ScrollTextReveal, Stagger } from "./StoryFx";

gsap.registerPlugin(ScrollTrigger);

/**
 * Story images are pre-sized copies in /images/story (≤1280px, even dimensions, WebP) served as static
 * files (unoptimized) so they never depend on on-demand image optimisation.
 */
const st = (path: string) => `/images/story/${path.split("/").pop()!.replace(/\.(webp|jpe?g|png)$/i, "")}.webp`;

/* Free-licence stock clips (Mixkit Stock Video Free License, commercial use permitted) */
export const VIDEOS = {
  plantSunset: "https://assets.mixkit.co/videos/4361/4361-720.mp4",
  plantTowers: "https://assets.mixkit.co/videos/4380/4380-720.mp4",
  welderAtHeight: "https://assets.mixkit.co/videos/4125/4125-720.mp4",
};

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ───────────────── Stats card (overlaps the hero) ───────────────── */
export function StatsCard({ stats }: { stats: { value: string; label: string; icon: "services" | "trades" | "industries" | "clients" }[] }) {
  const icons = { services: Wrench, trades: HardHat, industries: Building2, clients: Handshake };
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const nums = el.querySelectorAll<HTMLElement>("[data-num]");
    const tweens = Array.from(nums).map((n) => {
      const end = parseInt(n.dataset.num || "0", 10);
      const o = { v: 0 };
      return gsap.to(o, {
        v: end,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => (n.textContent = String(Math.round(o.v))),
      });
    });
    return () => tweens.forEach((t) => (t.scrollTrigger?.kill(), t.kill()));
  }, []);
  return (
    <div className="relative z-20 bg-navy-950 px-0 pb-4">
      <div className="container-wide">
        <div ref={ref} className="-mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_24px_60px_-28px_rgba(14,17,22,0.5)] sm:-mt-14 lg:grid-cols-4">
          {stats.map((s) => {
            const Icon = icons[s.icon];
            const n = parseInt(s.value, 10);
            const suffix = s.value.replace(String(n), "");
            return (
              <div key={s.label} className="flex items-center gap-3 bg-white px-4 py-5 sm:gap-4 sm:px-6 sm:py-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-2xl font-extrabold tabular-nums text-navy-900 sm:text-3xl">
                    <span data-num={n}>{n}</span>
                    {suffix}
                  </p>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-slate">{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ───────────────── Story intro (scroll-lit statement over video) ───────────────── */
export function StoryIntro() {
  return (
    <section id="chapter-story" aria-label="Our story" className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-36">
      <BgVideo src={VIDEOS.plantTowers} poster="/images/story/uae-industrial-hero.webp" className="opacity-20" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/80 to-navy-950" />
      <div className="container-wide relative">
        <div className="max-w-5xl">
          <ScrambleEyebrow text="Our Story" className="mb-6 text-brand-light" />
          <ScrollTextReveal
            text="Every refinery, pipeline and construction site depends on the people who keep it moving. Pak Arab Manpower exists to put skilled, safety-ready hands on those sites across all seven Emirates, exactly when projects need them."
            highlight={["refinery", "pipeline", "construction", "skilled", "safety-ready"]}
            className="text-3xl leading-[1.22] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.18]"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────────── People chapter (parallax role cards) ───────────────── */
const PEOPLE = [
  { title: "Skilled Trades Crews", tag: "Welding · Fabrication · Rigging", image: "/images/services/mechanical-welding.webp", alt: "Pak Arab welder working on industrial piping", icon: Flame },
  { title: "Supervised Site Teams", tag: "Briefed · Coordinated · Ready", image: "/images/team/pak-arab-supervisor-briefing.webp", alt: "Pak Arab supervisor briefing a site crew", icon: HardHat },
  { title: "HSE-Focused Workforce", tag: "Health, Safety & Environment", image: "/images/services/quality-hse-inspection.webp", alt: "HSE officer inspecting an industrial site", icon: ShieldCheck },
];
export function PeopleChapter() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".pc-center", { y: 60 }, { y: -30, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      gsap.fromTo(".pc-side", { y: 100 }, { y: -10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} id="chapter-people" aria-labelledby="people-h" className="relative overflow-hidden border-t border-white/10 bg-navy-900 py-24 text-white">
      <BgVideo src={VIDEOS.welderAtHeight} poster="/images/story/pak-arab-crew-lineup.webp" className="opacity-[0.18]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900/75 to-navy-900" />
      <div className="container-wide relative">
        <div className="text-center">
          <ScrambleEyebrow text="Chapter 02 · People Behind the Projects" className="text-brand-light" />
          <KineticText text="EXPERT PEOPLE." className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl" />
          <KineticText as="p" text="RELIABLE SOLUTIONS." delay={0.2} className="font-display text-4xl font-extrabold tracking-tight text-brand-light sm:text-6xl lg:text-7xl" />
          <p id="people-h" className="mx-auto mt-5 max-w-2xl text-sm text-white/70 sm:text-base">
            Skilled tradesmen, technicians and site crews mobilised with safety readiness and disciplined supervision for oil &amp; gas, MEP and civil projects.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 items-end gap-5 sm:grid-cols-3 sm:gap-6">
          {PEOPLE.map((p, i) => {
            const Icon = p.icon;
            const center = i === 1;
            return (
              <div key={p.title} className={center ? "pc-center relative z-10" : "pc-side relative"}>
                <article
                  className={`group relative overflow-hidden rounded-3xl border bg-navy-800 shadow-2xl ${
                    center ? "aspect-[4/3] border-brand-light/40 sm:aspect-[3/4]" : "aspect-[4/3] border-white/15 sm:aspect-[3/3.6]"
                  }`}
                >
                  <Image unoptimized src={st(p.image)} alt={p.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                  <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-brand">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-light">{p.tag}</p>
                    <h3 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">{p.title}</h3>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Trades marquee (two rows, opposite directions) ───────────────── */
export function TradesMarquee() {
  const titles = useMemo(() => Array.from(new Set(WORKFORCE_ROLES.map((r) => r.title.replace(/ — .*/, "")))), []);
  const half = Math.ceil(titles.length / 2);
  const rows = [titles.slice(0, half), titles.slice(half)];
  return (
    <div className="space-y-3 overflow-hidden border-y border-white/10 bg-navy-950 py-10" aria-label="Trades we supply">
      {rows.map((row, r) => (
        <div key={r} className="marquee-row flex w-max gap-3" style={{ animationDirection: r ? "reverse" : "normal" }}>
          {[...row, ...row].map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= row.length ? true : undefined}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/85"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-light" aria-hidden="true" />
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ───────────────── Services: pinned scroll-driven showcase ───────────────── */
const SERVICE_ICONS = [Users, ClipboardList, Flame, Building2, Cable, Truck];
export function ServicesPinned() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el || reduced() || window.innerWidth < 1024) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: `+=${SERVICES.length * 380}`,
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => setIdx(Math.min(SERVICES.length - 1, Math.floor(self.progress * SERVICES.length))),
    });
    return () => st.kill();
  }, []);
  const cur = SERVICES[idx];
  return (
    <section ref={root} id="chapter-services" aria-labelledby="services-h" className="relative border-t border-white/10 bg-navy-800 py-20 text-white lg:flex lg:min-h-[100svh] lg:items-center">
      <div className="container-wide w-full">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScrambleEyebrow text="Chapter 03 · Our Services" className="text-brand-light" />
            <KineticText text="Multi-Discipline Manpower Solutions" className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl" />
            <h2 id="services-h" className="sr-only">Our services</h2>
            <div className="mt-8 space-y-2" role="tablist" aria-label="Services">
              {SERVICES.map((s, i) => {
                const Icon = SERVICE_ICONS[i] ?? Users;
                const on = i === idx;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setIdx(i)}
                    className={`group flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors duration-300 ${
                      on ? "border-white/40 bg-white/10 text-white" : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${on ? "bg-brand text-white" : "bg-white/10 text-white/80"}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-bold text-brand-light">{s.number}</span>
                      <span className="text-sm font-semibold">{s.title}</span>
                    </span>
                    <ArrowRight className={`h-4 w-4 transition-all ${on ? "opacity-100" : "-translate-x-1 opacity-40"}`} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-7" role="tabpanel" aria-live="polite">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-950 shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {/* all images stay mounted (preloaded) and crossfade, so switching never shows a blank frame */}
                {SERVICES.map((s, i) => (
                  <Image
                    key={s.slug}
                    unoptimized
                    src={st(s.image)}
                    alt={i === idx ? s.imageAlt : ""}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover transition-all duration-700 ease-out ${i === idx ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-6 text-xs font-bold uppercase tracking-[0.18em] text-white/80">Service {cur.number}</span>
              </div>
              <div key={cur.slug} className="animate-[tech-in_0.6s_cubic-bezier(0.22,1,0.36,1)] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-extrabold">{cur.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{cur.shortDescription}</p>
                <Link href={`/services/${cur.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark">
                  Explore Service <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Industries: horizontal scroll storytelling ───────────────── */
export function IndustriesHorizontal() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr || reduced() || window.innerWidth < 1024) return;
    const dist = () => Math.max(0, tr.scrollWidth - window.innerWidth + 96);
    const t = gsap.to(tr, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <section ref={root} id="chapter-industries" aria-labelledby="industries-h" className="relative overflow-hidden border-t border-white/10 bg-navy-950 py-20 text-white lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="container-wide flex flex-wrap items-end justify-between gap-4">
        <div>
          <ScrambleEyebrow text="Chapter 04 · Industries We Serve" className="text-brand-light" />
          <KineticText text="Built for High-Specification Sectors" className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl" />
          <h2 id="industries-h" className="sr-only">Industries we serve</h2>
        </div>
        <Link href="/industries" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white hover:text-brand-light">
          All industries <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 overflow-x-auto px-4 [scrollbar-width:none] lg:overflow-visible lg:px-8 [&::-webkit-scrollbar]:hidden">
        <div ref={track} className="flex w-max gap-5 will-change-transform lg:gap-6">
          {INDUSTRIES.map((ind, i) => (
            <article
              key={ind.id}
              className="group relative flex h-[26rem] w-[18.5rem] shrink-0 flex-col justify-end overflow-hidden rounded-3xl border border-white/15 bg-navy-800 p-6 sm:w-[26rem] lg:h-[29rem] lg:w-[33rem]"
            >
              <Image unoptimized src={st(ind.image)} alt={ind.title} fill sizes="(max-width: 640px) 80vw, 33rem" className="object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-transparent" />
              <span className="absolute right-6 top-5 font-display text-5xl font-extrabold text-white/15">{String(i + 1).padStart(2, "0")}</span>
              <div className="relative">
                <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-brand-light">{ind.subtitle}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">{ind.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Mobilisation: 4-step sticky process ───────────────── */
const STEPS = [
  { title: "Submit Your Requirement", text: "Share trades, headcount, project location, contract duration and target mobilisation date by WhatsApp, email or the request form.", image: "/images/workforce/workforce-coordination.webp", icon: ClipboardList },
  { title: "Workforce Selection", text: "Our coordinators match screened tradesmen and technicians to your site specifications and trade requirements.", image: "/images/team/pak-arab-supervisor-briefing.webp", icon: UserCheck },
  { title: "Quotation & Agreement", text: "Receive a clear commercial proposal and written service agreement aligned with your operational scope.", image: "/images/services/manpower-briefing.webp", icon: FileSignature },
  { title: "Workforce Mobilisation", text: "Coordinated deployment with PPE readiness, safety induction, transport and ongoing workforce support.", image: "/images/team/pak-arab-crew-bus.webp", icon: Truck },
];
export function MobilisationSteps() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => setStep(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length * 0.999))),
    });
    return () => st.kill();
  }, []);
  return (
    <section ref={root} id="chapter-mobilisation" aria-labelledby="mob-h" className="relative bg-mist lg:h-[340svh]">
      <div className="container-wide py-20 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ScrambleEyebrow text="Chapter 05 · Workforce Mobilisation" className="text-brand" />
            <KineticText text="A Structured Four-Step Mobilisation Process" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl" />
            <h2 id="mob-h" className="sr-only">How mobilisation works</h2>
            <p className="mt-4 max-w-md text-sm text-slate sm:text-base">Transparent workforce coordination from initial requirement to on-site deployment.</p>

            {/* progress line (desktop) */}
            <div className="mt-8 hidden items-center lg:flex" aria-hidden="true">
              {STEPS.map((s, i) => (
                <div key={s.title} className="flex flex-1 items-center last:flex-none">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors duration-300 ${i <= step ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-slate"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < STEPS.length - 1 && <span className={`mx-1 h-0.5 flex-1 transition-colors duration-500 ${i < step ? "bg-brand" : "bg-line-strong"}`} />}
                </div>
              ))}
            </div>

            {/* active step (desktop) */}
            <div className="mt-6 hidden min-h-[9rem] lg:block" aria-live="polite">
              {(() => {
                const s = STEPS[step];
                const Icon = s.icon;
                return (
                  <div key={step} className="animate-[tech-in_0.5s_cubic-bezier(0.22,1,0.36,1)]">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Step {step + 1} of 4</p>
                    <h3 className="mt-1 flex items-center gap-3 font-display text-2xl font-extrabold text-navy-900">
                      <Icon className="h-6 w-6 text-brand" aria-hidden="true" /> {s.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate">{s.text}</p>
                  </div>
                );
              })()}
            </div>

            {/* mobile: all steps stacked */}
            <ol className="mt-8 space-y-4 lg:hidden">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.title} className="overflow-hidden rounded-2xl border border-line bg-white">
                    <div className="relative aspect-[16/9]">
                      <Image unoptimized src={st(s.image)} alt="" fill sizes="100vw" className="object-cover" />
                      <span className="absolute left-4 top-4 rounded-lg bg-navy-950/80 px-2.5 py-1 text-xs font-bold text-white">Step {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="p-5">
                      <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-navy-900">
                        <Icon className="h-5 w-5 text-brand" aria-hidden="true" /> {s.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <Link href="/contact#request-form" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-navy-900 px-6 text-sm font-bold text-white transition-colors hover:bg-brand">
              Request Manpower <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* image stage (desktop) */}
          <div className="relative hidden lg:col-span-7 lg:block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_80px_-40px_rgba(14,17,22,0.45)]">
              {STEPS.map((s, i) => (
                <Image
                  key={s.title}
                  unoptimized
                  src={st(s.image)}
                  alt={i === step ? s.title : ""}
                  fill
                  sizes="58vw"
                  className={`object-cover transition-all duration-700 ease-out ${i === step ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-6">
                <p className="font-display text-5xl font-extrabold text-white/90">{String(step + 1).padStart(2, "0")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Why Pak Arab: bento grid ───────────────── */
const WHY_ICONS: Record<string, typeof Users> = { Users, SlidersHorizontal, GraduationCap, ShieldCheck, Handshake, Clock };
export function WhyBento() {
  const items = COMPANY.whyChooseUs;
  return (
    <section id="chapter-why" aria-labelledby="why-h" className="bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="max-w-2xl">
          <ScrambleEyebrow text="Why Pak Arab" className="text-brand" />
          <KineticText text="Standards You Can Build On" className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl" />
          <h2 id="why-h" className="sr-only">Why choose Pak Arab Manpower Supply LLC</h2>
          <p className="mt-3 text-sm text-slate sm:text-base">Six commitments that shape how we select, prepare and support every person we put on your site.</p>
        </div>
        <Stagger className="mt-10 grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => {
            const Icon = WHY_ICONS[it.icon] ?? Users;
            if (i === 0)
              return (
                <article key={it.title} data-stagger className="group relative overflow-hidden rounded-3xl bg-navy-900 p-7 text-white sm:col-span-2 lg:row-span-2">
                  <Image unoptimized src="/images/story/pak-arab-crew-lineup.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-35 transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
                  <div className="relative flex h-full flex-col justify-end">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="absolute right-0 top-0 font-display text-4xl font-extrabold text-white/15">01</span>
                    <h3 className="font-display text-2xl font-extrabold">{it.title}</h3>
                    <p className="mt-2 max-w-md text-sm text-white/75">{it.description}</p>
                  </div>
                </article>
              );
            return (
              <article key={it.title} data-stagger className="group relative rounded-3xl border border-line bg-mist p-6 transition-colors duration-300 hover:border-brand/40 hover:bg-white">
                <span className="absolute right-5 top-4 font-display text-2xl font-extrabold text-navy-900/10">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand shadow-sm transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-extrabold text-navy-900">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{it.description}</p>
              </article>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────────────── Quality, HSE & safety (dark) ───────────────── */
export function SafetyChapter() {
  const img = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = img.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(el.querySelector("img"), { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <section id="chapter-quality" aria-labelledby="quality-h" className="relative overflow-hidden bg-navy-900 py-20 text-white lg:py-28">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div ref={img} className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <Image unoptimized src="/images/story/quality-hse-inspection.webp" alt="HSE officer and quality engineer inspecting site compliance" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-navy-950/80 px-4 py-3 backdrop-blur-md">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold">Safety is non-negotiable</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <ScrambleEyebrow text="Chapter 06 · Quality, HSE & Safety" className="text-brand-light" />
          <KineticText text={COMPANY.qms.title} className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl" />
          <h2 id="quality-h" className="sr-only">{COMPANY.qms.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">{COMPANY.qms.intro}</p>
          <Stagger as="ul" className="mt-6 space-y-3">
            {COMPANY.qms.pillars.map((p) => (
              <li key={p.step} data-stagger className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-white/25">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/30 text-sm font-extrabold text-white transition-colors group-hover:bg-brand">{p.step}</span>
                <div>
                  <p className="font-display text-sm font-bold">{p.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/65">{p.description}</p>
                </div>
              </li>
            ))}
          </Stagger>
          <Link href="/quality" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white hover:text-brand-light">
            View Quality &amp; Accreditations <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Closing cinematic scene (video + layered parallax) ───────────────── */
export function ClosingScene() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(el.querySelector("[data-bg]"), { scale: 1.12, yPercent: -4 }, { scale: 1, yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <section ref={root} id="chapter-partner" aria-labelledby="partner-h" className="relative flex min-h-[85svh] items-center overflow-hidden bg-navy-950 text-white">
      <div data-bg className="absolute -inset-6">
        <BgVideo src={VIDEOS.plantSunset} poster="/images/story/hero-desktop-crew-blue.webp" className="opacity-45" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/50" />
      <div className="container-wide relative py-24 text-center">
        <ScrambleEyebrow text="Chapter 07 · Your Workforce Partner" className="text-brand-light" />
        <KineticText text="YOUR WORKFORCE. YOUR PROJECTS. OUR COMMITMENT." className="mx-auto mt-4 max-w-5xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl" />
        <h2 id="partner-h" className="sr-only">Your workforce partner</h2>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="#manpower-request" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-brand px-8 text-sm font-bold text-white transition-colors hover:bg-brand-dark">
            Request Manpower <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/35 bg-white/10 px-8 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-navy-900">
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── Manpower categories (filterable, adds to the request) ───────────────── */
export function CategoriesGrid() {
  const groups = useMemo(() => ["All", ...Array.from(new Set(WORKFORCE_ROLES.map((r) => r.category)))], []);
  const [g, setG] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const picked = useWorkforceSelection();
  const full = g === "All" ? WORKFORCE_ROLES : WORKFORCE_ROLES.filter((r) => r.category === g);
  const LIMIT = 12;
  const list = showAll ? full : full.slice(0, LIMIT);
  return (
    <section id="manpower-categories" aria-labelledby="cat-h" className="bg-white py-20 lg:py-24">
      <div className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <ScrambleEyebrow text="Manpower Supply Categories" className="text-brand" />
            <h2 id="cat-h" className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              {WORKFORCE_ROLES.length} Trades Ready to Mobilise
            </h2>
            <p className="mt-3 text-sm text-slate sm:text-base">Add the trades you need. They are carried into the request form below with quantities you can adjust.</p>
          </div>
          {picked.length > 0 && (
            <a href="#manpower-request" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-bold text-white hover:bg-brand">
              {picked.length} selected · Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter trades">
          {groups.map((x) => (
            <button
              key={x}
              type="button"
              role="tab"
              aria-selected={g === x}
              onClick={() => {
                setG(x);
                setShowAll(false);
              }}
              className={`min-h-11 shrink-0 rounded-full border px-5 text-xs font-bold uppercase tracking-wider transition-colors ${
                g === x ? "border-navy-900 bg-navy-900 text-white" : "border-line-strong bg-mist text-navy-900 hover:border-brand"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
        <Stagger key={`${g}-${showAll}`} className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {list.map((r) => {
            const on = picked.some((p) => p.id === r.id);
            return (
              <article key={r.id} data-stagger className={`flex flex-col justify-between rounded-2xl border p-3.5 transition-colors sm:p-5 ${on ? "border-brand bg-industrial-light" : "border-line bg-mist hover:border-brand/40 hover:bg-white"}`}>
                <div>
                  <p className="text-[0.625rem] font-bold uppercase tracking-wider text-brand">{r.category}</p>
                  <h3 className="mt-1 font-display text-sm font-extrabold text-navy-900">{r.title}</h3>
                  <p className="mt-1 text-xs text-slate">{r.division === "mep" ? "MEP" : "Civil"} · {r.environment}</p>
                </div>
                <button
                  type="button"
                  onClick={() => (on ? selection.remove(r.id) : selection.add({ id: r.id, title: r.title, environment: r.environment }))}
                  aria-pressed={on}
                  className={`mt-4 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border text-xs font-bold transition-colors ${
                    on ? "border-brand bg-brand text-white" : "border-line-strong bg-white text-navy-900 hover:border-brand hover:text-brand"
                  }`}
                >
                  {on ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
                  {on ? "Added" : "Add to request"}
                </button>
              </article>
            );
          })}
        </Stagger>
        {full.length > LIMIT && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line-strong px-6 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900"
            >
              {showAll ? "Show fewer trades" : `Show all ${full.length} trades`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
