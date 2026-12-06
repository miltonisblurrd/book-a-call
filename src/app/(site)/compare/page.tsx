import { ArticleCard } from "@/components/ArticleCard";
import CloseCta from "@/components/CloseCta";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { getAllComparisons } from "@/lib/content";
import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Comparison Guides | BLURRD",
  description:
    "Comparison guides, one pair per page. Each follows that comparison until you can see how the two sides work, and where they come apart.",
  path: "/compare",
});

export default function ComparePage() {
  const comparisons = getAllComparisons();

  const jsonLd = [
    collectionPageSchema({
      name: "Comparison Guides",
      description:
        "Comparison guides, one pair per page. Each follows that comparison until you can see how the two sides work, and where they come apart.",
      path: "/compare",
      items: comparisons.map((item) => ({
        name: item.title,
        path: `/compare/${item.slug}`,
      })),
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Comparisons", path: "/compare" },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "Comparisons", path: "/compare" }]}
        title="One comparison, written all the way through."
        lead="These are guides. Each one follows a single comparison until you can see how the two sides work, and where they come apart."
      />
      <div className="home-rule" />
      <section className="section u-p-40-hero home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Guides</h2>
          </div>
          <div className="grid-3 u-p-0 blog-cards">
            {comparisons.map((item) => (
              <ArticleCard
                key={item.slug}
                href={`/compare/${item.slug}`}
                title={item.left && item.right ? `${item.left} vs ${item.right}` : item.title}
                description={item.verdict || item.description}
                category="Comparison"
              />
            ))}
          </div>
        </div>
      </section>
      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
