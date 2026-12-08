import heroImage from "../../../assets/images/TripsImgs/hurghada.jpg";
import "./StaysHero.css";

function StaysHero() {
  return (
    <section
      className="stays-hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="stays-hero__overlay"></div>

      <div className="stays-hero__content">
        <p className="stays-hero__eyebrow">
          <span></span>
          STAYS &amp; ACCOMMODATION
        </p>

        <h1>
          Rest Somewhere as
          <br className="desktop-break" />
          Memorable as the Journey.
        </h1>

        <p className="stays-hero__description">
          From peaceful beachfront villas to luxurious hotels, find the perfect place to stay while discovering Egypt.
        </p>

        <a href="#stays-list" className="stays-hero__button">
          EXPLORE STAYS
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export default StaysHero;
