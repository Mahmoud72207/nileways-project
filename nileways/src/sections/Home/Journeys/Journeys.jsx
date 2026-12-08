import { Link, useNavigate } from "react-router-dom";
import "./Journeys.css";

import cairoJourney from "../../../assets/images/journeys/cairo-journey.png";
import luxorJourney from "../../../assets/images/journeys/luxor-journey.jpg";
import redSeaJourney from "../../../assets/images/journeys/red-sea-journey.png";

const journeys = [
  {
    id: 1,
    slug: "pyramids-of-giza",
    rating: "4.9",
    location: "Cairo & Giza, Egypt",
    duration: "3 Days",
    title: "Cairo & Giza",
    description:
      "Stand before the last remaining wonder of the ancient world and discover the timeless soul of Old Cairo.",
    price: "4,500",
    image: cairoJourney,
  },
  {
    id: 2,
    slug: "luxor-ancient-wonders",
    rating: "4.8",
    location: "Luxor, Egypt",
    duration: "2 Days",
    title: "Luxor",
    description:
      "Walk through the land of the Pharaohs and explore magnificent temples and ancient history.",
    price: "3,200",
    image: luxorJourney,
  },
  {
    id: 3,
    slug: "hurghada-red-sea-escape",
    rating: "5.0",
    location: "Red Sea, Egypt",
    duration: "4 Days",
    title: "Red Sea Escape",
    description:
      "Escape to crystal-clear waters, beautiful beaches, and unforgettable seaside experiences.",
    price: "5,800",
    image: redSeaJourney,
  },
];

function Journeys() {
  const navigate = useNavigate();

  return (
    <section className="journeys-section" id="journeys">
      <div className="journeys-container">
        {/* Section Header */}
        <header className="journeys-header">
          <h2>Journeys You'll Love</h2>

          <p>
            Discover handpicked experiences that bring you closer to Egypt's
            history, culture, and natural beauty.
          </p>
        </header>

        {/* Journey Cards */}
        <div className="journeys-grid">
          {journeys.map((journey) => (
            <article
              className="journey-card"
              key={journey.id}
              onClick={() => navigate(`/trips/${journey.slug}`)}
              style={{ cursor: "pointer" }}
            >
              {/* Image */}
              <div className="journey-image-wrapper">
                <img
                  src={journey.image}
                  alt={journey.title}
                  className="journey-image"
                />

                <div className="journey-rating">
                  <span className="rating-star">★</span>
                  {journey.rating}
                </div>
              </div>

              {/* Card Body */}
              <div className="journey-body">
                <div className="journey-meta">
                  <span className="journey-location">
                    <span className="meta-icon">♧</span>
                    {journey.location}
                  </span>

                  <span className="journey-duration">
                    <span className="meta-icon">◷</span>
                    {journey.duration}
                  </span>
                </div>

                <h3 className="journey-title">{journey.title}</h3>

                <p className="journey-description">{journey.description}</p>
              </div>

              {/* Card Footer */}
              <div className="journey-footer">
                <div className="journey-price">
                  <span className="price-label">PRICING</span>

                  <div className="price-value">
                    <span>From EGP {journey.price}</span>
                    <small>/ person</small>
                  </div>
                </div>

                <Link
                  to={`/trips/${journey.slug}`}
                  className="journey-details"
                  onClick={(e) => e.stopPropagation()}
                >
                  View Details <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journeys;