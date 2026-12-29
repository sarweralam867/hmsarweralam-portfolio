import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BrainCircuit, FileText, Mail, Network, ScanLine, ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl, graduateResearch, siteConfig } from "@/data/site";
import styles from "./research.module.css";

const url = absoluteUrl(siteConfig.routes.research);
const title = `${siteConfig.name} | Medical AI research interests`;
const { description, interests, contribution, domains, programs } = graduateResearch;
const domainIcons = [BrainCircuit, ScanLine, ShieldCheck, Network];
const images = [absoluteUrl("/opengraph-image")];

export const metadata: Metadata = {
  title: graduateResearch.title,
  description,
  keywords: [...domains, ...programs],
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function ResearchPage() {
  return (
    <main className={styles.page}>
      <JsonLd id="research-overview" data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        url,
        description,
        about: domains.map((name) => ({ "@type": "Thing", name })),
        mentions: {
          "@type": "ItemList",
          name: "Preferred academic programs",
          itemListOrder: "https://schema.org/ItemListUnordered",
          itemListElement: programs.map((name) => ({ "@type": "Thing", name })),
        },
        isPartOf: { "@id": absoluteUrl("/#website") },
        author: {
          "@type": "Person",
          "@id": absoluteUrl("/#person"),
          name: siteConfig.name,
          url: siteConfig.url,
          sameAs: Object.values(siteConfig.profiles),
        },
        citation: portfolio.publications.flatMap((paper) => paper.href ? [paper.href] : []),
      }} />
      <Link href="/#research"><ArrowLeft size={16} /> Back to portfolio</Link>
      <header>
        <p className="eyebrow">{siteConfig.name} · Research interests</p>
        <h1>Trustworthy AI for medical imaging</h1>
        <p className={styles.lead}>{interests}</p>
        <p>
          I am pursuing an M.Sc. in Computer Science and Engineering at BRAC University in Dhaka.
          My published work covers kidney CT image analysis and white blood cell classification.
        </p>
        <div className={styles.links}>
          <a href={portfolio.links.email}><Mail size={17} /> Email me</a>
          <a href={portfolio.links.cv}><FileText size={17} /> Academic CV (PDF)</a>
          <a href={siteConfig.profiles.scholar}>Google Scholar <ArrowUpRight size={16} /></a>
          <a href={siteConfig.profiles.orcid}>ORCID <ArrowUpRight size={16} /></a>
        </div>
      </header>
      <section>
        <h2>Research domains</h2>
        <ul className={styles.domains}>
          {domains.map((domain, index) => {
            const Icon = domainIcons[index];
            return (
              <li key={domain}>
                <Icon size={22} aria-hidden="true" />
                {domain}
              </li>
            );
          })}
        </ul>
        <h3 className={styles.programHeading}>Preferred academic programs</h3>
        <ul className={styles.programs}>
          {programs.map((program) => <li key={program}>{program}</li>)}
        </ul>
      </section>
      <section>
        <h2>Selected research</h2>
        {portfolio.publications.map((paper) => (
          <article key={paper.title}>
            <p className={styles.venue}>{paper.status} · {paper.venue} · {paper.year}</p>
            <h3>{paper.title}</h3>
            <p>{paper.contribution}</p>
            {paper.caseStudy && paper.href && (
              <div className={styles.links}>
                <Link href={paper.caseStudy}>Case study <ArrowUpRight size={16} /></Link>
                <a href={paper.href}>Published paper <ArrowUpRight size={16} /></a>
              </div>
            )}
          </article>
        ))}
      </section>
      <section className={styles.contact}>
        <h2>Graduate research opportunities</h2>
        <p>I am seeking a PhD or a master’s by research in medical image analysis. {contribution}</p>
        <a href={portfolio.links.email}>{portfolio.email} <ArrowUpRight size={16} /></a>
      </section>
    </main>
  );
}
