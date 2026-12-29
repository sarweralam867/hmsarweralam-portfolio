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
          <svg className="river-scene" viewBox="0 0 460 246" aria-hidden="true">
            <circle cx="295" cy="97" r="76" fill="#ed905e" />
            <path fill="#d7d9e0" d="M12 169v-29h24v-18h15v14h21V98h8v-7h11v7h7v40h20v-18h21v21h20v-31h24v22h23v-9h15v16h18V98h24v26h24v-12h17v23h30V95h19v20h16v-9h24v32h25v-9h19v40Z" />
            <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
              <path d="M64 61q9-2 16 6 2-10 12-13m20-14q7 0 10 5 3-7 10-8m34 34q7 0 11 6 1-7 10-10" />
              <path fill="var(--paper)" d="M19 169v-16h34v-10h9v-15h8v15h10v26m7 0v-21h19v-23h6v-10h9v10h7v44m11 0v-38h9v-9h8v9h14v38m6 0v-23h31v23m10 0v-18h19v18" />
              <path d="M92 155h9m11-21v5m8-5v5m-8 8v5m8-5v5m26-13h17m-17 7h17m-17 7h17m16-1h25" />
              <path fill="var(--paper)" d="M258 169v-26h23v-12h15v-9h8v9h16v38m10 0v-26h18v-17h14v17h13v-29h9v-10h8v10h8v55m7 0v-21h27v21" />
              <path d="M289 139h23m-23 7h23m-23 7h23m71-31v8m9-8v8m-9 7v8m9-8v8M6 169h448M28 177h99m24 0h43m104 0h91m-64 7h113M9 191h44m17-6h35m253 11h40m-78 9h53m-325 6h111m-70 8h30m49 11h118m-35 8h49" />
              <path fill="currentColor" d="M118 189q82 26 200-3l-26 20q-104 24-156-2Z" />
              <path fill="#faf7ef" d="M162 198q9-34 28-34h51q17 0 25 32-56 10-104 2Z" />
              <path d="M189 165q-13 9-16 34m30-34q-13 10-16 35m33-35q-13 10-16 35m34-35q-13 10-16 34m-52-16h69" />
              <path fill="currentColor" d="M235 198q5-50 26-5Z" />
              <circle cx="280" cy="152" r="5" fill="currentColor" />
              <path fill="currentColor" d="m279 160-8 17 10 15 7-2-6-13 6-15Z" />
              <path strokeWidth="3" d="m285 164 11 10 10-9m8-11-46 70" />
            </g>
          </svg>
          <p className="location">Based in {portfolio.location}</p>
          <div className="metric-grid">
            {portfolio.metrics.map((metric) => (
              <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>
            ))}
          </div>
          <p className="availability"><span />{portfolio.availability}</p>
        </aside>
      </div>
    </section>
  );
}
