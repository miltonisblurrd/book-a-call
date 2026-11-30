import LandingPageView, { landingMetadata } from "@/components/LandingPageView";
import { EXTRA_SERVICE_SLUGS, getExtraService } from "@/data/extra-services";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return EXTRA_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getExtraService(slug);
  return page ? landingMetadata(page) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getExtraService(slug);
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
