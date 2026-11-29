import fs from "fs";
import path from "path";

export type CaseStudyBlock =
  | { type: "p" | "h3"; text: string }
  | { type: "img"; src: string; alt: string }
  | { type: "video"; src: string };

export type FullCaseStudy = {
  slug: string;
  client: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  role: string;
  stack: string;
  links: { label: string; url: string }[];
  gallery: { src: string; alt: string }[];
  card: string;
  sections: { label: string; heading: string | null; blocks: CaseStudyBlock[] }[];
};

const SEO: Record<string, { title: string; description: string; keywords: string[] }> = {
  "inspired-closets": {
    title: "Inspired Closets Case Study: Custom Operating System & AI Dashboard | BLURRD",
    description:
      "How a dashboard request became a custom operating system for Inspired Closets: CRM, scheduling, inventory, installer and designer portals, payments, and AI insights for 19 team members.",
    keywords: [
      "closet company software case study",
      "custom operating system case study",
      "AI dashboard case study",
      "installer portal",
      "inventory management for closet company",
    ],
  },
  "how-much": {
    title: "How Much HVAC Case Study: Brand, Website & Operating System | BLURRD",
    description:
      "How we built How Much HVAC's brand, website, and operating system: CRM with automated replies, ad insights, a customer portal with Stripe, an installer portal, and QuickBooks.",
    keywords: [
      "HVAC branding case study",
      "HVAC CRM case study",
      "HVAC customer portal",
      "HVAC website design case study",
    ],
  },
  shipnetwork: {
    title: "ShipNetwork Case Study: 3PL Rebrand & 100+ Page Webflow Rebuild | BLURRD",
    description:
      "How ShipNetwork shifted from conversion-only marketing to brand awareness: a refreshed identity, marketing templates, and a 100+ page Webflow redesign and rebuild built for SEO and AI discovery.",
    keywords: [
      "3PL rebrand case study",
      "Webflow rebuild case study",
      "logistics website redesign",
      "AEO GEO website case study",
    ],
  },
};

let cache: Record<string, FullCaseStudy> | null = null;

function load() {
  if (!cache) {
    const file = path.join(process.cwd(), "content/case-studies/full-case-studies.json");
    cache = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, FullCaseStudy>;
  }
  return cache;
}

export function getFullCaseStudy(slug: string) {
  return load()[slug] ?? null;
}

export function getFullCaseStudySeo(slug: string) {
  return SEO[slug] ?? null;
}

export const sectionId = (label: string) =>
  label
    .toLowerCase()
    .replace(/^\d+\s*\/\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
