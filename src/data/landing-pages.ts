import type { FaqItem } from "@/data/faq";

/**
 * SEO landing pages (industry + location). Each page targets one search intent so it does not
 * compete with the /services pages. Facts only from the client's existing site content:
 * Abu Dhabi head office (Shabiya-12, Mussafah), all 7 emirates covered, 24–72 h mobilisation,
 * ADNOC-compliant / CICPA-eligible oil & gas workforce, trades from data/workforce.ts.
 * No branch offices are claimed outside Abu Dhabi.
 */
export interface LandingPage {
  slug: string;
  kind: "industry" | "location";
  /** short name used in nav, cards and breadcrumbs */
  label: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  lead: string;
  intro: string[];
  image: string;
  imageAlt: string;
  tradesHeading: string;
  trades: string[];
  sitesHeading: string;
  sites: string[];
  points: { title: string; text: string }[];
  faqs: FaqItem[];
  /** related /services/[slug] page for internal linking */
  relatedService: string;
  /** pre-selected values in the manpower request form */
  formIndustry: string;
  formLocation: string;
  waTopic: string;
  /** schema.org areaServed names (location pages) */
  areaServed: string[];
}

const UAE = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];

const MOBILISE = {
  title: "Fast mobilisation",
  text: "Vetted crews typically mobilised within 24–72 hours, depending on trades, headcount and site access requirements.",
};
const FLEX = {
  title: "Short & long-term contracts",
  text: "Crews for shutdowns, turnarounds and short campaigns, or long-term contracts that scale with your project schedule.",
};
const SUPPORT = {
  title: "Payroll, transport & compliance handled",
  text: "Inductions, payroll, benefits, compliance coordination and shift-aligned staff transport for every worker we deploy.",
};
const QUALITY = {
  title: "Quality-controlled supply",
  text: "Trade screening and documentation checks by our independent QA/QC department before any worker reaches your site.",
};

export const LANDING_PAGES: LandingPage[] = [
  // ───────────────────────────── INDUSTRY PAGES ─────────────────────────────
  {
    slug: "oil-and-gas-manpower-supply-uae",
    kind: "industry",
    label: "Oil & Gas Manpower",
    eyebrow: "Oil & Gas Manpower Supply · UAE",
    h1: "Oil & Gas Manpower Supply in the UAE",
    metaTitle: "Oil & Gas Manpower Supply UAE | ADNOC & CICPA Workforce",
    metaDescription:
      "Hire ADNOC-compliant, CICPA-eligible oil & gas manpower in Abu Dhabi and the UAE: welders, pipe fitters, riggers, scaffolders and shutdown crews in 24–72 hours.",
    keywords: [
      "oil and gas manpower supply UAE",
      "oil and gas manpower Abu Dhabi",
      "ADNOC approved manpower supply",
      "CICPA manpower Abu Dhabi",
      "shutdown manpower UAE",
      "turnaround manpower Abu Dhabi",
      "refinery manpower supply UAE",
    ],
    lead: "ADNOC-compliant, CICPA-eligible technical crews for refineries, gas plants, pipelines and shutdowns across Abu Dhabi and the UAE.",
    intro: [
      "Pak Arab Manpower Supply LLC supplies skilled technical and non-technical manpower to oil and gas contractors in the UAE. From our head office in Mussafah, Abu Dhabi, we deploy welders, fitters, fabricators, riggers, scaffolders, electricians and instrument technicians to onshore plants and offshore facilities.",
      "Our oil and gas workforce is ADNOC-compliant and CICPA-eligible, so crews can be deployed to energy-sector and restricted industrial sites. Every worker is trade-screened by our QA/QC department and inducted to your site's HSE requirements before mobilisation.",
    ],
    image: "/images/services/oil-and-gas.webp",
    imageAlt: "Oil and gas manpower supplied by Pak Arab Manpower Supply at a UAE energy facility",
    tradesHeading: "Oil & gas trades we supply",
    trades: [
      "Multi Welders — GTAW / SMAW",
      "SMAW Welders",
      "Piping & Structural Fabricators",
      "Piping & Structural Fitters",
      "Grinder Men",
      "Riggers & Iron Workers",
      "Scaffolders & Erectors",
      "Industrial Electricians",
      "Instrument Technicians",
      "Painters (brush & spray) & Sand Blasters",
      "Man-Lift Operators",
      "Mechanical Helpers",
    ],
    sitesHeading: "Where our oil & gas crews work",
    sites: [
      "Refineries and petrochemical plants",
      "Gas processing plants and pipelines",
      "Plant shutdowns, turnarounds and maintenance campaigns",
      "Ruwais, Musaffah, ICAD and KIZAD industrial areas",
      "Offshore platforms and fabrication yards",
    ],
    points: [
      { title: "ADNOC-compliant & CICPA-eligible", text: "Workforce prepared for deployment to energy-sector and restricted industrial sites in Abu Dhabi." },
      MOBILISE,
      FLEX,
      QUALITY,
    ],
    faqs: [
      { id: "lp-og-1", question: "Do you supply ADNOC-compliant manpower?", answer: "Yes. Pak Arab Manpower Supply LLC supplies an ADNOC-compliant, CICPA-eligible oil and gas workforce for energy-sector and restricted industrial sites in Abu Dhabi and the wider UAE." },
      { id: "lp-og-2", question: "How quickly can you mobilise a shutdown crew?", answer: "Shutdown and turnaround crews are typically mobilised within 24–72 hours, depending on the trades, headcount and site access requirements." },
      { id: "lp-og-3", question: "Which oil and gas trades can you supply?", answer: "Multi welders (GTAW/SMAW), pipe and structural fitters, fabricators, riggers, scaffolders, industrial electricians, instrument technicians, painters, sand blasters and man-lift operators." },
      { id: "lp-og-4", question: "Do you supply oil and gas manpower outside Abu Dhabi?", answer: "Yes. We are based in Mussafah, Abu Dhabi, and supply oil and gas manpower to projects in all seven UAE emirates." },
    ],
    relatedService: "oil-and-gas",
    formIndustry: "Oil & Gas",
    formLocation: "Abu Dhabi",
    waTopic: "Oil & Gas Manpower Supply",
    areaServed: UAE,
  },
  {
    slug: "construction-manpower-supply-uae",
    kind: "industry",
    label: "Construction Manpower",
    eyebrow: "Construction Labour Supply · UAE",
    h1: "Construction Manpower & Labour Supply in the UAE",
    metaTitle: "Construction Manpower Supply UAE | Labour Supply Abu Dhabi",
    metaDescription:
      "Construction labour supply in Abu Dhabi, Dubai and the UAE: masons, carpenters, steel fixers, scaffolders, MEP trades, operators and helpers on short or long contracts.",
    keywords: [
      "construction manpower supply UAE",
      "construction labour supply Abu Dhabi",
      "labour supply company Dubai",
      "civil manpower supply UAE",
      "steel fixer supply UAE",
      "mason supply Abu Dhabi",
      "construction workers supply UAE",
    ],
    lead: "Disciplined civil and construction tradesmen for infrastructure, commercial and industrial builds across all seven emirates.",
    intro: [
      "Pak Arab Manpower Supply LLC provides construction labour supply to main contractors and subcontractors across the UAE. Our civil division covers structural, masonry, finishing, MEP building services, equipment and site-support trades, from general helpers to civil foremen and supervisors.",
      "Crews can be deployed on short-term or long-term contracts and scaled up or down as your programme changes. Payroll, transport and compliance coordination are handled by our team, so your site managers can focus on delivery.",
    ],
    image: "/images/services/civil-construction.webp",
    imageAlt: "Construction manpower supplied by Pak Arab Manpower Supply on a UAE civil project",
    tradesHeading: "Construction trades we supply",
    trades: [
      "Steel Fixers & Bar Benders",
      "Shuttering, Gypsum & Finishing Carpenters",
      "Block / Plaster, Ceramic, Interlock & Concrete Masons",
      "Painters (brush & spray)",
      "Scaffolders, Riggers & Jointers",
      "Plumbers, HVAC Technicians & Ductmen",
      "Domestic Electricians",
      "Forklift & Hoist Operators",
      "Light & Heavy Duty Drivers",
      "Flagmen, Fire Watchers & HSE Officers",
      "Chargehands, Foremen & Civil Supervisors",
      "Helpers / General Labourers",
    ],
    sitesHeading: "Projects we support",
    sites: [
      "Infrastructure and road works",
      "Commercial and residential buildings",
      "Industrial facilities and warehouses",
      "Fit-out, finishing and MEP packages",
      "Landscaping and facility support",
    ],
    points: [MOBILISE, FLEX, SUPPORT, QUALITY],
    faqs: [
      { id: "lp-cc-1", question: "Do you supply construction labour in Dubai?", answer: "Yes. Alongside Abu Dhabi, we supply civil and construction manpower to projects across all seven UAE emirates, including Dubai and Sharjah." },
      { id: "lp-cc-2", question: "Can I hire construction workers for a short-term project?", answer: "Yes. Construction manpower is available on short-term and long-term contracts, and crew sizes can be adjusted as your schedule changes." },
      { id: "lp-cc-3", question: "Which construction trades do you supply?", answer: "Steel fixers, bar benders, shuttering and finishing carpenters, masons, painters, scaffolders, plumbers, HVAC technicians, electricians, equipment operators, drivers, foremen and general helpers." },
      { id: "lp-cc-4", question: "Do you provide transport for construction crews?", answer: "Yes. We arrange shift-aligned daily transport for the workforce we deploy, coordinated with your site schedule." },
    ],
    relatedService: "civil-construction",
    formIndustry: "Civil & Construction",
    formLocation: "Abu Dhabi",
    waTopic: "Construction Manpower Supply",
    areaServed: UAE,
  },
  {
    slug: "offshore-manpower-supply-uae",
    kind: "industry",
    label: "Offshore Manpower",
    eyebrow: "Offshore Manpower Supply · UAE",
    h1: "Offshore Manpower Supply in the UAE",
    metaTitle: "Offshore Manpower Supply UAE | Offshore Crews Abu Dhabi",
    metaDescription:
      "Safety-compliant offshore manpower in the UAE: welders, fitters, riggers, scaffolders, electricians and instrument technicians for platforms, marine works and yards.",
    keywords: [
      "offshore manpower supply UAE",
      "offshore manpower Abu Dhabi",
      "offshore workers supply UAE",
      "offshore welders UAE",
      "offshore rigger supply",
      "marine manpower supply UAE",
      "onshore offshore workforce UAE",
    ],
    lead: "Safety-compliant technical crews for offshore platforms, marine works and fabrication yards in the Arabian Gulf.",
    intro: [
      "Offshore work leaves no room for unprepared crews. Pak Arab Manpower Supply LLC supplies offshore manpower from our Onshore & Offshore MEP division: welders, fitters, fabricators, riggers, scaffolders, painters, electricians and instrument technicians who are screened for trade competence and site safety.",
      "We coordinate inductions, documentation and mobilisation for offshore platforms, marine projects and fabrication yards, and support both planned campaigns and urgent shutdown requirements.",
    ],
    image: "/images/industries/offshore-operations.webp",
    imageAlt: "Offshore manpower team supplied by Pak Arab Manpower Supply on a platform in the Arabian Gulf",
    tradesHeading: "Offshore trades we supply",
    trades: [
      "Multi Welders — GTAW / SMAW",
      "Piping & Structural Fitters",
      "Piping & Structural Fabricators",
      "Riggers & Iron Workers",
      "Scaffolders & Erectors",
      "Painters & Sand Blasters",
      "Industrial Electricians",
      "Instrument Technicians",
      "Man-Lift Operators",
      "Grinder Men & Mechanical Helpers",
    ],
    sitesHeading: "Offshore work we support",
    sites: [
      "Offshore oil and gas platforms",
      "Marine and offshore construction works",
      "Fabrication yards and module assembly",
      "Offshore shutdowns and maintenance campaigns",
    ],
    points: [
      { title: "Onshore & offshore ready", text: "One MEP division supplies crews for both onshore plants and offshore facilities." },
      MOBILISE,
      QUALITY,
      SUPPORT,
    ],
    faqs: [
      { id: "lp-off-1", question: "Do you supply manpower for offshore platforms?", answer: "Yes. Our Onshore & Offshore MEP division supplies welders, fitters, riggers, scaffolders, electricians and instrument technicians for offshore platforms, marine works and fabrication yards." },
      { id: "lp-off-2", question: "Are your offshore workers safety-inducted?", answer: "Yes. Every worker receives safety inductions and workforce readiness preparation aligned with the client's site safety and quality standards before deployment." },
      { id: "lp-off-3", question: "Can you supply offshore crews for a shutdown?", answer: "Yes. We mobilise trade crews for offshore shutdowns and maintenance campaigns, typically within 24–72 hours depending on headcount and site access." },
    ],
    relatedService: "oil-and-gas",
    formIndustry: "Offshore Operations",
    formLocation: "Offshore — Abu Dhabi",
    waTopic: "Offshore Manpower Supply",
    areaServed: UAE,
  },
  {
    slug: "mechanical-manpower-supply-uae",
    kind: "industry",
    label: "Mechanical Manpower",
    eyebrow: "Mechanical Manpower Supply · UAE",
    h1: "Mechanical Manpower Supply in the UAE",
    metaTitle: "Mechanical Manpower Supply UAE | Welders & Pipe Fitters",
    metaDescription:
      "Mechanical manpower supply in Abu Dhabi and the UAE: certified multi welders, pipe and structural fitters, fabricators, riggers and HVAC technicians for industrial sites.",
    keywords: [
      "mechanical manpower supply UAE",
      "mechanical manpower Abu Dhabi",
      "welder supply UAE",
      "pipe fitter supply Abu Dhabi",
      "fabricator manpower UAE",
      "HVAC technician supply UAE",
      "MEP manpower supply Abu Dhabi",
    ],
    lead: "Certified welders, fitters and fabricators for piping, structural steel, HVAC and industrial MEP scopes.",
    intro: [
      "Pak Arab Manpower Supply LLC supplies mechanical tradesmen to industrial plants, fabrication shops and MEP contractors across the UAE. Our mechanical crews cover welding, piping and structural fitting, fabrication, rigging and HVAC installation, selected for hands-on competence and site safety.",
      "Whether you need a few specialist welders for a tie-in or a full fabrication crew for a long-term contract, we screen, induct and mobilise the right people and handle their payroll and transport.",
    ],
    image: "/images/services/mechanical-welding.webp",
    imageAlt: "Mechanical manpower: certified pipe welder supplied by Pak Arab Manpower Supply working on industrial piping",
    tradesHeading: "Mechanical trades we supply",
    trades: [
      "Multi Welders — GTAW / SMAW",
      "SMAW Welders",
      "Piping & Structural Fitters",
      "Piping & Structural Fabricators",
      "Grinder Men",
      "Riggers, Erectors & Iron Workers",
      "HVAC Technicians & Ductmen",
      "Plumbers",
      "Man-Lift & Forklift Operators",
      "Mechanical Helpers",
    ],
    sitesHeading: "Where our mechanical crews work",
    sites: [
      "Industrial plants and process facilities",
      "Piping, tie-in and fabrication packages",
      "Structural steel erection",
      "Commercial and industrial MEP / HVAC installations",
      "Musaffah, ICAD and KIZAD industrial zones",
    ],
    points: [MOBILISE, QUALITY, FLEX, SUPPORT],
    faqs: [
      { id: "lp-mech-1", question: "Do you supply certified welders in the UAE?", answer: "Yes. We supply multi welders (GTAW/SMAW) and SMAW welders for onshore and offshore piping and structural work across the UAE." },
      { id: "lp-mech-2", question: "Can you supply pipe fitters and fabricators?", answer: "Yes. Piping and structural fitters and fabricators are among our core mechanical trades, available on short- and long-term contracts." },
      { id: "lp-mech-3", question: "Do you supply HVAC technicians?", answer: "Yes. HVAC technicians, ductmen and plumbers are supplied for commercial and industrial MEP projects." },
    ],
    relatedService: "mechanical-electrical",
    formIndustry: "Mechanical Engineering",
    formLocation: "Abu Dhabi",
    waTopic: "Mechanical Manpower Supply",
    areaServed: UAE,
  },
  {
    slug: "electrical-manpower-supply-uae",
    kind: "industry",
    label: "Electrical Manpower",
    eyebrow: "Electrical Manpower Supply · UAE",
    h1: "Electrical Manpower Supply in the UAE",
    metaTitle: "Electrical Manpower Supply UAE | Electricians & Instrument Techs",
    metaDescription:
      "Electrical manpower supply in Abu Dhabi and the UAE: industrial electricians, instrument technicians and domestic electricians for plants, MEP and building projects.",
    keywords: [
      "electrical manpower supply UAE",
      "electrician supply Abu Dhabi",
      "industrial electrician supply UAE",
      "instrument technician supply UAE",
      "E&I manpower UAE",
      "electrical technicians supply Dubai",
      "MEP electrical manpower Abu Dhabi",
    ],
    lead: "Industrial electricians and instrument technicians for power, switchgear, instrumentation and building services.",
    intro: [
      "Pak Arab Manpower Supply LLC supplies electrical and instrumentation (E&I) manpower to industrial plants, MEP contractors and building projects in the UAE. Our electricians and instrument technicians support power distribution, cabling, termination, switchgear and control-system scopes.",
      "Industrial crews come from our Onshore & Offshore MEP division, while domestic electricians support commercial and residential building services. All are trade-screened and inducted to your site's safety rules before deployment.",
    ],
    image: "/images/services/electrical-instrumentation.webp",
    imageAlt: "Electrical manpower: industrial electricians and instrument technicians supplied by Pak Arab Manpower Supply",
    tradesHeading: "Electrical trades we supply",
    trades: [
      "Industrial Electricians",
      "Instrument Technicians",
      "Domestic Electricians",
      "HVAC Technicians",
      "Electrical & Mechanical Helpers",
      "Man-Lift Operators",
      "Scaffolders (for E&I access)",
      "Fire Watchers & Safety Support",
    ],
    sitesHeading: "Electrical work we support",
    sites: [
      "Power distribution and switchgear installation",
      "Cable pulling, termination and testing support",
      "Instrumentation and control systems",
      "Onshore plants and offshore facilities",
      "Commercial and residential building services (MEP)",
    ],
    points: [
      { title: "Industrial & building E&I", text: "Industrial electricians and instrument technicians plus domestic electricians for building services." },
      MOBILISE,
      QUALITY,
      FLEX,
    ],
    faqs: [
      { id: "lp-el-1", question: "Do you supply industrial electricians in Abu Dhabi?", answer: "Yes. We supply industrial electricians and instrument technicians for onshore plants, offshore facilities and MEP projects in Abu Dhabi and across the UAE." },
      { id: "lp-el-2", question: "Can you supply electricians for building projects?", answer: "Yes. Domestic electricians are supplied for commercial and residential building services through our civil and construction division." },
      { id: "lp-el-3", question: "How do I request electricians?", answer: "Use the manpower request form on this page or WhatsApp +971 55 384 2555 with the trades, headcount, project location and start date, and our team will confirm availability." },
    ],
    relatedService: "mechanical-electrical",
    formIndustry: "Electrical Engineering",
    formLocation: "Abu Dhabi",
    waTopic: "Electrical Manpower Supply",
    areaServed: UAE,
  },

  // ───────────────────────────── LOCATION PAGES ─────────────────────────────
  {
    slug: "manpower-supply-abu-dhabi",
    kind: "location",
    label: "Abu Dhabi",
    eyebrow: "Manpower Supply · Abu Dhabi",
    h1: "Manpower Supply Company in Abu Dhabi",
    metaTitle: "Manpower Supply Company in Abu Dhabi | Mussafah Office",
    metaDescription:
      "Abu Dhabi manpower supply company in Shabiya-12, Mussafah: skilled & unskilled workforce for oil & gas, construction, MEP and industrial projects, mobilised in 24–72 h.",
    keywords: [
      "manpower supply company Abu Dhabi",
      "manpower supply Abu Dhabi",
      "manpower supply Mussafah",
      "labour supply company Abu Dhabi",
      "manpower agency Abu Dhabi",
      "skilled labour supply Abu Dhabi",
      "manpower supply ICAD KIZAD",
    ],
    lead: "Headquartered in Shabiya-12, Mussafah — supplying skilled industrial manpower across the emirate of Abu Dhabi.",
    intro: [
      "Pak Arab Manpower Supply LLC is an Abu Dhabi manpower supply company with its head office in Shabiya-12, Mussafah. Being based in the capital's main industrial district means our coordination team is close to the plants, yards and construction sites we serve.",
      "We supply skilled and unskilled workers to oil and gas, civil and construction, mechanical, electrical and MEP projects throughout the emirate — from Mussafah, ICAD and KIZAD to Ruwais and Abu Dhabi city — on short-term and long-term contracts.",
    ],
    image: "/images/team/pak-arab-crew-lineup.webp",
    imageAlt: "Pak Arab Manpower Supply crew lined up at an Abu Dhabi project site",
    tradesHeading: "Manpower we supply in Abu Dhabi",
    trades: [
      "Oil & gas welders, fitters and riggers",
      "Scaffolders and erectors",
      "Industrial electricians and instrument technicians",
      "Masons, carpenters and steel fixers",
      "Plumbers, HVAC technicians and ductmen",
      "Equipment operators and drivers",
      "Foremen, chargehands and civil supervisors",
      "Helpers and general labourers",
    ],
    sitesHeading: "Areas we cover in Abu Dhabi",
    sites: [
      "Mussafah (Musaffah) and Mohamed Bin Zayed City",
      "ICAD — Industrial City of Abu Dhabi",
      "KIZAD — Khalifa Industrial Zone",
      "Ruwais and the Western Region (Al Dhafra)",
      "Abu Dhabi city and Al Ain",
    ],
    points: [
      { title: "Local head office", text: "Office No. 05, M-Floor, Building C-06, Shabiya-12, Mussafah — visit or call our coordination team." },
      MOBILISE,
      { title: "ADNOC & CICPA ready", text: "Oil and gas workforce that is ADNOC-compliant and CICPA-eligible for restricted Abu Dhabi sites." },
      SUPPORT,
    ],
    faqs: [
      { id: "lp-ad-1", question: "Where is your Abu Dhabi office?", answer: "Our head office is at Office No. 05, M-Floor, Building C-06, Shabiya-12, Mussafah Commercial, P.O. Box 133046, Abu Dhabi, UAE." },
      { id: "lp-ad-2", question: "How fast can you supply manpower in Abu Dhabi?", answer: "Vetted workers are typically mobilised within 24–72 hours, depending on the trades, headcount and site access requirements of the project." },
      { id: "lp-ad-3", question: "Do you supply manpower to ICAD, KIZAD and Ruwais?", answer: "Yes. We supply onshore workforce to industrial hubs across the emirate, including Musaffah, ICAD, KIZAD and Ruwais." },
    ],
    relatedService: "manpower-supply",
    formIndustry: "Oil & Gas",
    formLocation: "Abu Dhabi",
    waTopic: "Manpower Supply in Abu Dhabi",
    areaServed: ["Abu Dhabi", "Al Ain", "Al Dhafra"],
  },
  {
    slug: "manpower-supply-dubai",
    kind: "location",
    label: "Dubai",
    eyebrow: "Manpower Supply · Dubai",
    h1: "Manpower Supply Services in Dubai",
    metaTitle: "Manpower Supply in Dubai | Skilled Labour Supply Company",
    metaDescription:
      "Skilled and unskilled manpower supply for Dubai projects: construction, MEP, mechanical, electrical and industrial crews, coordinated from our Abu Dhabi head office.",
    keywords: [
      "manpower supply Dubai",
      "manpower supply company Dubai",
      "labour supply company Dubai",
      "construction manpower Dubai",
      "skilled labour supply Dubai",
      "MEP manpower Dubai",
      "manpower agency Dubai",
    ],
    lead: "Skilled construction, MEP and industrial crews for projects anywhere in Dubai, coordinated from our Abu Dhabi head office.",
    intro: [
      "Pak Arab Manpower Supply LLC supplies manpower to contractors working in Dubai. Our coordination team in Mussafah, Abu Dhabi, plans recruitment, inductions, payroll and daily transport so crews arrive on your Dubai site ready to work.",
      "We supply civil and construction tradesmen, MEP and building-services technicians, mechanical and electrical crews and general site support for industrial, commercial and infrastructure projects across the emirate.",
    ],
    image: "/images/team/pak-arab-crew-bus.webp",
    imageAlt: "Pak Arab Manpower Supply crew boarding a company staff bus for a UAE project site",
    tradesHeading: "Manpower we supply in Dubai",
    trades: [
      "Masons, carpenters and steel fixers",
      "Plumbers, HVAC technicians and ductmen",
      "Domestic and industrial electricians",
      "Welders, pipe fitters and fabricators",
      "Scaffolders and riggers",
      "Painters and finishing trades",
      "Drivers, forklift and hoist operators",
      "Helpers, cleaners and facility support",
    ],
    sitesHeading: "Dubai projects we support",
    sites: [
      "Commercial and residential construction",
      "Fit-out, finishing and MEP packages",
      "Industrial and warehouse facilities, including Jebel Ali",
      "Infrastructure and road works",
      "Facility support and landscaping",
    ],
    points: [
      { title: "Coordinated from Abu Dhabi", text: "One coordination team for recruitment, inductions, payroll and transport — no extra admin for your Dubai site." },
      MOBILISE,
      FLEX,
      QUALITY,
    ],
    faqs: [
      { id: "lp-dxb-1", question: "Do you supply manpower in Dubai?", answer: "Yes. Pak Arab Manpower Supply LLC supplies manpower to projects across all seven UAE emirates, including Dubai. Our coordination team works from our Abu Dhabi head office in Mussafah." },
      { id: "lp-dxb-2", question: "Do you have an office in Dubai?", answer: "Our office is in Shabiya-12, Mussafah, Abu Dhabi. Dubai projects are coordinated from there, including recruitment, inductions, payroll and crew transport." },
      { id: "lp-dxb-3", question: "Which trades can you supply to Dubai projects?", answer: "Construction trades, MEP and HVAC technicians, electricians, welders, fitters, scaffolders, riggers, painters, drivers, operators and general helpers." },
    ],
    relatedService: "civil-construction",
    formIndustry: "Civil & Construction",
    formLocation: "Dubai",
    waTopic: "Manpower Supply in Dubai",
    areaServed: ["Dubai"],
  },
];

export const INDUSTRY_LANDING_PAGES = LANDING_PAGES.filter((p) => p.kind === "industry");
export const LOCATION_LANDING_PAGES = LANDING_PAGES.filter((p) => p.kind === "location");
export const getLandingPage = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug);
