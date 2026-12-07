import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Target,
  Eye,
  MessageCircle,
  Bus,
  Check,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES, INDUSTRIES } from "@/data/services";
import { CERTIFICATIONS } from "@/data/certifications";
import { HeroSection } from "@/components/sections/HeroSection";
import { WORKFORCE_ROLES } from "@/data/workforce";
import { ChapterRail } from "@/components/story/StoryFx";
import {
  StatsCard,
  StoryIntro,
  PeopleChapter,
  TradesMarquee,
  ServicesPinned,
  IndustriesHorizontal,
  MobilisationSteps,
  WhyBento,
  SafetyChapter,
  ClosingScene,
  CategoriesGrid,
} from "@/components/story/Chapters";

const CHAPTERS = [
  { id: "chapter-story", label: "01 Story" },
  { id: "chapter-people", label: "02 People" },
  { id: "chapter-services", label: "03 Services" },
  { id: "chapter-industries", label: "04 Industries" },
  { id: "chapter-mobilisation", label: "05 Mobilisation" },
  { id: "chapter-quality", label: "06 Quality & HSE" },
  { id: "chapter-partner", label: "07 Partner" },
];
import { ClientLogoGrid } from "@/components/sections/ClientLogoGrid";
import { CLIENTS } from "@/data/clients";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { LocationSection } from "@/components/sections/LocationSection";
import { ManpowerRequestForm } from "@/components/forms/ManpowerRequestForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { GsapReveal } from "@/components/animations/GsapReveal";
import { VantaNetBackground } from "@/components/animations/VantaNetBackground";
import { buildQuickEnquiryUrl } from "@/lib/whatsapp";
import { getFaqSchema, getWebPageSchema, jsonLd } from "@/lib/seo";


export default function HomePage() {
  const travelService = SERVICES.find((s) => s.slug === "travel-transportation")!;

  const faqSchema = getFaqSchema();
  const pageSchema = getWebPageSchema({
    path: "/",
    name: `${COMPANY.siteName} | Manpower Supply Company UAE`,
    description:
      "Skilled industrial manpower supply in Abu Dhabi and across all 7 UAE emirates for Oil & Gas, MEP, Civil & Construction, Mechanical and Electrical projects.",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(pageSchema) }} />
      {/* 2. Cinematic Industrial Hero */}
      <ChapterRail chapters={CHAPTERS} />
      <HeroSection />
      <StatsCard
        stats={[
          { value: String(SERVICES.length), label: "Service Divisions", icon: "services" },
          { value: String(WORKFORCE_ROLES.length), label: "Trade Categories", icon: "trades" },
          { value: String(INDUSTRIES.length), label: "Industry Sectors", icon: "industries" },
          { value: `${CLIENTS.length}+`, label: "Clients Served", icon: "clients" },
        ]}
      />
      <StoryIntro />

      {/* 3. About Pak Arab */}
      <section id="about-company" className="py-16 sm:py-24 bg-white">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <GsapReveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-8 bg-brand" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                About Pak Arab Manpower Supply LLC
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
              {COMPANY.about.heading}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate">
              {COMPANY.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {COMPANY.about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-2.5 rounded-lg border border-line bg-mist p-3.5"
                >
                  <Check className="h-4 w-4 text-brand shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-navy-900">{pillar.title}</div>
                    <div className="text-xs text-slate mt-0.5">{pillar.description}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-brand transition-colors min-h-[2.75rem]"
              >
                <span>Explore Our Company</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </GsapReveal>

          <GsapReveal delay={0.12} className="lg:col-span-6">
            {/* Borderless image that fades softly into the white section (see .image-edge-fade) */}
            <div data-no-anim className="image-edge-fade relative aspect-[4/3] w-full">
              <Image
                src="/images/services/manpower-briefing.webp"
                alt="Pak Arab workforce coordination briefing at an Abu Dhabi industrial site"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 3b. Our Teams On Site (client-supplied branded crew photos) */}
      <TeamShowcase />

      {/* 4. Mission & Vision (Upper-section priority per client request) */}
      <section className="py-16 sm:py-20 bg-mist border-y border-line">
        <div className="container-wide space-y-10">
          <GsapReveal className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Core Values &amp; Direction
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
              Our Mission &amp; Vision
            </h2>
          </GsapReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <GsapReveal className="rounded-xl bg-white border border-line p-7 sm:p-9 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-1.5 w-full bg-brand" />
              <div className="icon-pulse relative inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand/10 text-brand mb-5">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-extrabold text-navy-900 mb-3">
                {COMPANY.mission.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate">
                {COMPANY.mission.text}
              </p>
            </GsapReveal>

            <GsapReveal
              delay={0.1}
              className="rounded-xl bg-navy-800 text-white border border-white/10 p-7 sm:p-9 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-1.5 w-full bg-white/30" />
              <div className="icon-pulse relative inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-white mb-5">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-3">
                {COMPANY.vision.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-white/80">
                {COMPANY.vision.text}
              </p>
            </GsapReveal>
          </div>
        </div>
      </section>

      <PeopleChapter />
      <TradesMarquee />
      <ServicesPinned />
      <IndustriesHorizontal />

      {/* 7. Travel & Transportation (Dedicated Client-Requested Section) */}
      <section className="py-16 sm:py-20 bg-mist border-b border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <GsapReveal className="lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src={travelService.image}
              alt={travelService.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </GsapReveal>

          <GsapReveal delay={0.1} className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-900">
              <Bus className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Workforce Logistics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
              Travel &amp; Transportation Support
            </h2>
            <p className="text-base leading-relaxed text-slate">
              {travelService.fullDescription}
            </p>
            <ul className="space-y-2.5">
              {travelService.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm font-medium text-navy-900">
                  <Check className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/services/travel-transportation"
                className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-brand transition-colors min-h-[2.75rem]"
              >
                <span>Explore Travel &amp; Transportation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildQuickEnquiryUrl("Workforce Travel & Transportation Support")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-[#1fb858] transition-colors min-h-[2.75rem]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Logistics Support</span>
              </a>
            </div>
          </GsapReveal>
        </div>
      </section>

      <MobilisationSteps />
      <WhyBento />
      <SafetyChapter />

      {/* 11. Compact Certifications & Accreditations */}
      <section className="py-12 sm:py-16 bg-mist border-y border-line">
        <div className="container-wide space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                Standards &amp; Compliance
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                Certifications &amp; Accreditations
              </h2>
            </div>
            <Link
              href="/quality"
              className="text-sm font-semibold text-navy-900 hover:text-brand"
            >
              Details &amp; Documentation →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex items-center gap-4 rounded-xl bg-white border border-line p-5"
              >
                <div className="relative h-16 w-24 shrink-0">
                  <Image
                    src={cert.image}
                    alt={cert.imageAlt}
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-navy-900">{cert.name}</h3>
                  <p className="text-xs text-slate mt-1">{cert.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Our Valued Clients */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-wide space-y-10">
          <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                Client Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
                Companies We Have Supplied Manpower To
              </h2>
              <p className="text-base text-slate">
                Supporting major UAE energy, EPC, infrastructure, and industrial
                organizations with skilled technical and civil personnel.
              </p>
            </div>
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark shrink-0"
            >
              <span>View All {CLIENTS.length} Clients</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </GsapReveal>

          <ClientLogoGrid />
        </div>
      </section>

      <ClosingScene />
      <CategoriesGrid />

      {/* 13. Manpower Request CTA (with Vanta.js NET dark industrial backdrop) */}
      <section
        id="manpower-request"
        className="relative py-16 sm:py-24 bg-navy-900 overflow-hidden"
      >
        <VantaNetBackground />
        <div className="container-wide relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 text-white space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-light">
              Direct WhatsApp Coordination
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Request Manpower for Your Project
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              Complete the project requirements form to generate a structured enquiry
              directly to our Abu Dhabi coordination team on WhatsApp (
              {COMPANY.whatsapp.display}).
            </p>
            <div className="rounded-xl border border-white/15 bg-white/5 p-5 space-y-3 text-sm text-white/85">
              <div className="font-bold text-white">Direct Contact Channels</div>
              <p>WhatsApp: {COMPANY.whatsapp.display}</p>
              <p>Telephone: {COMPANY.telephone.display}</p>
              <p>Email: {COMPANY.email}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ManpowerRequestForm />
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-wide space-y-10">
          <GsapReveal className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
              Answers for Project &amp; HR Teams
            </h2>
          </GsapReveal>
          <FaqAccordion />
        </div>
      </section>

      {/* 15. Office Location & Google Map */}
      <LocationSection />
    </>
  );
}
