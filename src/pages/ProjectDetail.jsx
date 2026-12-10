import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProjectDetail({
  backLabel,
  featuresLabel,
  isKhmer,
  liveDemoLabel,
  overviewLabel,
  projectItems,
  sourceLabel,
  techLabel,
}) {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = projectItems.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const handleBackToProjects = () => {
    navigate("/#projects");
  };

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="panel space-y-6">
          <p className="section-kicker">404</p>
          <h1 className="text-2xl font-bold md:text-4xl">
            {isKhmer ? "រកមិនឃើញគម្រោងនេះទេ" : "Project not found"}
          </h1>
          <p className="text-base text-(--muted)">
            {isKhmer
              ? "គម្រោងដែលអ្នកកំពុងស្វែងរកប្រហែលជាត្រូវបានផ្លាស់ប្តូរ ឬមិនមានទិន្នន័យទេ។"
              : "The project you are looking for does not exist or may have been moved."}
          </p>
          <div>
            <button
              type="button"
              onClick={handleBackToProjects}
              className="button-primary cursor-pointer border-0"
            >
              {backLabel}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
      <button
        type="button"
        onClick={handleBackToProjects}
        className="project-back-btn mb-8"
      >
        <span aria-hidden="true">&lt;-</span> {backLabel}
      </button>

      <div className="panel space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="section-kicker">{project.type}</p>
            <h1 className="text-2xl font-extrabold tracking-tight md:text-2xl">
              {project.name}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
            {project.year && (
              <span className="project-meta-pill">{project.year}</span>
            )}
            {project.role && (
              <span className="project-meta-pill">{project.role}</span>
            )}
          </div>
        </div>

        {project.image && (
          <div className="project-detail-image-wrap">
            <img
              src={project.image}
              alt={project.name}
              className="project-detail-image"
            />
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div>
              <h2 className="mb-3 text-lg font-bold text-(--text)">
                {overviewLabel}
              </h2>
              <p className="text-base leading-8 text-(--muted)">
                {project.overview || project.description}
              </p>
            </div>

            {project.features?.length > 0 && (
              <div>
                <h2 className="mb-3 text-lg font-bold text-(--text)">
                  {featuresLabel}
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="project-feature-item">
                      <span className="project-feature-dot" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            {project.techStack?.length > 0 && (
              <div className="project-detail-box">
                <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-(--accent)">
                  {techLabel}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="education-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(project.link || project.sourceCode) && (
              <div className="project-detail-box flex flex-col gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="button-primary text-center"
                  >
                    {liveDemoLabel}
                  </a>
                )}
                {project.sourceCode && (
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary text-center text-(--text)"
                  >
                    {sourceLabel}
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetail;
