import Link from "next/link";
import OutgrewHeadline from "@/components/OutgrewHeadline";

type CloseCtaProps = {
  headline?: string;
  body?: string;
};

export default function CloseCta({
  headline = "Your business outgrew the spreadsheet.",
  body = "Meet your project manager, work with the designers, and\nsee how we work before a full project starts.\n\nIf it's the right fit, we move into the project. If not,\nyou still walk away knowing what working together looks like.",
}: CloseCtaProps) {
  return (
    <section className="section u-p-40-hero home-band">
      <div className="container home">
        <img
          loading="lazy"
          src="/images/Group-47609-1.svg"
          alt=""
          className="iimage-reviews u-text-center"
        />
        <h2 className="h1 u-text-center u-mt-2">
          {headline === "Your business outgrew the spreadsheet." ? (
            <OutgrewHeadline />
          ) : (
            <strong className="bold-text">{headline}</strong>
          )}
        </h2>
        {body.split("\n\n").map((paragraph) => (
          <p
            key={paragraph}
            className="text-paragraph u-text-gray u-text-center u-margin-19"
          >
            {paragraph.split("\n").map((line, index) => (
              <span key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </p>
        ))}
        <div className="wrapper-buttons u-mt-2 u-text-center">
          <Link href="/book-a-call" className="btn u-mr-2 w-button">
            Set Up a 15 Min Call
          </Link>
          <Link href="/audit" className="btn white w-button">
            Get a Free Audit
          </Link>
        </div>
      </div>
    </section>
  );
}
