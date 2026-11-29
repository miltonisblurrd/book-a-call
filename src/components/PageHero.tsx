import Link from "next/link";

type Crumb = { name: string; path: string };

type PageHeroProps = {
  crumbs?: Crumb[];
  title: string;
  lead: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
};

export default function PageHero({
  crumbs,
  title,
  lead,
  primary = { label: "Start a Project", href: "/book-a-call" },
  secondary = { label: "Get a Free Audit", href: "/audit" },
}: PageHeroProps) {
  return (
    <section className="section u-p-40-hero home-band">
      <div className="container home home-hero-block">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="page-hero-crumbs">
            <Link href="/">Home</Link>
            {crumbs.map((crumb, index) => (
              <span key={crumb.path}>
                <span aria-hidden="true"> / </span>
                {index === crumbs.length - 1 ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path}>{crumb.name}</Link>
                )}
              </span>
            ))}
          </nav>
        ) : null}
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
        <h1 className="h1 home-hero page-hero-title u-text-center">
          <strong className="bold-text">{title}</strong>
        </h1>
        <p className="text-paragraph u-text-gray home-hero-lead page-hero-lead">
          {lead}
        </p>
        <div className="wrapper-buttons u-mt-2 u-text-center">
          <Link href={primary.href} className="btn u-mr-2 w-button">
            {primary.label}
          </Link>
          {secondary ? (
            <Link href={secondary.href} className="btn white w-button">
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
