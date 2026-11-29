import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { INDUSTRIES, INDUSTRY_SLUGS, type IndustrySlug } from "@/data/industries";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = INDUSTRIES[slug as IndustrySlug];
  return page ? landingMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = INDUSTRIES[slug as IndustrySlug];
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
