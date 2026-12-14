import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { LANDING_PAGES, INDUSTRY_LANDING_PAGES, LOCATION_LANDING_PAGES, getLandingPage } from "@/data/landing-pages";
import { PageHero } from "@/components/ui/PageHero";
import { ManpowerRequestForm } from "@/components/forms/ManpowerRequestForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { GsapReveal } from "@/components/animations/GsapReveal";
import { buildQuickEnquiryUrl } from "@/lib/whatsapp";
import { getFaqSchema, getLandingSchema, getWebPageSchema, jsonLd } from "@/lib/seo";
import { pageMeta } from "@/lib/page-meta";

// Only the slugs in data/landing-pages.ts exist; every other top-level path stays a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ landing: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ landing: string }> }): Promise<Metadata> {
  const { landing } = await params;
  const page = getLandingPage(landing);
  if (!page) return {};
  return pageMeta({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function LandingPageRoute({ params }: { params: Promise<{ landing: string }> }) {
  const { landing } = await params;
  const page = getLandingPage(landing);
  if (!page) notFound();

  const path = `/${page.slug}`;
  const service = SERVICES.find((s) => s.slug === page.relatedService);
  const otherIndustries = INDUSTRY_LANDING_PAGES.filter((p) => p.slug !== page.slug);
  const locations = LOCATION_LANDING_PAGES.filter((p) => p.slug !== page.slug);

  const schemas = [
    getWebPageSchema({ path, name: page.h1, description: page.metaDescription }),
    getLandingSchema({
      name: page.h1,
      description: page.metaDescription,
      path,
      serviceType: page.kind === "industry" ? page.label.replace(/ Manpower$/, " manpower supply") : "Manpower supply",
      areaServed: page.areaServed,
    }),
    getFaqSchema(page.faqs),
  ];

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        description={page.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          ...(page.kind === "industry" ? [{ label: "Industries", href: "/industries" }] : []),
          { label: page.kind === "industry" ? page.label : `Manpower Supply ${page.label}`, href: path },
        ]}
      />

      {/* Intro + photo */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-900">
              {page.kind === "industry"
                ? `${page.label.replace(/ Manpower$/, "")} manpower you can rely on`
                : `Your manpower partner in ${page.label}`}
            </h2>
            {page.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-base leading-relaxed text-slate">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildQuickEnquiryUrl(page.waTopic)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-[#1fb858]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp Enquiry
              </a>
              <a
                href="#request-form"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
              >
                Request Manpower <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.telephone.tel}
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-semibold text-navy-900 hover:border-navy-900"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY.telephone.display}
              </a>
            </div>
          </div>
          <GsapReveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
              <Image src={page.image} alt={page.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* Trades + sites */}
      <section className="py-14 sm:py-16 bg-mist border-y border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">{page.tradesHeading}</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {page.trades.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-navy-900">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">{page.sitesHeading}</h2>
            <ul className="space-y-2.5">
              {page.sites.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-navy-900">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="container-wide space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-900">
            Why contractors choose {COMPANY.shortName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.points.map((pt) => (
              <div key={pt.title} className="rounded-xl border border-line bg-white p-5">
                <h3 className="text-base font-extrabold text-navy-900">{pt.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{pt.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section id="request-form" className="scroll-mt-24 py-14 sm:py-20 bg-mist border-y border-line">
        <div className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-900">
              Request {page.kind === "industry" ? page.label.toLowerCase() : `manpower in ${page.label}`}
            </h2>
            <p className="text-base leading-relaxed text-slate">
              Share the trades, headcount, location and start date. The form opens a ready-made WhatsApp message to our
              Abu Dhabi coordination team, who will confirm availability and mobilisation.
            </p>
            <ul className="space-y-2 text-sm text-navy-900">
              <li>
                WhatsApp:{" "}
                <a href={COMPANY.whatsapp.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-brand">
                  {COMPANY.whatsapp.display}
                </a>
              </li>
              <li>
                Office:{" "}
                <a href={COMPANY.telephone.tel} className="font-bold underline underline-offset-4 hover:text-brand">
                  {COMPANY.telephone.display}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={`mailto:${COMPANY.email}`} className="font-bold underline underline-offset-4 hover:text-brand">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ManpowerRequestForm defaultIndustry={page.formIndustry} defaultLocation={page.formLocation} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="container-wide max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy-900">
            {page.kind === "industry" ? page.label : `Manpower supply in ${page.label}`} — FAQs
          </h2>
          <FaqAccordion items={page.faqs} />
        </div>
      </section>

      {/* Internal links */}
      <section className="py-14 sm:py-16 bg-mist border-t border-line">
        <div className="container-wide space-y-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">More manpower solutions in the UAE</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...otherIndustries, ...locations].map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="group rounded-xl border border-line bg-white p-5 transition-all hover:border-brand/60 hover:shadow-md"
              >
                <span className="text-xs font-bold text-brand">{p.kind === "industry" ? "Industry" : "Location"}</span>
                <h3 className="mt-1 text-base font-extrabold text-navy-900 transition-colors group-hover:text-brand">{p.h1}</h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900">
                  View page <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
            {service && (
              <Link
                href={`/services/${service.slug}`}
                className="group rounded-xl border border-line bg-white p-5 transition-all hover:border-brand/60 hover:shadow-md"
              >
                <span className="text-xs font-bold text-brand">Service</span>
                <h3 className="mt-1 text-base font-extrabold text-navy-900 transition-colors group-hover:text-brand">
                  {service.title} — scope &amp; support
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900">
                  View service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
