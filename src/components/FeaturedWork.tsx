import Link from "next/link";
import { FEATURED_PROJECTS, PROJECTS, type ProjectSlug } from "@/data/projects";

type FeaturedWorkProps = {
  heading?: string;
  slugs?: ProjectSlug[];
};

export default function FeaturedWork({
  heading = "Project Spotlight",
  slugs = FEATURED_PROJECTS,
}: FeaturedWorkProps) {
  const projects = slugs.map((slug) => PROJECTS[slug]);

  return (
    <section className="section u-pt-0 home-band">
      <div className="container home">
        <div className="wrapper-orange">
          <h2 className="h2">{heading}</h2>
        </div>
        <div className="project-spotlight">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className={
                index % 2 === 1
                  ? "project-spotlight-card project-spotlight-card-flip"
                  : "project-spotlight-card"
              }
            >
              <div
                className={
                  project.image.endsWith(".mp4")
                    ? `project-spotlight-media ${
                        project.image.includes("shipnetwork")
                          ? "is-video-frame-ship"
                          : "is-video-frame"
                      }`
                    : "project-spotlight-media"
                }
              >
                {project.image.endsWith(".mp4") ? (
                  <video
                    src={project.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={`${project.name} project`}
                  />
                ) : (
                  <img src={project.image} alt={`${project.name} project`} loading="lazy" />
                )}
              </div>
              <div className="project-spotlight-copy">
                <h3 className="project-spotlight-title">{project.name}</h3>
                <p className="project-spotlight-outcome">{project.outcome}</p>
                <ul className="project-spotlight-tags" role="list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link href={project.href} className="project-spotlight-link">
                  See case study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
