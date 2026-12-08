
import "./Hero.css";

function Hero() {
  return (
    <section className="transportation-hero">
      <div className="transportation-hero-content">
        <span className="transportation-hero-label">
          <span className="hero-label-dot"></span>
          TRANSPORTATION
        </span>

        <h1>
          Every Road, Every Drive,
          <br className="desktop-break" />
          Every Destination —
          <br className="desktop-break" />
          Covered.
        </h1>

        <p>
          Travel across Egypt in comfort and style with reliable
          transportation options designed around your journey.
        </p>

        <a href="#fleet" className="transportation-hero-btn">
          Request Transportation
        </a>
      </div>
    </section>
  );
}

export default Hero;
