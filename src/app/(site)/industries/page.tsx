import CloseCta from "@/components/CloseCta";
import FeaturedWork from "@/components/FeaturedWork";
import JsonLd from "@/components/JsonLd";
import { InlineCta } from "@/components/LandingPageView";
import PageHero from "@/components/PageHero";
import { INDUSTRIES, INDUSTRY_SLUGS } from "@/data/industries";
import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const DESCRIPTION =
  "Branding, websites, and custom software for field-service companies, product brands, startups, SaaS, non-profits, and marketplaces.";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve: Field Service, Construction & Logistics | BLURRD",
  description: DESCRIPTION,
  path: "/industries",
  keywords: [
    "software for field service businesses",
    "branding for contractors",
    "websites for home service companies",
    "logistics branding agency",
  ],
});

const industries = INDUSTRY_SLUGS.map((slug) => ({ slug, ...INDUSTRIES[slug] }));

const jsonLd = [
  collectionPageSchema({
    name: "Industries BLURRD Studio Serves",
    description: DESCRIPTION,
    path: "/industries",
    items: industries.map((i) => ({ name: i.serviceName, path: i.path })),
  }),
  breadcrumbSchema([{ name: "Industries", path: "/industries" }]),
];

const NAMES: Record<string, string> = {
  closets: "Closet Companies",
  hvac: "HVAC",
  plumbing: "Plumbing",
  construction: "Construction",
  logistics: "Logistics",
  ecommerce: "eCommerce",
  "social-media": "Social Media",
  blockchain: "Blockchain/Web3",
  startups: "Startups",
  saas: "SaaS",
  nonprofit: "Non-Profit",
  marketplace: "Marketplace",
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        title="Built for businesses with crews in the field."
        lead="Field-service companies, product brands, startups, SaaS, non-profits, and marketplaces. The brand customers see, and the product or tools the team uses."
      />
      <div className="home-rule" />
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Who We Work With</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <ul className="sound-familiar-list" role="list">
                {industries.map((industry) => (
                  <li key={industry.slug}>
                    <Link href={industry.path} className="industry-row-link">
                      <span className="text-paragraph u-extra-bold u-mb-0">
                        {NAMES[industry.slug]} →
                      </span>
                      <span className="text-paragraph u-text-gray u-mb-0">
                        {industry.card}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <InlineCta text="Don't see your industry? If your business has an office, a crew, and too many spreadsheets, we should talk." />
      <FeaturedWork heading="Work in These Industries" slugs={["inspired-closets", "how-much", "shipnetwork"]} />
      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
