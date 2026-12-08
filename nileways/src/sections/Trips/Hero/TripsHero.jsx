
import heroImage from "../../../assets/images/TripsImgs/HeroImgs/viewEgyptianAncient.jpg";
import "./TripsHero.css";

function TripsHero() {
  return (
    <section
      className="trips-hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="trips-hero__overlay"></div>

      <div className="trips-hero__content">
        <p className="trips-hero__eyebrow">
          <span></span>
          CURATED EXPERIENCES &amp; TRIPS
        </p>

        <h1>
          Discover Egypt, One
          <br />
          Unforgettable Journey at a
          <br />
          Time.
        </h1>

        <p className="trips-hero__description">
          From ancient wonders and cultural treasures to desert adventures
          <br className="desktop-break" />
          and peaceful escapes, explore experiences that bring Egypt to life.
        </p>

        <a href="#trips-list" className="trips-hero__button">
          EXPLORE TRIPS
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export default TripsHero;
