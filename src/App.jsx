import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import profileImage from "./assets/images/pic.JPG";
import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Skill from "./pages/Skill";
import Project from "./pages/Project";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";

import HeroBackground from "./components/HeroBackground";
import { copy, education, projects, skills } from "./data/portfolioData";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isKhmer, setIsKhmer] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeSkillGroup, setActiveSkillGroup] = useState("all");
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    const storedTheme = window.localStorage.getItem("portfolio-theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }

    return "dark";
  });

  const t = isKhmer ? copy.km : copy.en;
  const educationItems = isKhmer ? education.km : education.en;
  const skillItems = isKhmer ? skills.km : skills.en;
  const projectItems = isKhmer ? projects.km : projects.en;
  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (location.pathname !== "/") {
      return;
    }

    if (!location.hash || location.hash === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = location.hash.slice(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/") {
      return undefined;
    }

    const sections = ["home", "skills", "projects", "education", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);

        if (visibleSections.length === 0) {
          return;
        }

        const viewportFocus = window.innerHeight * 0.4;
        const currentSection = visibleSections.reduce((closest, entry) =>
          Math.abs(entry.boundingClientRect.top - viewportFocus) <
          Math.abs(closest.boundingClientRect.top - viewportFocus)
            ? entry
            : closest,
        );

        setActiveSection(currentSection.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (event, sectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);

    if (sectionId === "home") {
      event.preventDefault();
      if (location.pathname !== "/") {
        navigate("/#home");
      } else {
        if (location.hash) {
          navigate("/", { replace: true });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (location.pathname !== "/") {
      event.preventDefault();
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-(--surface) text-(--text)">
      <HeroBackground isDark={isDark} />

      <header className="site-header sticky top-0 z-50 px-4 pt-3 md:px-6 md:pt-4">
        <div className="site-header-pill mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 md:px-5">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, "home")}
            className="flex shrink-0 items-center gap-2.5 text-sm font-extrabold tracking-[0.06em] uppercase"
          >
            <span className="brand-mark" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="m8 7-5 5 5 5" />
                <path d="m16 7 5 5-5 5" />
                <path d="m13.5 5-3 14" />
              </svg>
            </span>
            <span className="text-(--text)">SEUM SOKNETH</span>
          </a>

          <nav className="site-nav hidden items-center text-sm md:flex">
            <a
              href="#home"
              className={`site-nav-link ${location.pathname === "/" && activeSection === "home" ? "is-active" : ""}`}
              aria-current={location.pathname === "/" && activeSection === "home" ? "location" : undefined}
              onClick={(event) => handleNavClick(event, "home")}
            >
              {t.nav.home}
            </a>
            <a
              href="#skills"
              className={`site-nav-link ${location.pathname === "/" && activeSection === "skills" ? "is-active" : ""}`}
              aria-current={location.pathname === "/" && activeSection === "skills" ? "location" : undefined}
              onClick={(event) => handleNavClick(event, "skills")}
            >
              {t.nav.skills}
            </a>
            <a
              href="#projects"
              className={`site-nav-link ${location.pathname.startsWith("/projects") || activeSection === "projects" ? "is-active" : ""}`}
              aria-current={location.pathname.startsWith("/projects") || activeSection === "projects" ? "location" : undefined}
              onClick={(event) => handleNavClick(event, "projects")}
            >
              {t.nav.projects}
            </a>
            <a
              href="#education"
              className={`site-nav-link ${location.pathname === "/" && activeSection === "education" ? "is-active" : ""}`}
              aria-current={location.pathname === "/" && activeSection === "education" ? "location" : undefined}
              onClick={(event) => handleNavClick(event, "education")}
            >
              {t.nav.education}
            </a>
            <a
              href="#about"
              className={`site-nav-link ${location.pathname === "/" && activeSection === "about" ? "is-active" : ""}`}
              aria-current={location.pathname === "/" && activeSection === "about" ? "location" : undefined}
              onClick={(event) => handleNavClick(event, "about")}
            >
              {t.nav.about}
            </a>
            <a
              href="#contact"
              className={`site-nav-link ${location.pathname === "/" && activeSection === "contact" ? "is-active" : ""}`}
              aria-current={location.pathname === "/" && activeSection === "contact" ? "location" : undefined}
              onClick={(event) => handleNavClick(event, "contact")}
            >
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setTheme((current) => (current === "dark" ? "light" : "dark"))
              }
              className="header-icon-btn grid h-9 w-9 place-items-center rounded-full border border-(--line) transition hover:border-(--accent) hover:text-(--accent)"
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              title={`Switch to ${isDark ? "light" : "dark"} mode`}
            >
              {isDark ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsKhmer((current) => !current)}
              className="lang-flag-btn inline-flex h-9 items-center gap-1.5 rounded-full border border-(--line) px-2.5 text-xs font-semibold tracking-wider transition hover:border-(--accent)"
              aria-label={isKhmer ? "Switch language to English" : "Switch language to Khmer"}
              title={isKhmer ? "Switch to English" : "Switch to Khmer"}
            >
              {isKhmer ? (
                <>
                  <svg
                    viewBox="0 0 24 16"
                    className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px]"
                    aria-hidden="true"
                  >
                    <rect width="24" height="16" fill="#ffffff" />
                    <path
                      d="M0 0h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24V16H0z"
                      fill="#b22234"
                    />
                    <rect width="10" height="8.6" fill="#3c3b6e" />
                    <g fill="#ffffff">
                      <circle cx="2" cy="1.8" r="0.5" />
                      <circle cx="5" cy="1.8" r="0.5" />
                      <circle cx="8" cy="1.8" r="0.5" />
                      <circle cx="3.5" cy="3.6" r="0.5" />
                      <circle cx="6.5" cy="3.6" r="0.5" />
                      <circle cx="2" cy="5.4" r="0.5" />
                      <circle cx="5" cy="5.4" r="0.5" />
                      <circle cx="8" cy="5.4" r="0.5" />
                      <circle cx="3.5" cy="7.2" r="0.5" />
                      <circle cx="6.5" cy="7.2" r="0.5" />
                    </g>
                  </svg>
                  <span>EN</span>
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 24 16"
                    className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px]"
                    aria-hidden="true"
                  >
                    <rect width="24" height="16" fill="#032ea1" />
                    <rect y="4" width="24" height="8" fill="#e00025" />
                    <path
                      d="M7.5 11.2V9.8h1.1V8.3l.6-.6.6.6v.5h.9V7.2l1.3-1.4 1.3 1.4v1.6h.9v-.5l.6-.6.6.6v1.5h1.1v1.4z"
                      fill="#ffffff"
                    />
                  </svg>
                  <span>KH</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, "contact")}
              className="connect-pill-btn hidden h-9 items-center rounded-full border border-(--line) px-4 text-xs font-semibold tracking-wide transition md:inline-flex"
            >
              {isKhmer ? "ទាក់ទង" : "Connect"}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="rounded-full border border-(--line) px-3 py-1.5 text-xs font-semibold md:hidden"
              aria-label="Toggle navigation"
            >
              Menu
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="site-header-pill mx-auto mt-2 max-w-6xl px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-(--muted)">
              <a
                href="#home"
                className={location.pathname === "/" && activeSection === "home" ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, "home")}
              >
                {t.nav.home}
              </a>
              <a
                href="#skills"
                className={location.pathname === "/" && activeSection === "skills" ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, "skills")}
              >
                {t.nav.skills}
              </a>
              <a
                href="#projects"
                className={location.pathname.startsWith("/projects") || activeSection === "projects" ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, "projects")}
              >
                {t.nav.projects}
              </a>
              <a
                href="#education"
                className={location.pathname === "/" && activeSection === "education" ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, "education")}
              >
                {t.nav.education}
              </a>

              <a
                href="#about"
                className={location.pathname === "/" && activeSection === "about" ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, "about")}
              >
                {t.nav.about}
              </a>
              <a
                href="#contact"
                className={location.pathname === "/" && activeSection === "contact" ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, "contact")}
              >
                {t.nav.contact}
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home
                  isDark={isDark}
                  isKhmer={isKhmer}
                  profileImage={profileImage}
                  role={t.role}
                  ctaPrimary={t.ctaPrimary}
                  ctaSecondary={t.ctaSecondary}
                  location={t.location}
                />

                <Skill
                  activeSkillGroup={activeSkillGroup}
                  isKhmer={isKhmer}
                  setActiveSkillGroup={setActiveSkillGroup}
                  skillItems={skillItems}
                  title={t.skillsTitle}
                />

                <Project
                  label={t.projectsLabel}
                  projectItems={projectItems}
                  showDetailLabel={t.showDetailLabel}
                  title={t.projectsTitle}
                />

                <Education
                  educationItems={educationItems}
                  isKhmer={isKhmer}
                  label={t.educationLabel}
                  title={t.educationTitle}
                />

                <About isKhmer={isKhmer} />

                <Contact
                  contactText={t.contactText}
                  emailLabel={t.email}
                  focus={t.focus}
                  focusText={t.focusText}
                  label={t.nav.contact}
                  title={t.contactTitle}
                />
              </>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <ProjectDetail
                backLabel={t.backToProjectsLabel}
                featuresLabel={t.projectFeaturesLabel}
                isKhmer={isKhmer}
                liveDemoLabel={t.liveDemoLabel}
                overviewLabel={t.projectOverviewLabel}
                projectItems={projectItems}
                sourceLabel={t.sourceCodeLabel}
                techLabel={t.projectTechLabel}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="relative z-10 border-t border-(--line) px-6 py-8 text-center text-sm text-(--muted)">
        {t.footer}
      </footer>
    </div>
  );
}

export default App;
