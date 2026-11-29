import CloseCta from "@/components/CloseCta";
import FeaturedWork from "@/components/FeaturedWork";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import TestimonialsSection from "@/components/TestimonialsSection";
import type { LandingPage, LinkItem } from "@/data/landing-types";
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqPageSchema,
  serviceSchema,
} from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export function landingMetadata(page: LandingPage): Metadata {
  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
    keywords: page.keywords,
  });
}

function ModuleList({ items }: { items: LinkItem[] }) {
  return (
    <ul className="os-module-list landing-module-list" role="list">
      {items.map((item) =>
        item.href ? (
          <li key={item.label}>
            <Link href={item.href} className="os-module-link">
              {item.label}
            </Link>
          </li>
        ) : (
          <li key={item.label}>
            <span className="os-module-link is-static">{item.label}</span>
          </li>
        )
      )}
    </ul>
  );
}

function Panel({
  title,
  bar,
  children,
}: {
  title: string;
  bar?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">{title}</h2>
        </div>
        <div className="wrapper-blue u-scroll-none">
          {bar ? (
            <div className="wrapper-blue-header u-p-20-around">
              <div className="wrapper-header u-mb-0">
                <p className="text-paragraph u-extra-bold u-text-white u-mb-0">{bar}</p>
              </div>
            </div>
          ) : null}
          <div className="u-p-20-around">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function InlineCta({ text }: { text: string }) {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="landing-cta">
          <p className="landing-cta-text">{text}</p>
          <div className="landing-cta-buttons">
            <Link href="/book-a-call" className="btn w-button">
              Set Up a 15 Min Call
            </Link>
            <Link href="/audit" className="btn white w-button">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LandingPageView({
  page,
  children,
}: {
  page: LandingPage;
  children?: React.ReactNode;
}) {
  const jsonLd = [
    serviceSchema({
      name: page.serviceName,
      description: page.description,
      path: page.path,
      serviceType: page.serviceType,
      audience: page.audience,
      areaServed: page.areaServed,
    }),
    breadcrumbSchema(page.crumbs),
    faqPageSchema(page.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero crumbs={page.crumbs} title={page.h1} lead={page.lead} />
      <div className="home-rule" />

      <Panel title="The Short Answer" bar={page.question}>
        <p className="text-paragraph landing-answer u-mb-0">{page.answer}</p>
      </Panel>

      {page.problems && page.problems.length > 0 ? (
        <Panel title={page.problemsTitle ?? "Sound Familiar?"}>
          <ul className="sound-familiar-list" role="list">
            {page.problems.map((problem) => (
              <li key={problem}>
                <p className="text-paragraph u-mb-0">{problem}</p>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}

      <Panel title={page.valueTitle}>
        <div className="landing-grid">
          {page.values.map((value) => (
            <div key={value.title} className="landing-grid-card">
              <h3 className="text-paragraph u-extra-bold u-mb-1">{value.title}</h3>
              <p className="text-paragraph u-text-gray u-mb-0">{value.body}</p>
            </div>
          ))}
        </div>
      </Panel>

      {page.included && page.included.length > 0 ? (
        <Panel title={page.includedTitle ?? "What's Included"}>
          <ModuleList items={page.included} />
        </Panel>
      ) : null}

      {children}

      <InlineCta text="Not sure where to start? Book 15 minutes with us. We'll tell you what we'd build first, and what you can skip." />

      {page.proof && page.proof.length > 0 ? (
        <FeaturedWork heading="Work Like This" slugs={page.proof} />
      ) : null}

      <TestimonialsSection businessOnly />

      <Panel title="Questions Owners Ask">
        <ul className="sound-familiar-list landing-faq" role="list">
          {page.faqs.map((faq) => (
            <li key={faq.q}>
              <h3 className="text-paragraph u-extra-bold u-mb-1">{faq.q}</h3>
              <p className="text-paragraph u-text-gray u-mb-0">{faq.a}</p>
            </li>
          ))}
        </ul>
      </Panel>

      {page.related ? (
        <Panel title={page.related.title}>
          <ModuleList items={page.related.items} />
        </Panel>
      ) : null}

      <div className="home-rule" />
      <CloseCta headline={page.cta} />
    </>
  );
}
