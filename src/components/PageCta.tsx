import Link from "next/link";

type PageCtaProps = {
  headline: string;
  emailOnly?: boolean;
};

export default function PageCta({ headline, emailOnly = false }: PageCtaProps) {
  return (
    <section className="section u-p-40-hero">
      <div className="container">
        <img
          loading="lazy"
          src="/images/Group-47609-1.svg"
          alt=""
          className="iimage-reviews u-text-center"
        />
        <h1 className="h1 u-text-center u-mt-2">
          <strong className="bold-text">{headline}</strong>
        </h1>
        <div className="wrapper-buttons u-mt-2 u-text-center">
          {emailOnly ? (
            <a
              href="mailto:milton@Blurrdstudio.com?subject=Question%20for%20BLURRD%20studio"
              className="btn w-button"
            >
              Send Us An Email
            </a>
          ) : (
            <>
              <Link href="/book-a-call" className="btn u-mr-2 w-button">
                Start a Project
              </Link>
              <Link href="/audit" className="btn white w-button">
                Get a Free Audit
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
