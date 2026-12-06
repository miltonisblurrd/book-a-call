import JsonLd from "@/components/JsonLd";
import PageCta from "@/components/PageCta";
import RelatedFaqs from "@/components/RelatedFaqs";
import { getAllFaqs, getFaqBySlug } from "@/lib/content";
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqAnswerPlainText,
  faqPageSchema,
} from "@/lib/seo";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

const NEXT_STEP: Record<string, { href: string; label: string }> = {
  branding: { href: "/services/branding", label: "Brand identity" },
  design: { href: "/services/websites", label: "Websites" },
  development: { href: "/services/operating-systems", label: "Operating systems" },
  "web-product-development": {
    href: "/services/operating-systems",
    label: "Operating systems",
  },
  "platforms-tools": { href: "/services/websites", label: "Websites" },
  "process-collaboration": { href: "/about", label: "How the studio works" },
  "pricing-engagements": { href: "/book-a-call", label: "Book a 15-minute call" },
};

export async function generateStaticParams() {
  return getAllFaqs().map((faq) => ({ slug: faq.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const faq = getFaqBySlug(slug);
  if (!faq) return {};

  const title = faq.title.includes("BLURRD") ? faq.title : `${faq.title} | BLURRD Studio`;

  return buildPageMetadata({
    title,
    description: faq.metaDescription || faq.description,
    path: `/faqs/${slug}`,
  });
}

export default async function FaqDetailPage({ params }: Props) {
  const { slug } = await params;
  const faq = getFaqBySlug(slug);
  if (!faq) notFound();

  const path = `/faqs/${slug}`;
  const answerText =
    faqAnswerPlainText(faq.content) || faq.metaDescription || faq.description;
  const jsonLd = [
    faqPageSchema([{ question: faq.title, answer: answerText }]),
    breadcrumbSchema([
      { name: "FAQs", path: "/faqs" },
      { name: faq.title, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="section u-p-40-hero">
        <div className="container">
          <div className="wrapper-breadcrumb u-mb-2">
            <Link href="/faqs" className="text-paragraph u-text-gray">
              faqs
            </Link>
            {faq.category && (
              <>
                <span className="text-paragraph u-text-gray"> → </span>
                <span className="text-paragraph u-text-gray">{faq.category}</span>
              </>
            )}
          </div>
          <h1 className="h1 text-paragraph u-extra-bold">{faq.title}</h1>
          <div className="wrapper-blue u-mb-2 u-mt-2 u-scroll-none faq-answer">
            <div className="u-p-all-around w-richtext">
              <MDXRemote source={faq.content} />
              {faq.categorySlug && NEXT_STEP[faq.categorySlug] ? (
                <p className="text-paragraph u-mt-2 u-mb-0">
                  <Link href={NEXT_STEP[faq.categorySlug].href} className="u-extra-bold">
                    {NEXT_STEP[faq.categorySlug].label}
                  </Link>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      <RelatedFaqs currentSlug={faq.slug} />
      <PageCta headline="Still have questions? Let's talk." />
    </>
  );
}
