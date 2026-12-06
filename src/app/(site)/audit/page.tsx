import AuditForm from "@/components/AuditForm";
import CloseCta from "@/components/CloseCta";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumbSchema, buildPageMetadata, faqPageSchema, serviceSchema } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Website Audit for Service Businesses (24 Hours) | BLURRD Studio",
  description:
    "Get a free website audit within 24 hours: how your brand reads, what's costing you leads, how you show up on Google and AI search, and where the process breaks after the form.",
  path: "/audit",
  keywords: ["free website audit", "website review for contractors", "SEO audit free", "AI search audit"],
});

const CHECKS = [
  "How the brand reads to a first-time visitor",
  "What's costing you leads on the page",
  "Speed and mobile experience",
  "How you show up on Google",
  "How AI assistants describe you",
  "What happens after someone fills out the form",
];

const FAQS = [
  {
    q: "Is the audit really free?",
    a: "Yes. No call required and no obligation. You get a short written review within 24 hours.",
  },
  {
    q: "What happens after the audit?",
    a: "Nothing, unless you want it to. If it points to a bigger operations problem, we'll invite you to an Operations Walkthrough, a paid plan for your system with the fee credited toward the build.",
  },
];

const jsonLd = [
  serviceSchema({
    name: "Free Website Audit",
    description: "A free 24-hour review of your website's brand, leads, search, and AI visibility.",
    path: "/audit",
    serviceType: "Website audit",
  }),
  breadcrumbSchema([{ name: "Free Website Audit", path: "/audit" }]),
  faqPageSchema(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
];

export default function AuditPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "Free Website Audit", path: "/audit" }]}
        title="Free website audit in 24 hours."
        lead="Send us your site. We send back a short, plain review of what's working, what's costing you leads, and what we'd fix first."
        primary={{ label: "Request Your Audit", href: "#request" }}
        secondary={{ label: "Set Up a 15 Min Call", href: "/book-a-call" }}
      />
      <div className="home-rule" />
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">What We Check</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <ul className="os-module-list landing-module-list" role="list">
                {CHECKS.map((check) => (
                  <li key={check}>
                    <span className="os-module-link is-static">{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">What You Get Back</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <p className="text-paragraph u-text-gray">
                A short written review, usually about a page, within 24 hours. It is a read of the
                site you have, not a score from an SEO tool and not a proposal.
              </p>
              <p className="text-paragraph u-text-gray u-mt-2 u-mb-0">
                You get four things in plain language: how the brand reads to a first-time visitor,
                the specific spots that lose the lead (headline, proof, service area, or the form),
                whether Google and AI assistants can tell what you do and where you work, and where
                the process breaks after someone submits. That last part is who gets the lead, how
                fast, and what the customer sees next.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">{"Who It's For"}</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <p className="text-paragraph u-text-gray">
                Service, construction, and logistics companies whose website is supposed to start a
                job. If the site already does that and you know you need a CRM, a crew portal, or a
                rebuild, skip the audit and book the call.
              </p>
              <p className="text-paragraph u-text-gray u-mt-2 u-mb-0">
                The audit is not a forty-page SEO report, a ranking guarantee, or a redesign. If
                the review points at scheduling, crews, inventory, or payments, we say so. The next
                step is an Operations Walkthrough, and that fee is credited toward the system if
                you build it with us. Plenty of audits stop at the email.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="request" className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Request Your Audit</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <AuditForm />
            </div>
          </div>
        </div>
      </section>
      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">Questions Owners Ask</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <div className="u-p-20-around">
              <ul className="sound-familiar-list landing-faq" role="list">
                {FAQS.map((faq) => (
                  <li key={faq.q}>
                    <h3 className="text-paragraph u-extra-bold u-mb-1">{faq.q}</h3>
                    <p className="text-paragraph u-text-gray u-mb-0">{faq.a}</p>
                  </li>
                ))}
              </ul>
              <p className="text-paragraph u-text-gray u-mt-2 u-mb-0">
                Learn more about{" "}
                <Link href="/services/operating-systems" className="u-extra-bold">
                  the Operations Walkthrough
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="home-rule" />
      <CloseCta
        headline="Already know you need more than a site?"
        body="Book a 15-minute call and walk us through how a job moves through your company."
      />
    </>
  );
}
