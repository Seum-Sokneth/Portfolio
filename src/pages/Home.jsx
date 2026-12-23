import profileImageFallback from "../assets/images/pic.JPG";
import resumePdf from "../assets/Seum-Sokneth-Resume.pdf";
import useReveal from "../hooks/useReveal";

function Home({ isKhmer, profileImage = profileImageFallback, ctaPrimary }) {
  const [sectionRef, isRevealed] = useReveal();

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`home-hero reveal-section mx-auto min-h-[calc(100vh-88px)] w-full px-6 py-12 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div className="home-hero-inner mx-auto flex w-full max-w-6xl flex-col items-center">
        <div className="home-profile-orbit">
          <span className="home-profile-ring" aria-hidden="true" />
          <img
            className="home-profile-image"
            src={profileImage}
            alt="Seum Sokneth"
          />
        </div>

        <div className="home-copy-entrance mx-auto mt-7 max-w-3xl">
          <p className="home-kicker">
            {isKhmer ? "សួស្តី, ខ្ញុំឈ្មោះ" : "HELLO, I AM"}
          </p>

          <h4 className="home-hero-name mt-2 font-black tracking-tight">
            SEUM SOKNETH
          </h4>

          <div className="mt-2 flex justify-center">
            <p className="home-role-line">
              <span className="home-role-gradient">
                {isKhmer ? "អ្នកអភិវឌ្ឍន៍ FULL-STACK WEB" : "FULL-STACK WEB DEVELOPER"}
              </span>
              <span className="home-role-caret" aria-hidden="true" />
            </p>
          </div>

          <p className="mx-auto mt-5 max-w-lg text-[0.95rem] leading-7 text-(--muted)">
            {isKhmer
              ? "ខ្ញុំចូលចិត្តសាងសង់ UI ស្អាតៗ និង backend services ដែលមានរចនាសម្ព័ន្ធច្បាស់លាស់ សម្រាប់ projects ដែលអាចប្រើការពិតបាន។"
              : "I enjoy building polished interfaces and structured backend services for projects that solve real problems."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={resumePdf}
              download="Seum-Sokneth-Resume.pdf"
              className="home-btn-primary"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M12 3v12" />
                <path d="m7 10 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              <span>{isKhmer ? "ទាញយក CV" : "Download CV"}</span>
            </a>

            <a href="#projects" className="home-btn-secondary">
              {ctaPrimary || (isKhmer ? "មើលគម្រោង" : "View Projects")}
            </a>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-3.5 sm:grid-cols-3">
            <div className="home-stat-card">
              <span className="home-stat-icon home-stat-icon-purple" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="m8 7-5 5 5 5" />
                  <path d="m16 7 5 5-5 5" />
                  <path d="m13.5 5-3 14" />
                </svg>
              </span>
              <div className="text-left">
                <p className="home-stat-value">
                  {isKhmer ? "០១+ ឆ្នាំ" : "01+ Years"}
                </p>
                <p className="home-stat-label">
                  {isKhmer ? "បទពិសោធន៍អនុវត្ត" : "Practicing Development"}
                </p>
              </div>
            </div>

            <div className="home-stat-card">
              <span className="home-stat-icon home-stat-icon-cyan" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
                  <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
                </svg>
              </span>
              <div className="text-left">
                <p className="home-stat-value">React + Java</p>
                <p className="home-stat-label">
                  {isKhmer ? "Frontend និង Backend" : "Frontend & Backend"}
                </p>
              </div>
            </div>

            <div className="home-stat-card">
              <span className="home-stat-icon home-stat-icon-indigo" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18" />
                  <path d="M12 3a14 14 0 0 1 0 18" />
                  <path d="M12 3a14 14 0 0 0 0 18" />
                </svg>
              </span>
              <div className="text-left">
                <p className="home-stat-value">Remote</p>
                <p className="home-stat-label">
                  {isKhmer ? "ស្ថិតនៅកម្ពុជា" : "Based in Cambodia"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
