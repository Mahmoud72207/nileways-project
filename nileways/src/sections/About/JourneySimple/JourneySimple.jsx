import { Link } from "react-router-dom";
import {
  Globe,
  CalendarPlus,
  SlidersHorizontal,
  PlaneTakeoff,
} from "lucide-react";
import "./JourneySimple.css";

const STEPS = [
  {
    number: "01",
    title: "DISCOVER",
    description:
      "Explore destinations, experiences, and travel options that match your interests.",
    Icon: Globe,
  },
  {
    number: "02",
    title: "REQUEST",
    description:
      "Tell us what you're looking for and share your travel preferences.",
    Icon: CalendarPlus,
  },
  {
    number: "03",
    title: "REFINE",
    description:
      "We help you shape your journey around your needs, budget, and expectations.",
    Icon: SlidersHorizontal,
  },
  {
    number: "04",
    title: "TRAVEL",
    description:
      "Enjoy Egypt while we help make your travel experience smooth and memorable.",
    Icon: PlaneTakeoff,
  },
];

function JourneySimple() {
  return (
    <section
      className="journey-simple"
      aria-labelledby="journey-simple-heading"
    >
      <div className="journey-simple__container">
        {/* Section Header */}
        <header className="journey-simple__header">
          <span className="journey-simple__badge">OUR COMMITMENT</span>

          <h2 id="journey-simple-heading" className="journey-simple__title">
            Your Journey, Made Simple.
          </h2>

          <div className="journey-simple__divider" aria-hidden="true" />

          <p className="journey-simple__subtitle">
            We believe exploring Egypt should feel exciting, not complicated.
            That's why we've made planning your journey simple,
            flexible, and personal.
          </p>
        </header>

        {/* 4 Steps Grid */}
        <ol className="journey-simple__steps">
          {STEPS.map(({ number, title, description, Icon }) => (
            <li key={number} className="journey-simple__step">
              <div className="journey-simple__icon-wrapper">
                <div className="journey-simple__icon-box">
                  <Icon
                    size={26}
                    strokeWidth={1.75}
                    className="journey-simple__icon"
                    aria-hidden="true"
                  />
                </div>
                <span className="journey-simple__step-pill" aria-hidden="true">
                  {number}
                </span>
              </div>

              <span className="journey-simple__step-number">{number}</span>
              <h3 className="journey-simple__step-title">{title}</h3>
              <p className="journey-simple__step-desc">{description}</p>
            </li>
          ))}
        </ol>

        {/* Call To Action Buttons */}
        <div className="journey-simple__actions">
          <Link
            to="/trips"
            className="journey-simple__btn journey-simple__btn--primary"
          >
            START YOUR CUSTOM ITINERARY
          </Link>

          <Link
            to="/contact"
            className="journey-simple__btn journey-simple__btn--secondary"
          >
            SPEAK WITH A SPECIALIST
          </Link>
        </div>
      </div>
    </section>
  );
}

export default JourneySimple;