import Image from "next/image";
import { Globe, Mail } from "lucide-react";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const linkTypes = {
  email: { icon: Mail, label: "Email" },
  linkedin: { icon: FaLinkedin, label: "LinkedIn" },
  instagram: { icon: FaInstagram, label: "Instagram" },
  github: { icon: FaGithub, label: "GitHub" },
  twitter: { icon: FaXTwitter, label: "X" },
  facebook: { icon: FaFacebook, label: "Facebook" },
  website: { icon: Globe, label: "Website" },
};

// Skip empty and placeholder values such as "", "a" or "mailto: @domain".
const isRealLink = (url) => typeof url === "string" && /^(https?:\/\/|mailto:[^\s@]+@)/.test(url.trim());

const initials = (name) => {
  const words = name
    .replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/i, "")
    .replace(/\./g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const first = words.find((w) => w.length > 1) ?? words[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1] : "";
  return (first[0] + (last && last !== first ? last[0] : "")).toUpperCase();
};

export function PersonCard({ name, role, note, image, links = {} }) {
  const cleanName = name.trim();
  const available = Object.entries(linkTypes).filter(([key]) => isRealLink(links[key]));

  return (
    <div className="group flex h-full flex-col items-center rounded-2xl border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      <div className="relative size-24 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-primary/5 ring-4 ring-background">
        {image ? (
          <Image src={image} alt={cleanName} fill sizes="96px" className="object-cover" />
        ) : (
          <span className="grid size-full place-items-center font-heading text-2xl font-bold text-primary">
            {initials(cleanName)}
          </span>
        )}
      </div>
      <h3 className="mt-4 leading-snug font-semibold">{cleanName}</h3>
      {role && <p className="mt-1 text-sm text-muted-foreground">{role}</p>}
      {note && (
        <p className="mt-2 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">{note}</p>
      )}
      {available.length > 0 && (
        <div className="mt-auto flex gap-1 pt-4">
          {available.map(([key, { icon: Icon, label }]) => (
            <a
              key={key}
              href={links[key].trim()}
              target={key === "email" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={`${cleanName} on ${label}`}
              className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
