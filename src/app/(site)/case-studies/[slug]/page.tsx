import CaseStudyTemplate from "@/components/CaseStudyTemplate";
import FullCaseStudyView from "@/components/FullCaseStudyView";
import JsonLd from "@/components/JsonLd";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { getFullCaseStudy, getFullCaseStudySeo } from "@/lib/full-case-studies";
import {
  articleSchema,
  breadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const full = getFullCaseStudy(slug);
  const seo = getFullCaseStudySeo(slug);
  if (full && seo) {
    return buildPageMetadata({
      ...seo,
      path: `/case-studies/${slug}`,
      ogImage: full.card,
      type: "article",
    });
  }

  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};

  return buildPageMetadata({
    title: cs.title,
    description: cs.description,
    path: `/case-studies/${slug}`,
    ogImage: cs.ogImage,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const path = `/case-studies/${slug}`;
  const full = getFullCaseStudy(slug);
  const seo = getFullCaseStudySeo(slug);

  if (full && seo) {
    return (
      <>
        <JsonLd
          data={[
            articleSchema({
              title: full.headline,
              description: seo.description,
              path,
              image: full.card,
            }),
            breadcrumbSchema([
              { name: "Work", path: "/#work" },
              { name: full.client, path },
            ]),
          ]}
        />
        <FullCaseStudyView cs={full} />
      </>
    );
  }

  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const jsonLd = [
    articleSchema({
      title: cs.title,
      description: cs.description,
      path,
      image: cs.ogImage,
    }),
    breadcrumbSchema([
      { name: "Work", path: "/#work" },
      { name: cs.client || cs.title, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CaseStudyTemplate caseStudy={cs} />
    </>
  );
}
