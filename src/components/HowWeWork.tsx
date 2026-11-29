import Link from "next/link";

const STEPS = [
  {
    number: "01",
    title: "Free audit or intro call",
    body: "Submit your site for a free audit, or book 15 minutes and walk us through how a job moves through your business.",
  },
  {
    number: "02",
    title: "Operations Walkthrough",
    body: "We map your leads, schedule, crews, inventory, payments, and the tools that don't talk to each other. You keep a written plan. The $1,500–$2,500 fee is credited toward your system build.",
  },
  {
    number: "03",
    title: "Proposal",
    body: "A clear scope, timeline, and price. Start with one piece: brand, website, or the first part of the system.",
  },
  {
    number: "04",
    title: "Build and launch",
    body: "Weekly updates from Des, your project manager. Design and engineering move in parallel.",
  },
  {
    number: "05",
    title: "We stay on",
    body: "Support and new features as the business grows, from the same team that built it.",
  },
] as const;

type HowWeWorkProps = {
  showAuditLink?: boolean;
};

export default function HowWeWork({ showAuditLink = true }: HowWeWorkProps) {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">How we work</h2>
        </div>
        <div className="wrapper-blue">
          <div className="wrapper-blue-header u-p-20-around">
            <div className="wrapper-header u-mb-0">
              <p className="text-paragraph u-extra-bold u-text-white u-mb-0">
                From first contact to a system your crew actually uses
              </p>
            </div>
          </div>
          <div className="u-p-20-around">
            <ol className="how-we-work-list">
              {STEPS.map((step) => (
                <li key={step.number} className="how-we-work-item">
                  <p className="text-paragraph u-extra-bold u-mb-0">
                    {step.number} / {step.title}
                  </p>
                  <p className="text-paragraph u-text-gray u-mb-0">{step.body}</p>
                </li>
              ))}
            </ol>
            {showAuditLink ? (
              <p className="text-paragraph u-text-gray u-mt-2 u-mb-0">
                Brand and website projects often go straight from the call to a
                proposal.{" "}
                <Link href="/audit" className="u-extra-bold">
                  Start with a free audit →
                </Link>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
