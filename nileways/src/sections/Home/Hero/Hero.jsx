import { useState } from "react";
import heroBackground from "../../../assets/images/hero-bg.jpg";

import {
  MapPin,
  CalendarDays,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  Clock3,
  Leaf,
} from "lucide-react";

import PlanTripModal from "../../../components/PlanTripModal/PlanTripModal";
import trips from "../../../data/trips";

import "./Hero.css";

function Hero() {
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("2");

  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  function findMatchingTrip(query) {
    const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery) {
      return {
        slug: "custom-journey",
        title: "Tailored Egyptian Journey",
        destination: "Custom Egypt Itinerary",
        duration: 3,
        price: 0,
      };
    }

    // البحث عن رحلة مطابقة لاسم الوجهة أو العنوان
    const matched = trips.find(
      (item) =>
        item.destination.toLowerCase().includes(cleanQuery) ||
        item.title.toLowerCase().includes(cleanQuery) ||
        cleanQuery.includes(item.destination.toLowerCase())
    );

    if (matched) {
      return matched;
    }

    // لو السائح كتب أكتر من وجهة زي "Cairo, Siwa, Nile"
    return {
      slug: "custom-journey",
      title: `Custom Journey: ${query.trim()}`,
      destination: query.trim(),
      duration: 3,
      price: 0,
    };
  }

  function handleStartPlanning(event) {
    event.preventDefault();

    const matchedTrip = findMatchingTrip(destination);
    setSelectedTrip(matchedTrip);
    setIsPlanModalOpen(true);
  }

  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(10, 14, 16, 0.65),
              rgba(10, 14, 16, 0.78)
            ),
            url(${heroBackground})
          `,
        }}
      >
        <div className="hero-content container">
          {/* Hero Heading */}
          <div className="hero-intro">
            <span className="hero-eyebrow">
              <span className="hero-eyebrow-dot"></span>
              EGYPT UNHURRIED & PRIVATE
            </span>

            <h1>Plan Your Journey, Your Way.</h1>

            <p className="hero-description">
              Handcrafted private chauffeurs, heritage boutique stays, and
              curated encounters across Egypt — designed entirely around your
              tempo.
            </p>
          </div>

          {/* Trip Planner */}
          <form className="trip-planner" onSubmit={handleStartPlanning}>
            {/* Destination */}
            <div className="planner-field">
              <label htmlFor="hero-destination">DESTINATION</label>

              <div className="planner-control">
                <input
                  id="hero-destination"
                  type="text"
                  placeholder="Cairo, Siwa, Nile"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
                <MapPin className="planner-icon" size={16} />
              </div>
            </div>

            {/* Travel Window */}
            <div className="planner-field">
              <label htmlFor="hero-date">TRAVEL WINDOW</label>

              <div className="planner-control">
                <input
                  id="hero-date"
                  type={travelDate ? "date" : "text"}
                  placeholder="Select dates"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  onFocus={(event) => {
                    event.target.type = "date";
                  }}
                  onBlur={(event) => {
                    if (!event.target.value) {
                      event.target.type = "text";
                    }
                  }}
                />
                <CalendarDays className="planner-icon" size={16} />
              </div>
            </div>

            {/* Travelers */}
            <div className="planner-field">
              <label htmlFor="hero-travelers">TRAVELERS & PACE</label>

              <div className="planner-control">
                <select
                  id="hero-travelers"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                >
                  <option value="1">1 Guest • Leisurely</option>
                  <option value="2">2 Guests • Leisurely</option>
                  <option value="3">3 Guests • Leisurely</option>
                  <option value="4">4 Guests • Leisurely</option>
                  <option value="5">5 Guests • Leisurely</option>
                  <option value="6">6+ Guests • Leisurely</option>
                </select>
                <SlidersHorizontal className="planner-icon" size={16} />
              </div>
            </div>

            {/* Submit */}
            <button className="planner-submit" type="submit">
              <span>START PLANNING</span>
              <ArrowRight size={16} />
            </button>
          </form>

          {/* Trust Features */}
          <div className="hero-features">
            <div className="hero-feature">
              <ShieldCheck size={14} />
              <span>Verified Chauffeur Roster</span>
            </div>

            <div className="hero-feature">
              <Clock3 size={14} />
              <span>Immediate Itinerary Ledger</span>
            </div>

            <div className="hero-feature">
              <Leaf size={14} />
              <span>Carbon-Conscious Saharan Stays</span>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Trip Popup Modal */}
      {isPlanModalOpen && selectedTrip && (
        <PlanTripModal
          trip={selectedTrip}
          allowTripSelect={true}
          initialData={{
            date: travelDate,
            travelers: travelers,
            notes: destination.trim()
              ? `Preferred Destinations: ${destination.trim()} • Pace: Leisurely`
              : "Pace: Leisurely",
          }}
          onClose={() => setIsPlanModalOpen(false)}
        />
      )}
    </>
  );
}

export default Hero;