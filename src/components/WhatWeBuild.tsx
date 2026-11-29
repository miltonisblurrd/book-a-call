import Link from "next/link";
import { OS_MODULE_LINKS, osModuleHref } from "@/data/operating-systems";


const OFFERS = [
  {
    title: "Branding",
    href: "/services/branding",
    body: "We build complete brand identities; logo, color systems, typography, and visual language that stays consistent everywhere, all handed off through a clean brand portal your whole team can access instantly.",
  },
  {
    title: "Website/Landing Pages",
    href: "/services/websites",
    body: "Custom websites built in Framer, Webflow, or Next.js depending on what your product needs. Every animation, visual, and line of code is built from scratch for your brand, no templates, no shortcuts.",
  },
  {
    title: "Operating Systems",
    href: "/services/operating-systems",
    body: "We take the software your office and crew use from research and flows to pixel-perfect Figma, then into production. Simple for the people using it, clean to build, and written by senior developers. No AI slop.",
    modules: OS_MODULE_LINKS,
  },
] as const;

export default function WhatWeBuild() {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">Services We Offer</h2>
        </div>
        <div className="wrapper-blue u-scroll-none">
          <div className="wrapper-blue-header u-p-20-around">
            <div className="wrapper-header u-mb-0">
              <p className="text-paragraph u-extra-bold u-text-white u-mb-0">
                Branding, websites, and operating systems for companies
                <br />
                where quality work is non-negotiable.
              </p>
            </div>
          </div>
          <div className="u-p-20-around">
            <div className="grid-3 what-we-build-grid what-we-build-grid-split">
              {OFFERS.map((offer) => (
                <div
                  key={offer.title}
                  className={
                    "modules" in offer
                      ? "what-we-build-card what-we-build-card-wide"
                      : "what-we-build-card"
                  }
                >
                  <Link href={offer.href} className="text-paragraph u-extra-bold u-mb-1 what-we-build-title">{offer.title}</Link>
                  <p className="text-paragraph u-text-gray">{offer.body}</p>
                  {"modules" in offer && offer.modules ? (
                    <>
                      <ul className="os-module-list" role="list">
                        {offer.modules.map((module) => (
                          <li key={module.slug}>
                            <Link href={osModuleHref(module.slug)} className="os-module-link">
                              {module.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
