import { portfolio } from "@/data/portfolio";
import { absoluteUrl, graduateResearch, publicationSeo, siteConfig } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  const text = `# ${siteConfig.name}

> ${portfolio.title}. ${portfolio.headline}

${siteConfig.description}
Name variants: ${siteConfig.alternateNames.join(", ")}.

${siteConfig.careerInterests}

## Graduate research

Research domains: ${graduateResearch.domains.join("; ")}.
Preferred academic programs: ${graduateResearch.programs.join("; ")}.

## Primary pages

- [Graduate research interests](${absoluteUrl(siteConfig.routes.research)}): ${graduateResearch.description}

- [Portfolio](${siteConfig.url}): Experience, research, projects, skills, education, and contact information.
- [RenSeg case study](${absoluteUrl(siteConfig.routes.renseg)}): ${publicationSeo.renseg.description}
- [LeukocyteNet case study](${absoluteUrl(siteConfig.routes.leukocyteNet)}): ${publicationSeo.leukocyteNet.description}

## Authoritative profiles

- [Portrait of ${siteConfig.name}](${absoluteUrl(siteConfig.portrait)})

- [GitHub](${siteConfig.profiles.github})
- [LinkedIn](${siteConfig.profiles.linkedin})
- [Google Scholar](${siteConfig.profiles.scholar})
- [ORCID](${siteConfig.profiles.orcid})
- [ResearchGate](${siteConfig.profiles.researchGate})

## Publications

- [${publicationSeo.renseg.title}](${publicationSeo.renseg.doiUrl})
- [${publicationSeo.leukocyteNet.title}](${publicationSeo.leukocyteNet.doiUrl})

For a complete machine-readable overview, see [llms-full.txt](${absoluteUrl("/llms-full.txt")}).
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
