import Image from "next/image";
import { siteConfig } from "@/data/site";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span />{portfolio.eyebrow}</p>
          <h1>{portfolio.name}</h1>
          <p className="hero-lead">{portfolio.headline}</p>
          <p className="hero-intro">{portfolio.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#research">Explore my work <ArrowDown size={17} /></a>
            <a className="button secondary" href={portfolio.links.resume} target="_blank">View resume <ArrowUpRight size={17} /></a>
          </div>
          <div className="social-row" aria-label="Social links">
            <a href={portfolio.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={19} /></a>
            <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={19} /></a>
            <a href={portfolio.links.email} aria-label="Email"><Mail size={19} /></a>
          </div>
        </div>
        <aside className="identity-card" aria-label="Professional profile summary">
          <div className="portrait-frame">
            <div className="orbits" aria-hidden="true">
              <span /><span /><span />
            </div>
            <Image src={siteConfig.portrait} alt={portfolio.name} width={800} height={800} unoptimized loading="eager" />
          </div>
          <div className="achievement-panel">
            <p className="eyebrow">Highlights</p>
            <div className="metric-grid">
              {portfolio.metrics.map((metric) => (
                <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
              ))}
            </div>
            <p className="location">Based in {portfolio.location}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
