import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = pageMeta({
  title: "Oil & Gas, MEP & Construction Manpower",
  description:
    "Skilled manpower for Oil & Gas, Civil & Construction, Mechanical, Electrical, Industrial & MEP, onshore and offshore operations across the UAE. Request a crew today.",
  path: "/industries",
  keywords: ["oil and gas manpower UAE", "MEP manpower supply", "construction labour supply UAE", "offshore manpower UAE"],
});

// industry card → its dedicated SEO landing page
const LANDING_BY_INDUSTRY: Record<string, string> = {
  "oil-gas": "/oil-and-gas-manpower-supply-uae",
  "civil-construction": "/construction-manpower-supply-uae",
  "mechanical-engineering": "/mechanical-manpower-supply-uae",
  "electrical-engineering": "/electrical-manpower-supply-uae",
  "offshore-operations": "/offshore-manpower-supply-uae",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industry Coverage"
        title="Industries We Serve Across the UAE"
        description="Providing skilled technical and civil manpower across onshore and offshore industrial sectors in Abu Dhabi and the wider Emirates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
        ]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-wide grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="rounded-xl border border-line bg-white overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand">
                    {industry.subtitle}
                  </span>
                  <h2 className="text-xl font-extrabold text-navy-900 mt-1">
                    {industry.title}
                  </h2>
                  <p className="text-sm text-slate leading-relaxed mt-2">
                    {industry.description}
                  </p>
                </div>
                <div className="pt-4">
                  <Link
                    href={LANDING_BY_INDUSTRY[industry.id] ?? "/contact"}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-brand"
                  >
                    <span>{LANDING_BY_INDUSTRY[industry.id] ? `${industry.title} Manpower` : "Request Manpower"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
