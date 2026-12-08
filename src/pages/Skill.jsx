import useReveal from "../hooks/useReveal";

const skillLogos = {
  React:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "React.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  JavaScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  TypeScript:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  HTML5:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "Tailwind CSS":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  Bootstrap:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  "Spring Boot":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  Laravel:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
  MySQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  PostgreSQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  "REST API":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  C: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
  "C++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  GitHub:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  "VS Code":
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  Docker:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  Figma:
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
};

const groupDescriptions = {
  en: {
    frontend:
      "Responsive, accessible interfaces that feel polished on every screen.",
    backend:
      "Reliable APIs, services, and application logic built to scale.",
    database:
      "Clear data structures and dependable application relationships.",
    tools:
      "The tools and workflows that keep delivery moving forward.",
  },
  km: {
    frontend:
      "បង្កើតចំណុចប្រទាក់ដែលឆ្លើយតបល្អ ស្អាត និងងាយប្រើលើគ្រប់អេក្រង់។",
    backend:
      "បង្កើត APIs, សេវាកម្ម និង logic ផ្នែកខាងក្រោយដែលមានស្ថិរភាព។",
    database:
      "រចនាសម្ព័ន្ធទិន្នន័យច្បាស់លាស់ និងការគ្រប់គ្រងទំនាក់ទំនងទិន្នន័យប្រកបដោយស្ថិរភាព។",
    tools:
      "ឧបករណ៍ និងលំហូរការងារដែលជួយឱ្យការអភិវឌ្ឍដំណើរការលឿន។",
  },
};

function CategoryIcon({ id }) {
  switch (id) {
    case "frontend":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h18M9 10v10" />
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <path d="M7 7h.01M7 17h.01" />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
  }
}

function Skill({
  activeSkillGroup,
  isKhmer,
  setActiveSkillGroup,
  skillItems,
  title,
}) {
  const [sectionRef, isRevealed] = useReveal();
  const descriptions = isKhmer ? groupDescriptions.km : groupDescriptions.en;

  const overviewSkills =
    activeSkillGroup === "all"
      ? skillItems.groups
          .flatMap((group) =>
            group.bars.map((bar) => ({
              ...bar,
              category: group.title,
            })),
          )
          .filter(
            (skill, index, list) =>
              list.findIndex((entry) => entry.name === skill.name) === index,
          )
      : (
          skillItems.groups.find((group) => group.id === activeSkillGroup) ??
          skillItems.groups[0]
        ).bars.map((bar) => ({
          ...bar,
          category: (
            skillItems.groups.find((group) => group.id === activeSkillGroup) ??
            skillItems.groups[0]
          ).title,
        }));

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`skills-section reveal-section mx-auto max-w-6xl px-6 py-20 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {isKhmer ? "ជំនាញស្នូល" : "Core Skills"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-(--muted) md:text-base">
          {title}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillItems.groups.map((item) => {
          const isSelected = activeSkillGroup === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setActiveSkillGroup(isSelected ? "all" : item.id)
              }
              className={`core-skill-card text-left ${isSelected ? "is-active" : ""}`}
            >
              <div className="core-skill-icon" aria-hidden="true">
                <CategoryIcon id={item.id} />
              </div>

              <h3 className="mt-5 text-base font-bold text-(--text)">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-5 text-(--muted)">
                {item.description || descriptions[item.id]}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.items.slice(0, 4).map((entry) => (
                  <span key={entry} className="core-skill-chip">
                    {skillLogos[entry] ? (
                      <img src={skillLogos[entry]} alt="" aria-hidden="true" />
                    ) : (
                      <span className="core-skill-chip-fallback" aria-hidden="true">
                        {entry.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                    {entry}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      <hr className="my-12 border-0 border-t border-(--line)" />

      <div>
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h3 className="text-xl font-bold tracking-tight md:text-2xl">
            {isKhmer ? "ទិដ្ឋភាពទូទៅនៃជំនាញ" : "Skills Overview"}
          </h3>

          <div
            className="skills-filter-bar"
            role="tablist"
            aria-label={isKhmer ? "ច្រោះជំនាញតាមប្រភេទ" : "Filter skills by category"}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSkillGroup === "all"}
              onClick={() => setActiveSkillGroup("all")}
              className={`skills-filter-btn ${activeSkillGroup === "all" ? "is-active" : ""}`}
            >
              {isKhmer ? "ទាំងអស់" : "All"}
            </button>
            {skillItems.groups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeSkillGroup === group.id}
                onClick={() => setActiveSkillGroup(group.id)}
                className={`skills-filter-btn ${activeSkillGroup === group.id ? "is-active" : ""}`}
              >
                {group.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewSkills.map((item) => (
            <article key={item.name} className="skill-overview-card">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="skill-overview-icon" aria-hidden="true">
                    {skillLogos[item.name] ? (
                      <img src={skillLogos[item.name]} alt="" />
                    ) : (
                      <span>{item.name.slice(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-bold text-(--text)">
                      {item.name}
                    </h4>
                    <p className="truncate text-xs text-(--muted)">
                      {item.category}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-(--muted)">
                  {item.level}%
                </span>
              </div>

              <div className="skill-overview-track mt-4">
                <span
                  className="skill-overview-fill"
                  style={{ width: `${item.level}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skill;
