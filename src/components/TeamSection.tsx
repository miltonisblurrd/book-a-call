const TEAM = [
  {
    name: "Milton",
    role: "Founder and Product Engineer",
    photo: "/images/IMG_6481.jpg",
  },
  {
    name: "Des",
    role: "Project Manager",
    photo: "/images/des.png",
  },
  {
    name: "Karlo",
    role: "Brand and Logo Design",
    photo: "/images/karlo.png",
  },
  {
    name: "Boston",
    role: "Full Stack Engineer",
    photo: "/images/boston.jpg",
  },
] as const;

export default function TeamSection() {
  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">The team</h2>
        </div>
        <div className="wrapper-blue u-scroll-none">
          <div className="wrapper-blue-header u-p-20-around">
            <div className="wrapper-header u-mb-0">
              <p className="text-paragraph u-extra-bold u-text-white u-mb-0">
                A studio, not a one-person shop
              </p>
            </div>
          </div>
          <div className="u-p-20-around">
            <div className="grid-3 team-grid">
              {TEAM.map((member) => (
                <div key={member.name} className="team-card">
                  <img
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    className="team-card-photo"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-paragraph u-extra-bold u-mb-0">{member.name}</p>
                    <p className="text-paragraph text-size-small u-text-gray u-mb-0">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
