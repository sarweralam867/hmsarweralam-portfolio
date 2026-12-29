import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/data/site";
import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "H. M. Sarwer Alam, Software Engineer and AI/ML Researcher";
export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "public", siteConfig.portrait));
  return createOgImage({
    portrait: `data:image/jpeg;base64,${portrait.toString("base64")}`,
    accent: "#401577",
    eyebrow: "Portfolio",
    title: "H. M. Sarwer Alam",
    description: "Software engineer and AI/ML researcher working across backend systems, medical image analysis, explainable AI, and applied machine learning.",
  });
}
