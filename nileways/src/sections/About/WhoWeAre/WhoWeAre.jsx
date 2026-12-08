import { BookOpen, ShieldCheck, Compass } from "lucide-react";
import karnakImage from "../../../assets/images/about/karnak-card.png";
import nileImage from "../../../assets/images/about/nile-card.png";
import "./WhoWeAre.css";

function WhoWeAre() {
  return (
    <section className="who-we-are" id="our-story">
      <div className="who-we-are-container">
        {/* Text Content */}
        <div className="who-we-are-content">
          {/* Section Label */}
          <span className="who-we-are-label">WHO WE ARE</span>

          {/* Heading */}
          <h2 className="who-we-are-title">
            Born on the Banks of the
            <br />
            Nile.
          </h2>

          {/* Gold Divider */}
          <span className="who-we-are-divider"></span>

          {/* Description */}
          <div className="who-we-are-description">
            <p>
              Nile Ways was created with one simple vision: to make
              discovering Egypt easier, more personal, and more meaningful.
            </p>

            <p>
              Inspired by the beauty of our country and its rich heritage,
              we help travelers explore Egypt through thoughtfully planned
              journeys, carefully selected stays, and seamless transportation
              options.
            </p>

            <p className="who-we-are-highlight">
              Whether it's your first visit or another adventure, we make
              every journey feel special.
            </p>
          </div>

          {/* Features */}
          <div className="who-we-are-features">
            <div className="who-we-are-feature">
              <BookOpen size={19} strokeWidth={1.7} />

              <span>Rich Cultural Insight</span>
            </div>

            <div className="who-we-are-feature">
              <ShieldCheck size={19} strokeWidth={1.7} />

              <span>Licensed &amp; Accredited</span>
            </div>
          </div>
        </div>

        {/* Visual Content */}
        <div className="who-we-are-visual">
          {/* Back Card */}
          <div className="who-we-are-card who-we-are-card-back">
            <img
              src={karnakImage}
              alt="The ancient pyramids of Egypt"
              className="who-we-are-card-image"
            />

            <div className="who-we-are-card-caption">
              <span>ANTIQUITY</span>
              <h3>Timeless Karnak</h3>
            </div>
          </div>

          {/* Front Card */}
          <div className="who-we-are-card who-we-are-card-front">
            <img
              src={nileImage}
              alt="A peaceful sailing journey along the Nile"
              className="who-we-are-card-image"
            />

            <div className="who-we-are-card-caption">
              <span>SANCTUARY</span>
              <h3>Nile Views</h3>
            </div>
          </div>

          {/* Floating Compass */}
          <div className="who-we-are-compass">
            <Compass size={23} strokeWidth={1.8} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAre;