import CloseCta from "@/components/CloseCta";
import FeaturedWork from "@/components/FeaturedWork";
import { InlineCta } from "@/components/LandingPageView";
import PageHero from "@/components/PageHero";
import type { ProjectSlug } from "@/data/projects";
import { sectionId, type CaseStudyBlock, type FullCaseStudy } from "@/lib/full-case-studies";

function Block({ block }: { block: CaseStudyBlock }) {
  switch (block.type) {
    case "h3":
      return <h3 className="cs-h3">{block.text}</h3>;
    case "p":
      return <p className="cs-p">{block.text}</p>;
    case "img":
      return (
        <figure className="cs-media">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.alt ? <figcaption>{block.alt}</figcaption> : null}
        </figure>
      );
    case "video":
      return (
        <figure className="cs-media">
          <video src={block.src} autoPlay muted loop playsInline preload="metadata" />
        </figure>
      );
  }
}

export default function FullCaseStudyView({ cs }: { cs: FullCaseStudy }) {
  const others = (["inspired-closets", "how-much", "shipnetwork", "symphny"] as ProjectSlug[]).filter(
    (slug) => slug !== cs.slug
  );
  const midpoint = Math.ceil(cs.sections.length / 2);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Work", path: "/#work" },
          { name: cs.client, path: `/case-studies/${cs.slug}` },
        ]}
        title={cs.headline}
        lead={cs.subhead}
        primary={{ label: "Start a Similar Project", href: "/book-a-call" }}
        secondary={{ label: "See More Work", href: "/#work" }}
      />

      <section className="section u-pt-0 home-band">
        <div className="container home">
          <div className="wrapper-orange">
            <h2 className="h2">{cs.eyebrow}</h2>
          </div>
          <div className="wrapper-blue u-scroll-none">
            <dl className="cs-facts u-p-20-around">
              <div>
                <dt>Role in this project</dt>
                <dd>{cs.role}</dd>
              </div>
              <div>
                <dt>Tech stack</dt>
                <dd>{cs.stack}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  {cs.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label} ↗
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
          <div className="cs-gallery" aria-label={`${cs.client} project images`}>
            <div className="cs-gallery-track">
              {[...cs.gallery, ...cs.gallery].map((image, index) => (
                <img
                  key={`${image.src}-${index}`}
                  src={image.src}
                  alt={index < cs.gallery.length ? image.alt : ""}
                  aria-hidden={index >= cs.gallery.length}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container home cs-layout">
        <nav className="cs-toc" aria-label="Contents">
          <p className="cs-toc-title">Contents</p>
          <ol role="list">
            {cs.sections.map((section) => (
              <li key={section.label}>
                <a href={`#${sectionId(section.label)}`}>{section.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="cs-body">
          {cs.sections.map((section, index) => (
            <div key={section.label}>
              <section id={sectionId(section.label)} className="cs-section">
                <div className="wrapper-orange">
                  <p className="h2">{section.label}</p>
                </div>
                <div className="wrapper-blue u-scroll-none">
                  <div className="u-p-20-around">
                    {section.heading ? <h2 className="cs-h2">{section.heading}</h2> : null}
                    {section.blocks.map((block, blockIndex) => (
                      <Block key={blockIndex} block={block} />
                    ))}
                  </div>
                </div>
              </section>
              {index === midpoint - 1 ? (
                <div className="cs-inline-cta">
                  <InlineCta text={`Want something like this for your business? We'll walk you through how we built ${cs.client}'s project in a 15 minute call.`} />
                </div>
              ) : null}
            </div>
          ))}
        </article>
      </div>

      <FeaturedWork heading="More Case Studies" slugs={others} />
      <div className="home-rule" />
      <CloseCta />
    </>
  );
}
