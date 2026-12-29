import { BadgeCheck, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <SectionHeading eyebrow="06 / Education" title="Education and certifications." />
        <div className="education-grid">
          {portfolio.education.map((item) => (
            <article key={`${item.school}-${item.degree}`}>
              <GraduationCap size={23} />
              <p className="period">{item.period}</p>
              <h3>{item.school}</h3>
              <p className="degree">{item.degree}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <div className="award-list certifications" id="certifications">
          <h3>DataCamp certifications</h3>
          <p className="period">Issued December 2026</p>
          {portfolio.certifications.map((item) => (
            <article key={item.id}>
              <div className="award-icon"><BadgeCheck size={21} aria-hidden="true" /></div>
              <div>
                <h4>{item.title}</h4>
                <p className="award-org">{item.duration}</p>
                <p>
                  Credential ID{" "}
                  <a
                    href={`https://www.datacamp.com/completed/statement-of-accomplishment/${item.kind}/${item.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title} credential on DataCamp (opens in a new tab)`}
                  >
                    <code style={{ textDecoration: "underline" }}>{item.id}</code>
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
