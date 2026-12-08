import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  Check,
  Clock,
  Compass,
  Headset,
  Landmark,
  Lock,
  MapPin,
  Minus,
  ShieldCheck,
  Ship,
  Sparkles,
  Star,
  Sun,
  Users,
  Utensils,
  Waves,
} from "lucide-react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PlanTripModal from "../../components/PlanTripModal/PlanTripModal";

import trips from "../../data/trips";

import "./TripDetails.css";

const highlightIcons = {
  landmark: Landmark,
  compass: Compass,
  building: Building2,
  utensils: Utensils,
  sun: Sun,
  ship: Ship,
  car: Car,
  sparkles: Sparkles,
  waves: Waves,
};

function TripDetails() {
  const { slug } = useParams();
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const trip = trips.find((item) => item.slug === slug);

  if (!trip) {
    return (
      <>
        <Navbar />

        <main className="trip-details-not-found">
          <h1>Trip Not Found</h1>
          <p>The trip you are looking for does not exist.</p>
          <Link to="/trips">Back to Trips</Link>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="trip-details-page">
        {/* Details Hero */}
        <section
          className="details-hero"
          style={{
            backgroundImage: `
              linear-gradient(
                180deg,
                rgba(252, 246, 236, 0) 64%,
                rgba(252, 246, 236, 0.42) 85%,
                var(--gold-05) 100%
              ),
              linear-gradient(
                90deg,
                rgba(11, 23, 36, 0.92) 0%,
                rgba(11, 23, 36, 0.68) 42%,
                rgba(11, 23, 36, 0.14) 100%
              ),
              url(${trip.image})
            `,
          }}
        >
          <div className="details-hero__container">
            <Link to="/trips" className="details-hero__back">
              <ArrowLeft size={14} />
              ALL TRIPS
            </Link>

            <div className="details-hero__content">
              <span className="details-hero__eyebrow">
                {trip.eyebrow ||
                  `CURATED PRIVATE ITINERARY · ${trip.category.toUpperCase()}`}
              </span>

              <h1>{trip.title}</h1>

              <p>{trip.description}</p>
            </div>

            <div className="details-hero__info">
              <span className="details-hero__info-item">
                <MapPin size={15} />
                {trip.heroLocation || trip.destination}
              </span>

              <span className="details-hero__info-item">
                <CalendarDays size={15} />
                {trip.duration} {trip.duration === 1 ? "DAY" : "DAYS"}
              </span>

              <span className="details-hero__info-item">
                <ShieldCheck size={15} />
                {trip.groupType || "PRIVATE EXPEDITION"}
              </span>

              <span className="details-hero__info-item">
                <Users size={15} />
                {trip.partyCapacity || "1–8 TRAVELERS"}
              </span>

              <div className="details-hero__rating-badge">
                <Star size={13} fill="currentColor" />
                <strong>{trip.rating.toFixed(1)}</strong>
                <small>({trip.rating >= 4.8 ? "Excellent" : "Great"})</small>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content & Sticky Booking Card */}
        <section className="details-body">
          <div className="details-body__container">
            <div className="details-body__main">
              {/* Narrative Overview */}
              <div className="details-overview">
                <span className="details-section__eyebrow">THE NARRATIVE</span>

                <h2>Overview</h2>

                <p className="details-overview__description">
                  {trip.overview || trip.description}
                </p>

                {/* Trip Highlights */}
                {trip.highlights && trip.highlights.length > 0 && (
                  <div className="details-highlights">
                    <h3>Trip Highlights</h3>

                    <div className="details-highlights__grid">
                      {trip.highlights.map((item, index) => {
                        const IconComponent =
                          highlightIcons[item.icon] || Landmark;

                        return (
                          <article className="details-highlight" key={index}>
                            <div className="details-highlight__icon">
                              <IconComponent size={18} strokeWidth={1.8} />
                            </div>

                            <h4>{item.title}</h4>

                            <p>{item.description}</p>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Chronology: Your Journey, Day by Day */}
              {trip.itinerary && trip.itinerary.length > 0 && (
                <div className="details-itinerary">
                  <span className="details-section__eyebrow">CHRONOLOGY</span>

                  <h2>Your Journey, Day by Day</h2>

                  <div className="details-itinerary__timeline">
                    {trip.itinerary.map((step, index) => (
                      <article className="details-itinerary__item" key={index}>
                        <div className="details-itinerary__badge">
                          {step.day}
                        </div>

                        <div className="details-itinerary__content">
                          <span className="details-itinerary__tag">
                            {step.tag}
                          </span>

                          <h3>{step.title}</h3>

                          <p>{step.description}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* Provisions: What's Included & Not Included */}
              {trip.included && trip.included.length > 0 && (
                <div className="details-provisions">
                  <span className="details-section__eyebrow">PROVISIONS</span>

                  <h2>What’s Included</h2>

                  <div className="details-provisions__box">
                    <div className="details-provisions__grid">
                      {trip.included.map((item, index) => (
                        <div className="details-provision-item" key={index}>
                          <span
                            className="details-provision-item__check"
                            aria-hidden="true"
                          >
                            <Check size={11} strokeWidth={3} />
                          </span>

                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {trip.notIncluded && trip.notIncluded.length > 0 && (
                    <div className="details-not-included">
                      <span className="details-not-included__label">
                        WHAT’S NOT INCLUDED
                      </span>

                      <ul className="details-not-included__list">
                        {trip.notIncluded.map((item, index) => (
                          <li key={index}>
                            <span
                              className="details-not-included__icon"
                              aria-hidden="true"
                            >
                              <Minus size={10} strokeWidth={2.5} />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sticky Booking Card */}
            <aside className="details-booking-card">
              <span className="details-booking-card__eyebrow">
                ESTIMATED PRICE
              </span>

              <div className="details-booking-card__price">
                <strong>${trip.price}</strong>
                <span>/ Per Person</span>
              </div>

              <p className="details-booking-card__note">
                Tailored based on party size and private logistics.
              </p>

              <div className="details-booking-card__divider" />

              <div className="details-booking-card__info-list">
                <div className="details-booking-card__info">
                  <span>
                    <Clock size={14} />
                    DURATION
                  </span>
                  <strong>
                    {trip.duration} {trip.duration === 1 ? "Day" : "Days"}
                  </strong>
                </div>

                <div className="details-booking-card__info">
                  <span>
                    <MapPin size={14} />
                    DESTINATION
                  </span>
                  <strong>{trip.destination}</strong>
                </div>

                <div className="details-booking-card__info">
                  <span>
                    <Compass size={14} />
                    TRIP STYLE
                  </span>
                  <strong>{trip.tripStyle || trip.category}</strong>
                </div>

                <div className="details-booking-card__info">
                  <span>
                    <Lock size={14} />
                    GROUP TYPE
                  </span>
                  <strong>{trip.groupType || "Private Party"}</strong>
                </div>

                <div className="details-booking-card__info">
                  <span>
                    <Users size={14} />
                    PARTY CAPACITY
                  </span>
                  <strong>{trip.partyCapacity || "1–8 Travelers"}</strong>
                </div>
              </div>

              <div className="details-booking-card__divider" />

              <button
                type="button"
                onClick={() => setIsPlanModalOpen(true)}
                className="details-booking-card__button"
                style={{ cursor: "pointer" }}
              >
                <span>PLAN THIS TRIP</span>
                <ArrowRight size={14} />
              </button>

              <p className="details-booking-card__footer">
                No payment required. Submit a request and our private journey
                curators will contact you within 24 hours.
              </p>

              <div className="details-booking-card__concierge">
                <Headset size={18} />
                <div>
                  <strong>NILE WAYS CONCIERGE</strong>
                  <span>Cairo · London · Private WhatsApp Available</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Plan This Trip Popup Modal */}
        {isPlanModalOpen && (
          <PlanTripModal
            trip={trip}
            onClose={() => setIsPlanModalOpen(false)}
          />
        )}
      </main>

      <Footer />
    </>
  );
}

export default TripDetails;