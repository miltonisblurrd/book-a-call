import Link from "next/link";

const LOGOS = [
  { src: "/images/clients/rakuten.png", alt: "Rakuten" },
  { src: "/images/clients/mgm.png", alt: "MGM Resorts" },
  { src: "/images/clients/inspired-closets.png", alt: "Inspired Closets" },
  { src: "/images/clients/how-much.png", alt: "How Much" },
  { src: "/images/clients/firstmile.png", alt: "FirstMile" },
  { src: "/images/clients/glass-cactus.png", alt: "Glass Cactus Marketing" },
  { src: "/images/clients/elk.png", alt: "Elk", mark: true },
  { src: "/images/clients/shipnetwork.png", alt: "ShipNetwork" },
  { src: "/images/clients/symphny.png", alt: "Symphny", mark: true },
  { src: "/images/clients/stjustus.png", alt: "Stjustus's" },
  { src: "/images/clients/dubmans.png", alt: "Dubmans", mark: true },
  { src: "/images/clients/stronghold.png", alt: "Stronghold HVAC" },
  { src: "/images/clients/ww.png", alt: "WW", mark: true },
  { src: "/images/clients/kidz.png", alt: "Kidz", mark: true },
  { src: "/images/clients/prcl.png", alt: "PRCL World", mark: true },
  { src: "/images/clients/w-mark.png", alt: "W", mark: true },
  { src: "/images/clients/play-girls.png", alt: "Play Girls Club", mark: true },
  { src: "/images/clients/sour-apple.png", alt: "Sour Apple Agency", mark: true },
  { src: "/images/clients/lifted.png", alt: "Lifted", mark: true },
  { src: "/images/clients/freedom.png", alt: "Freedom", mark: true },
] as const;

export default function HomepageHero() {
  return (
    <section className="section u-p-40-hero home-band">
      <div className="container home home-hero-block">
        <a
          href="https://www.google.com/search?q=blurrd+studio"
          target="_blank"
          rel="noopener noreferrer"
          className="link-gmb w-inline-block"
        >
          <img
            src="/images/Group-47609-1.svg"
            loading="lazy"
            alt="Google reviews"
            className="iimage-reviews u-text-center"
          />
        </a>
        <p className="availability-pill">
          <span className="availability-dot" aria-hidden="true" />
          Accepting 2 more projects for Q4 2026
        </p>
        <h1 className="h1 home-hero u-text-center">
          <strong className="bold-text">
            A Brand, Web, and Software Studio.
          </strong>
        </h1>
        <p className="text-paragraph u-text-gray home-hero-lead">
          One team for the brand and website customers see, and
          <br />
          the software the office and crew use every day.
        </p>
        <div className="wrapper-buttons u-mt-2 u-text-center">
          <Link href="/book-a-call" className="btn u-mr-2 w-button">
            Start a Project
          </Link>
          <a href="#work" className="btn white w-button">
            See Our Work
          </a>
        </div>
        <p className="client-logo-label">
          Trusted by Fortune 500 companies and Industry Leaders
        </p>
        <div className="client-logo-row">
          {LOGOS.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className={"mark" in logo ? "is-mark" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
