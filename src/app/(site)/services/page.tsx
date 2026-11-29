import CloseCta from "@/components/CloseCta";
import ComparisonChart from "@/components/ComparisonChart";
import FeaturedWork from "@/components/FeaturedWork";
import JsonLd from "@/components/JsonLd";
import { InlineCta } from "@/components/LandingPageView";
import PageHero from "@/components/PageHero";
import WhatWeBuild from "@/components/WhatWeBuild";
import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const DESCRIPTION =
  "Branding, websites, and custom operating systems for service, construction, and logistics businesses. One senior team for what customers see and what your crew uses.";

export const metadata: Metadata = buildPageMetadata({
  title: "Services: Branding, Websites & Custom Software | BLURRD Studio",
  description: DESCRIPTION,
  path: "/services",
  keywords: [
    "branding and web design agency",
    "custom software for service business",
    "brand website and software studio",
  ],
});

const MORE = [
  {
    label: "Ongoing Support",
    href: "/services/ongoing-support",
    body: "Fixes, updates, and new features from the team that built it.",
  },
  {
    label: "SEO and AI Search",
    href: "/seo",
    body: "Get found on Google and recommended by ChatGPT, Gemini, and Perplexity.",
  },
  {
    label: "Webflow Development",
    href: "/webflow-development",
    body: "Sites your team can update, built with components and CMS.",
  },
  {
    label: "Shopify Development",
    href: "/shopify-development",
    body: "Stores for service companies that sell products or equipment.",
  },
];

const jsonLd = [
  collectionPageSchema({
    name: "BLURRD Studio Services",
    description: DESCRIPTION,
    path: "/services",
    items: [
      { name: "Branding", path: "/services/branding" },
      { name: "Website / Landing Pages", path: "/services/websites" },
      { name: "Operating Systems", path: "/services/operating-systems" },
      ...MORE.map((m) => ({ name: m.label, path: m.href })),
    ],
  }),
  breadcrumbSchema([{ name: "Services", path: "/services" }]),
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        title="Three ways in. Most clients end up with all three."
        lead="Branding, websites, and the operating system behind the business, from one senior team."
      />
      <div className="home-rule" />
      <WhatWeBuild />
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">More Ways We Help</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <ul className="sound-familiar-list" role="list">
                {MORE.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="industry-row-link">
                      <span className="text-paragraph u-extra-bold u-mb-0">{item.label} →</span>
                      <span className="text-paragraph u-text-gray u-mb-0">{item.body}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <InlineCta text="Not sure which one you need first? Book 15 minutes and we'll tell you." />
      <FeaturedWork />
      <ComparisonChart id="pricing" />
      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
