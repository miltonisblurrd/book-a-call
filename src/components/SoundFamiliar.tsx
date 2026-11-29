const LINES = [
  "Leads come in from five places and nobody knows which ones close.",
  "The schedule lives on a whiteboard and in someone's head.",
  "Your crew prints job packets every morning.",
  "Your website looks like the company you were ten years ago.",
] as const;

export default function SoundFamiliar() {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">Sound familiar?</h2>
        </div>
        <div className="wrapper-blue">
          <div className="wrapper-blue-header u-p-20-around">
            <div className="wrapper-header u-mb-0">
              <p className="text-paragraph u-extra-bold u-text-white u-mb-0">
                Signs the business has outgrown its tools
              </p>
            </div>
          </div>
          <div className="u-p-20-around">
            <ul className="sound-familiar-list" role="list">
              {LINES.map((line) => (
                <li key={line}>
                  <p className="text-paragraph u-text-gray u-mb-0">{line}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
