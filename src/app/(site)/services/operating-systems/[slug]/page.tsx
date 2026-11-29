import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { OS_MODULES, type OsModuleSlug } from "@/data/operating-systems";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(OS_MODULES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = OS_MODULES[slug as OsModuleSlug];
  return page ? landingMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = OS_MODULES[slug as OsModuleSlug];
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
