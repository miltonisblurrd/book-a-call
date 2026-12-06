import JsonLd from "@/components/JsonLd";
import CloseCta from "@/components/CloseCta";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getAllFaqs } from "@/lib/content";
import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQs: Pricing, Timelines & Process | BLURRD Studio",
  description:
    "Answers about BLURRD Studio brand, website, and operating system work for service businesses — pricing, process, audits, and walkthroughs.",
  path: "/faqs",
});

export default function FaqsPage() {
  const faqs = getAllFaqs();
  const jsonLd = [
    collectionPageSchema({
      name: "FAQs",
      description:
        "Answers about BLURRD Studio brand, website, and operating system work for service businesses.",
      path: "/faqs",
      items: faqs.map((faq) => ({
        name: faq.title,
        path: `/faqs/${faq.slug}`,
      })),
    }),
    breadcrumbSchema([{ name: "FAQs", path: "/faqs" }]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "FAQs", path: "/faqs" }]}
        title="Questions about working with us."
        lead="Pricing, timelines, process, audits, and walkthroughs. Can't find yours? Email milton@blurrdstudio.com."
      />
      <div className="home-rule" />
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Frequently Asked Questions</h2>
          </div>
          <div className="grid-3 u-p-0 blog-cards">
            {faqs.map((faq) => (
              <article key={faq.slug} className="wrapper-article">
                <h3 className="text-paragraph-article-header">{faq.title}</h3>
                <p className="text-paragraph-article-body">{faq.description}</p>
                <div className="wrapper-article-learn">
                  <img
                    src="/images/Group-47652.svg"
                    loading="lazy"
                    alt=""
                    className="image-arrows"
                  />
                  <Link
                    href={`/faqs/${faq.slug}`}
                    className="text-paragraph-article-header u-mb-0"
                  >
                    View Question
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="home-rule" />
      <CloseCta headline="Still have questions?" />
    </>
  );
}
