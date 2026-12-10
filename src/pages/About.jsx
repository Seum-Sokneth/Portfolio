import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal";
import profileImage from "../assets/images/mypic.jpg";

function About({ isKhmer }) {
  const [sectionRef, isRevealed] = useReveal();
  const storyRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const story = storyRef.current;
      if (!story) return;
      const bounds = story.getBoundingClientRect();
      const travel = bounds.height - window.innerHeight * 0.55;
      const walked = window.innerHeight * 0.3 - bounds.top;
      setProgress(travel > 0 ? Math.max(0, Math.min(100, (walked / travel) * 100)) : 100);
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
      id="about"
      ref={sectionRef}
      className={`about-section reveal-section mx-auto max-w-6xl px-6 py-24 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div className="about-showcase">
        <aside className="about-profile">
          <div className="about-photo-frame">
            <img className="about-portrait" src={profileImage} alt="Seum Sokneth" />
            <div className="about-photo-badge" aria-hidden="true">
              <strong>React</strong><span>+ Java</span>
            </div>
          </div>
          <h2 className="about-name">Seum Sokneth</h2>
          <p className="about-role">
            {isKhmer ? "អ្នកអភិវឌ្ឍន៍ React និង Java" : "React and Java Developer"}
          </p>
          <p className="about-profile-copy">
            {isKhmer
              ? "និស្សិត និងអ្នកអភិវឌ្ឍន៍ដែលចូលចិត្តបង្កើតកម្មវិធីមានប្រយោជន៍ និងងាយស្រួលប្រើ។"
              : "A developer focused on building useful, clear, and easy-to-use web applications."}
          </p>
        </aside>

        <div className="about-story" ref={storyRef}>
          <div
            className="about-story-content"
            style={{ "--about-progress": `${progress}%` }}
          >
            <div className="about-scroll-rail" aria-hidden="true">
              <span className="about-scroll-fill" />
              <span className="about-scroll-dot" />
            </div>
            <div className="about-story-heading">
              <p className="section-kicker">{isKhmer ? "អំពីខ្ញុំ" : "About Me"}</p>
              <h2 className="section-title">
                {isKhmer
                  ? "រៀនដោយបង្កើត និងរីកចម្រើនជារៀងរាល់ថ្ងៃ។"
                  : "Learning by building, growing every day."}
              </h2>
            </div>
            <div className="about-story-copy">
              <p>
                {isKhmer
                  ? "ខ្ញុំជានិស្សិតផ្នែកព័ត៌មានវិទ្យា (IT) នៅ សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (Royal University of Phnom Penh) ដែលមានចំណាប់អារម្មណ៍យ៉ាងខ្លាំងលើការអភិវឌ្ឍកម្មវិធី និងការបង្កើត Web Application ទំនើបៗ។ជំនាញដែលខ្ញុំផ្តោតសំខាន់គឺ ការអភិវឌ្ឍ Frontend ដោយប្រើ React.js និង ការអភិវឌ្ឍ Backend ដោយប្រើ Java Spring Boot។ ខ្ញុំចូលចិត្តបង្កើត User Interface ដែលមានភាពទាក់ទាញ ងាយស្រួលប្រើប្រាស់ និងអាចបត់បែនទៅតាមទំហំអេក្រង់ផ្សេងៗ ដូចជា ទូរស័ព្ទដៃ (Mobile) ថេប្លេត (Tablet) និងកុំព្យូទ័រ (Desktop)។"
                  : " I am an IT student at the Royal University of Phnom Penh, passionate about software development and building modern web applications.My primary focus is Frontend Development with React.js and Backend Development with Java Spring Boot. I enjoy creating responsive, user-friendly interfaces that work smoothly across mobile, tablet, and desktop devices."}
              </p>
              <p>
                {isKhmer
                  ? "ខ្ញុំកំពុងពង្រឹងជំនាញ full-stack តាមរយៈការបង្កើតគម្រោងពិត ធ្វើការជាក្រុម និងដោះស្រាយបញ្ហាដោយមានរចនាសម្ព័ន្ធល្អ។"
                  : "I’m growing as a full-stack developer by building real projects, working in teams, and solving problems with thoughtful structure."}
              </p>
              <p>
                {isKhmer
                  ? "ខ្ញុំជឿថាការអនុវត្តជាក់ស្តែងជួយឱ្យយើងរៀនបានល្អ។ រាល់គម្រោងថ្មីផ្តល់ឱកាសឱ្យខ្ញុំសាកល្បងគំនិត និងកែលម្អវិធីសាស្ត្ររបស់ខ្ញុំ។"
                  : "I believe hands-on practice is one of the best ways to learn. Every project gives me a chance to try ideas, improve my process, and make something useful."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
