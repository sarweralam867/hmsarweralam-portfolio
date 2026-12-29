"use client";

import { useEffect, useState } from "react";
import { GraduationCap, House, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

function OrcidIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="7" cy="6" r="1.2" />
      <path fillRule="evenodd" d="M6 9h2v9H6zM10 7h4a5.5 5.5 0 0 1 0 11h-4zm2 2v7h2a3.5 3.5 0 0 0 0-7z" />
    </svg>
  );
}

function ResearchGateIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <text x="1" y="21" fontFamily="Georgia, serif" fontSize="21">R</text>
      <text x="14" y="10" fontFamily="Arial, sans-serif" fontSize="11">G</text>
    </svg>
  );
}

const profiles = [
  { label: "LinkedIn", href: siteConfig.profiles.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: siteConfig.profiles.github, Icon: GitHubIcon },
  { label: "ORCID", href: siteConfig.profiles.orcid, Icon: OrcidIcon },
  { label: "Google Scholar", href: siteConfig.profiles.scholar, Icon: GraduationCap },
  { label: "ResearchGate", href: "https://www.researchgate.net/profile/H-M-Sarwer-Alam", Icon: ResearchGateIcon },
  { label: "Email", href: `mailto:${siteConfig.email}`, Icon: Mail },
  { label: "Portfolio home", href: "#home", Icon: House },
];

export function FloatingProfiles() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top > 0);
    });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="floating-profiles" aria-label="Professional profiles" inert={!visible}>
      {profiles.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("https:") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
        >
          <Icon size={21} />
        </a>
      ))}
    </nav>
  );
}
