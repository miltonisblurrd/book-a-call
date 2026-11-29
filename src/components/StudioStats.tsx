const STATS = [
  { value: "80+", label: "Completed projects" },
  { value: "100%", label: "Senior talent only, on every project" },
  { value: "10+", label: "Years building for industry leaders" },
  { value: "3", label: "People on the work. All senior." },
] as const;

export default function StudioStats() {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="studio-stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="studio-stat">
              <p className="studio-stat-value">{stat.value}</p>
              <p className="studio-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
