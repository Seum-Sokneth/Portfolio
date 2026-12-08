import useReveal from "../hooks/useReveal";

function Education({ educationItems, isKhmer, label, title }) {
  const [sectionRef, isRevealed] = useReveal();

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`reveal-section mx-auto max-w-6xl px-6 py-14 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div className="mb-7 max-w-2xl">
        <p className="section-kicker">{label}</p>
        <h2 className="section-title text-xl md:text-2xl">{title}</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {educationItems.map((item, index) => (
          <article
            key={`${item.school}-${item.period}`}
            className="education-card flex h-full flex-col"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="education-step">
                  {isKhmer ? `កម្រិត 0${index + 1}` : `0${index + 1}`}
                </span>
                <h3 className="education-title">{item.school}</h3>
                <p className="education-degree">{item.degree}</p>
              </div>

              <span
                className={`education-status shrink-0 ${item.isActive ? "is-active" : "is-done"}`}
              >
                <span aria-hidden="true" />
                {item.status}
              </span>
            </div>

            {item.description && (
              <p className="education-description">{item.description}</p>
            )}

            {item.highlights?.length > 0 && (
              <div
                className="education-highlights"
                aria-label={isKhmer ? "មុខវិជ្ជាស្នូល" : "Key focus areas"}
              >
                {item.highlights.map((tag) => (
                  <span key={tag} className="education-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="education-meta mt-auto pt-3">
              <span>{item.period}</span>
              <span>{item.location}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;
