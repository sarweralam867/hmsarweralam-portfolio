import { ArrowUpRight, BadgeCheck, GraduationCap } from "lucide-react";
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
        <div className="certifications" id="certifications">
          <div className="cert-heading">
            <h3>DataCamp certifications</h3>
            <p>Issued December 2026</p>
          </div>
          <div className="cert-grid">
            {portfolio.certifications.map((item) => (
              <a
                key={item.id}
                className={`credential ${item.kind}`}
                href={`https://www.datacamp.com/completed/statement-of-accomplishment/${item.kind}/${item.id}`}
                target="_blank"
                rel="noopener noreferrer"
                title={`Credential ID: ${item.id}`}
                aria-label={`View ${item.title}, ${item.duration} on DataCamp (opens in a new tab)`}
              >
                <BadgeCheck size={23} aria-hidden="true" />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.duration}</p>
                </div>
                <span>View credential <ArrowUpRight size={16} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
