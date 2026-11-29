import type { ProjectSlug } from "@/data/projects";

export type Faq = { q: string; a: string };

export type LinkItem = { label: string; href?: string };

export type LandingPage = {
  path: string;
  crumbs: { name: string; path: string }[];
  title: string;
  description: string;
  keywords: string[];
  serviceName: string;
  serviceType: string;
  audience?: string;
  areaServed?: string;
  h1: string;
  lead: string;
  question: string;
  answer: string;
  problemsTitle?: string;
  problems?: string[];
  valueTitle: string;
  values: { title: string; body: string }[];
  includedTitle?: string;
  included?: LinkItem[];
  proof?: ProjectSlug[];
  related?: { title: string; items: LinkItem[] };
  faqs: Faq[];
  cta: string;
};
