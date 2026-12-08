import useReveal from "../hooks/useReveal";
import profileImage from "../assets/images/mypic.jpg";

function About({ isKhmer }) {
  const [sectionRef, isRevealed] = useReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`reveal-section mx-auto max-w-6xl px-6 py-24 ${isRevealed ? "is-revealed" : ""}`}
    >
      <div className="about-showcase md:grid md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="order-2 space-y-6 md:order-1">
          <div>
            <p className="section-kicker">
              {isKhmer ? "អំពីខ្ញុំ" : "About Me"}
            </p>
            <h2 className="section-title text-2xl md:text-4xl">
              {isKhmer
                ? "ខ្ញុំចូលចិត្តបង្កើត software ដែលស្អាត សាមញ្ញ និងងាយថែទាំ។"
                : "I care about software that feels clean, simple, and maintainable."}
            </h2>
          </div>

          <div className="about-text-card panel space-y-6 text-base leading-8 text-[var(--muted)]">
            <p>
              {isKhmer
                ? "ខ្ញុំផ្តោតលើ React សម្រាប់ frontend និង Java Spring Boot សម្រាប់ backend។ ខ្ញុំចូលចិត្តរៀបចំ code ឱ្យអានងាយ និងបង្កើត interfaces ដែលសម្របខ្លួនបានល្អលើ mobile និង desktop។"
                : "My focus is React on the frontend and Java Spring Boot on the backend. I like organizing code clearly and building interfaces that adapt well on mobile and desktop."}
            </p>
            <p>
              {isKhmer
                ? "គោលដៅរបស់ខ្ញុំគឺបន្តរីកចម្រើនជាអ្នកអភិវឌ្ឍ full-stack ដោយធ្វើ projects ពិត, ធ្វើការជាក្រុម និងដោះស្រាយបញ្ហាដោយរចនាសម្ព័ន្ធល្អ។"
                : "My goal is to keep growing into a strong full-stack developer by shipping real projects, working in teams, and solving problems with solid structure."}
            </p>
          </div>
        </div>

        <div className="about-portrait-wrap order-1 md:order-2">
          <img
            className="about-portrait"
            src={profileImage}
            alt="Seum Sokneth"
          />
        </div>
      </div>
    </section>
  );
}

export default About;