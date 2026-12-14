import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { COMPANY } from "@/data/company";

const NETWORKS = [
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin },
  { key: "facebook", label: "Facebook", Icon: Facebook },
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "youtube", label: "YouTube", Icon: Youtube },
] as const;

/** Official social profile icons. Shows only the networks whose URL is set in COMPANY.social. */
export function SocialLinks({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const links = NETWORKS.filter((n) => /^https:\/\//.test(COMPANY.social[n.key]));
  if (!links.length) return null;
  const btn =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-white hover:bg-brand hover:border-brand"
      : "border-line bg-white text-navy-900 hover:bg-brand hover:border-brand hover:text-white";
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={`${COMPANY.shortName} on social media`}>
      {links.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={COMPANY.social[key]}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`${COMPANY.name} on ${label}`}
            data-social={key}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${btn}`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
