import CloseCta from "@/components/CloseCta";
import ComparisonChart from "@/components/ComparisonChart";
import FeaturedWork from "@/components/FeaturedWork";
import HomeFeaturedFaqs from "@/components/HomeFeaturedFaqs";
import HomepageHero from "@/components/HomepageHero";
import JsonLd from "@/components/JsonLd";
import StudioStats from "@/components/StudioStats";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhatWeBuild from "@/components/WhatWeBuild";
import { buildPageMetadata, localBusinessSchema } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
  title: "BLURRD Studio | Brand, Website & Operating Systems for Service Businesses",
  description:
    "BLURRD builds brands, websites, and custom operating systems for service, construction, and logistics companies. Start with a free website audit.",
  path: "/",
});

const jsonLd = [localBusinessSchema()];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomepageHero />
      <div className="home-rule" />
      <WhatWeBuild />
      <div className="home-rule" />
      <StudioStats />
      <div className="home-rule" />
      <div id="work">
        <FeaturedWork />
      </div>
      <div className="home-rule" />
      <ComparisonChart />
      <div className="home-rule" />
      <TestimonialsSection businessOnly />
      <div className="home-rule" />
      <TeamSection />
      <div className="home-rule" />
      <HomeFeaturedFaqs />
      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
