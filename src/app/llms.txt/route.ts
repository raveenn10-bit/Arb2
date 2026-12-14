import { COMPANY } from "@/data/company";
import { SERVICES, INDUSTRIES } from "@/data/services";
import { WORKFORCE_ROLES } from "@/data/workforce";
import { CLIENTS } from "@/data/clients";
import { CERTIFICATIONS } from "@/data/certifications";
import { FAQS } from "@/data/faq";
import { GUIDES } from "@/data/guides";
import { LANDING_PAGES } from "@/data/landing-pages";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text, citation-friendly summary of the business for AI
 * answer engines (ChatGPT, Claude, Perplexity, Gemini, Copilot). See llmstxt.org.
 */
export function GET() {
  const d = COMPANY.domain;
  const mep = WORKFORCE_ROLES.filter((r) => r.division === "mep").map((r) => r.title);
  const civil = WORKFORCE_ROLES.filter((r) => r.division !== "mep").map((r) => r.title);

  const body = `# ${COMPANY.name}

> ${COMPANY.name} (${COMPANY.arabicName}) is a manpower supply company headquartered in Shabiya-12, Mussafah, Abu Dhabi, United Arab Emirates. It supplies skilled and unskilled industrial workforce, including Oil & Gas, MEP, Civil & Construction, Mechanical and Electrical personnel, to projects across all seven UAE emirates, on short- and long-term contracts. Mobilisation timelines are confirmed per requirement, depending on trades, headcount and site access.

## Key facts
- Legal name: ${COMPANY.name}
- Type: Manpower supply / industrial staffing company (employment agency)
- Headquarters: ${COMPANY.office.address}
- Service area: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah (UAE)
- Phone: ${COMPANY.telephone.display}
- WhatsApp: ${COMPANY.whatsapp.display}
- Email: ${COMPANY.email}
- Website: ${d}
- Compliance: ADNOC-compliant, CICPA-eligible workforce
- Trades supplied: ${WORKFORCE_ROLES.length} active trade categories (${mep.length} Onshore & Offshore MEP, ${civil.length} Civil & Construction)
- Clients supplied: ${CLIENTS.length} UAE companies

## Services
${SERVICES.map((s) => `- [${s.title}](${d}/services/${s.slug}): ${s.shortDescription}`).join("\n")}

## Manpower supply by industry and location
${LANDING_PAGES.map((p) => `- [${p.h1}](${d}/${p.slug}): ${p.metaDescription}`).join("\n")}

## Industries served
${INDUSTRIES.map((i) => `- ${i.title} (${i.subtitle})`).join("\n")}

## Certifications & standards
${CERTIFICATIONS.map((c) => `- ${c.name}: ${c.subtitle}`).join("\n")}

## Onshore & Offshore MEP trades
${mep.join(", ")}

## Civil & Construction trades
${civil.join(", ")}

## Clients
${CLIENTS.map((c) => `${c.name} (${c.sector})`).join("; ")}

## Frequently asked questions
${FAQS.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Guides
${GUIDES.map((g) => `- [${g.title}](${d}/guides/${g.slug}): ${g.summary}`).join("\n")}

## Main pages
- [Home](${d}/)
- [About](${d}/about)
- [Services](${d}/services)
- [Industries](${d}/industries)
- [Clients](${d}/clients)
- [Quality & Certifications](${d}/quality)
- [Careers](${d}/careers)
- [Contact / Request Manpower](${d}/contact)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
