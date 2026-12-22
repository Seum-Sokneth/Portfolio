import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal";

function Education({ educationItems, isKhmer, label, title }) {
  const [sectionRef, isRevealed] = useReveal();
  const timelineRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const timeline = timelineRef.current;
      if (!timeline) return;
      const bounds = timeline.getBoundingClientRect();
      const travel = bounds.height - window.innerHeight * 0.55;
      const walked = window.innerHeight * 0.3 - bounds.top;
      setProgress(
        travel > 0 ? Math.max(0, Math.min(100, (walked / travel) * 100)) : 100,
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`reveal-section mx-auto max-w-6xl px-6 py-24 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div ref={timelineRef}>
        <div
          className="about-story-content"
          style={{ "--about-progress": `${progress}%` }}
        >
          <div className="about-scroll-rail" aria-hidden="true">
            <span className="about-scroll-fill" />
            <span className="about-scroll-dot" />
          </div>

          <div className="about-story-heading">
            <p className="section-kicker">{label}</p>
            <h2 className="section-title">{title}</h2>
          </div>

          <div className="space-y-10">
            {educationItems.map((item, index) => (
            <article
              key={`${item.school}-${item.period}`}
              className="border-b border-(--line) pb-8 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="education-step">
                    {isKhmer ? `កម្រិត 0${index + 1}` : `0${index + 1}`} ·{" "}
                    {item.period}
                  </span>
                  <h3 className="education-title mt-1">{item.school}</h3>
                  <p className="education-degree">{item.degree}</p>
                  {item.location && (
                    <p className="mt-1 text-xs text-(--muted)">
                      {item.location}
                    </p>
                  )}
                </div>

                <span
                  className={`education-status shrink-0 ${item.isActive ? "is-active" : "is-done"}`}
                >
                  <span aria-hidden="true" />
                  {item.status}
                </span>
              </div>

              {item.description && (
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-7 text-(--muted)">
                  {item.description}
                </p>
              )}

              {item.highlights?.length > 0 && (
                <div
                  className="education-highlights mt-4"
                  aria-label={isKhmer ? "មុខវិជ្ជាស្នូល" : "Key focus areas"}
                >
                  {item.highlights.map((tag) => (
                    <span key={tag} className="education-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
