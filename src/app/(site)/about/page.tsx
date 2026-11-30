import CloseCta from "@/components/CloseCta";
import ComparisonChart from "@/components/ComparisonChart";
import JsonLd from "@/components/JsonLd";
import { InlineCta } from "@/components/LandingPageView";
import PageHero from "@/components/PageHero";
import StudioStats from "@/components/StudioStats";
import TeamSection from "@/components/TeamSection";
import { breadcrumbSchema, buildPageMetadata, ORGANIZATION_ID, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = buildPageMetadata({
  title: "About BLURRD Studio | Senior Brand, Web & Software Team Since 2016",
  description:
    "BLURRD Studio is a senior brand, web, and software team based in Las Vegas. Since 2016 we've built for Rakuten, MGM Resorts, ShipNetwork, Inspired Closets, and How Much HVAC.",
  path: "/about",
  keywords: ["BLURRD Studio", "about BLURRD", "Milton Amaya", "Las Vegas design studio"],
});

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl("/about"),
    name: "About BLURRD Studio",
    about: { "@id": ORGANIZATION_ID },
  },
  breadcrumbSchema([{ name: "About", path: "/about" }]),
];

const BELIEFS = [
  {
    title: "Question the request",
    body: "Inspired Closets asked for an AI dashboard. Once we understood the business, we saw the dashboard wouldn't fix the real problem, the disconnected systems behind it. So we said so, and built the operating system instead.",
  },
  {
    title: "Build for the people using it",
    body: "Owners, office managers, designers, installers, and customers each need different things. We design every screen around the person holding the phone.",
  },
  {
    title: "Senior people only",
    body: "No juniors learning on your project and no handoffs to a team you never met. The people on the call are the people doing the work.",
  },
  {
    title: "One team, start to finish",
    body: "The brand, the website, and the software come from the same team, so they look and work like one company.",
  },
];

const INDUSTRIES = [
  { label: "Closet companies", href: "/industries/closets" },
  { label: "HVAC", href: "/industries/hvac" },
  { label: "Plumbing", href: "/industries/plumbing" },
  { label: "Construction", href: "/industries/construction" },
  { label: "Logistics", href: "/industries/logistics" },
  { label: "eCommerce", href: "/industries/ecommerce" },
  { label: "Social Media", href: "/industries/social-media" },
  { label: "Blockchain/Web3", href: "/industries/blockchain" },
  { label: "Startups", href: "/industries/startups" },
  { label: "SaaS", href: "/industries/saas" },
  { label: "Non-Profit", href: "/industries/nonprofit" },
  { label: "Marketplace", href: "/industries/marketplace" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        title="A small senior team that builds the whole thing."
        lead="Since 2016, we've built brands, websites, and software for Rakuten, MGM Resorts, ShipNetwork, Inspired Closets, and How Much HVAC."
      />
      <div className="home-rule" />
      <StudioStats />
      <div className="home-rule" />
      <TeamSection />
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">What We Believe</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <div className="landing-grid">
                {BELIEFS.map((belief) => (
                  <div key={belief.title} className="landing-grid-card">
                    <h3 className="text-paragraph u-extra-bold u-mb-1">{belief.title}</h3>
                    <p className="text-paragraph u-text-gray u-mb-0">{belief.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Who We Work With</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="wrapper-blue-header u-p-20-around">
              <div className="wrapper-header u-mb-0">
                <p className="text-paragraph u-extra-bold u-text-white u-mb-0">
                  Established companies with an office, a crew, and too many spreadsheets.
                </p>
              </div>
            </div>
            <div className="u-p-20-around">
              <ul className="os-module-list landing-module-list" role="list">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.href}>
                    <Link href={industry.href} className="os-module-link">
                      {industry.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <InlineCta text="Want to meet the team? Book 15 minutes with the people who'd actually work on your project." />
      <ComparisonChart />
      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
