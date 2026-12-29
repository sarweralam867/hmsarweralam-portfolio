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
          <svg className="space-scene" viewBox="0 0 480 300" aria-hidden="true">
            <defs>
              <radialGradient id="planet" cx="27%" cy="19%" r="79%">
                <stop stopColor="#ede5ff" />
                <stop offset=".21" stopColor="#aa83ff" />
                <stop offset=".53" stopColor="#5341da" />
                <stop offset=".78" stopColor="#203cb9" />
                <stop offset="1" stopColor="#08091c" />
              </radialGradient>
              <linearGradient id="ring">
                <stop stopColor="#486aff" />
                <stop offset=".5" stopColor="#edeaff" />
                <stop offset="1" stopColor="#995fff" />
              </linearGradient>
              <path id="star" d="M0-8Q0 0 7 0Q0 0 0 8Q0 0-7 0Q0 0 0-8" />
            </defs>
            <g fill="white">
              <use href="#star" x="88" y="86" />
              <use href="#star" x="379" y="210" />
              <use href="#star" x="329" y="35" />
              <circle cx="52" cy="163" r="1.3" /><circle cx="136" cy="50" r="2" />
              <circle cx="410" cy="142" r="1.6" /><circle cx="295" cy="269" r="1.5" />
              <circle cx="70" cy="248" r="1" /><circle cx="164" cy="265" r="2" />
              <circle cx="429" cy="45" r="1" /><circle cx="223" cy="22" r="1" />
            </g>
            <g transform="translate(240 150) rotate(-21)" fill="none" stroke="url(#ring)">
              <ellipse rx="225" ry="58" opacity=".4" />
              <ellipse rx="199" ry="43" strokeWidth="3" />
              <circle r="100" fill="url(#planet)" strokeWidth=".7" />
              <path d="M-199 0a199 43 0 0 0 398 0" strokeWidth="3" />
              <path d="M-225 0a225 58 0 0 0 450 0" opacity=".45" />
              <circle cx="-171" cy="38" r="10" fill="#7950f5" stroke="none" />
              <circle cx="161" cy="-40" r="6" fill="#557aff" stroke="none" />
            </g>
          </svg>
          <p className="location">Based in {portfolio.location}</p>
          <div className="metric-grid">
            {portfolio.metrics.map((metric) => (
              <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
