import { ArrowDown } from "lucide-react";
import "./AboutHero.css";

function AboutHero() {
  function handleDiscoverClick() {
    const target = document.getElementById("our-story");

    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="about-hero">
      <div className="about-hero-overlay">
        <div className="about-hero-container">
          {/* Hero Content */}
          <div className="about-hero-content">
            {/* Eyebrow */}
            <span className="about-hero-badge">
              <span className="about-hero-badge-dot"></span>
              ABOUT NILE WAYS
            </span>

            {/* Heading */}
            <h1 className="about-hero-title">
              We Help the World Fall in
              <br />
              Love with Egypt.
            </h1>

            {/* Decorative Line */}
            <span className="about-hero-divider"></span>

            {/* Description */}
            <p className="about-hero-description">
              Discover the beauty, culture, and timeless stories of Egypt
              through journeys designed around you.
            </p>

            {/* CTA */}
            <button
              className="about-hero-button"
              type="button"
              onClick={handleDiscoverClick}
            >
              <span>DISCOVER OUR STORY</span>
              <ArrowDown size={17} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;