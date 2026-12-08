import { Link } from "react-router-dom";
import useReveal from "../hooks/useReveal";

function Project({ label, projectItems, showDetailLabel, title }) {
  const [sectionRef, isRevealed] = useReveal();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`reveal-section mx-auto max-w-6xl px-6 py-24 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="section-kicker">{label}</p>
          <h2 className="section-title">{title}</h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projectItems.map((project, index) => (
          <article key={project.slug} className="project-card flex flex-col">
            {project.image && (
              <Link
                to={`/projects/${project.slug}`}
                className="project-image-wrap mb-3.5 block"
                aria-label={`${showDetailLabel}: ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="project-image"
                />
              </Link>
            )}

            <div className="mb-2 flex items-start justify-between gap-3">
              <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-(--accent)">
                {project.type}
              </span>
              <span className="text-xs text-(--muted)">0{index + 1}</span>
            </div>

            <h3 className="mb-1.5 text-base font-bold leading-snug">
              {project.name}
            </h3>
            <p className="flex-1 text-[0.82rem] leading-[1.55] text-(--muted)">
              {project.description}
            </p>

            <div className="mt-4 flex items-center pt-1">
              <Link
                to={`/projects/${project.slug}`}
                className="project-detail-btn"
              >
                {showDetailLabel} <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Project;
