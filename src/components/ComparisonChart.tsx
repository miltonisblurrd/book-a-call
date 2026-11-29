const ROWS = [
  {
    label: "Investment",
    blurrd: "Projects start at $7,500",
    inHouse: "$100K+ a year in salary and benefits",
    other: "Low rate, but rework adds up",
  },
  {
    label: "Time to Start",
    blurrd: "Within two weeks",
    inHouse: "Months to hire and onboard",
    other: "Weeks to find the right one",
  },
  {
    label: "Talent Quality",
    blurrd: "Senior talent only, on every project",
    inHouse: "One person's skill set",
    other: "Varies a lot",
  },
  {
    label: "Scalability",
    blurrd: "Brand, website, and the software the office and crew use",
    inHouse: "Every new skill means a new hire",
    other: "One skill each",
  },
  {
    label: "Speed to Delivery",
    blurrd: "Design and engineering move in parallel",
    inHouse: "One task at a time",
    other: "Squeezed around other clients",
  },
  {
    label: "Collaboration",
    blurrd: "A project manager and the founder, on the work",
    inHouse: "You manage them",
    other: "You manage each person",
  },
  {
    label: "Transparency",
    blurrd: "Weekly updates from Des, your project manager",
    inHouse: "Depends on the person",
    other: "Updates when they're free",
  },
  {
    label: "Risk Level",
    blurrd: "Free audit first. Walkthrough fee credited to the system build",
    inHouse: "A full-time salary to undo",
    other: "Quality is a gamble",
  },
] as const;

type ComparisonChartProps = {
  id?: string;
};

export default function ComparisonChart({
  id = "compare",
}: ComparisonChartProps) {
  return (
    <section id={id} className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">How we compare</h2>
        </div>
        <div className="wrapper-blue u-scroll-none">
          <div className="wrapper-blue-header u-p-20-around">
            <div className="wrapper-header u-mb-0">
              <p className="text-paragraph u-extra-bold u-text-white u-mb-0">
                BLURRD Studio vs hiring in-house vs a typical freelancer or agency
              </p>
            </div>
          </div>
          <div className="u-p-20-around comparison-chart-wrap">
            <table className="comparison-chart">
              <thead>
                <tr>
                  <th scope="col" className="comparison-chart-label">
                    <span className="u-sr-only">Factor</span>
                  </th>
                  <th scope="col">BLURRD</th>
                  <th scope="col">In-house hire</th>
                  <th scope="col">Freelancer or typical agency</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td className="comparison-chart-blurrd">{row.blurrd}</td>
                    <td>{row.inHouse}</td>
                    <td>{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
