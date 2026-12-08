import privateCarImg from '../../../assets/images/TransportationImgs/private-executive-car.jpg';
import familyVanImg from '../../../assets/images/TransportationImgs/premium-family-van.jpg';
import comfortMinibusImg from '../../../assets/images/TransportationImgs/comfort-minibus.jpg';
import luxuryCoachImg from '../../../assets/images/TransportationImgs/luxury-tour-coach.jpg';

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import VehicleRequestModal from "./VehicleRequestModal";
import "./Fleet.css";

const vehicles = [
  {
    id: 1,
    number: "01",
    category: "PRIVATE COLLECTION",
    name: "Private Executive Car",
    description:
      "Experience refined travel with our private executive cars. Perfect for business trips, airport pickups, and comfortable city journeys, with modern vehicles and professional service.",
    features: [
      "Modern luxury vehicles",
      "Professional chauffeur",
      "Air-conditioned comfort",
      "Private door-to-door transfers",
    ],
    price: "$45",
    priceUnit: "Transfer",
    image:
      privateCarImg,
    imageAlt: "Private executive luxury car",
  },
  {
    id: 2,
    number: "02",
    category: "FAMILY COLLECTION",
    name: "Premium Family Van",
    description:
      "Travel together without compromising comfort. Our premium family vans provide generous space for families, luggage, and small groups, making longer journeys more enjoyable.",
    features: [
      "Spacious seating",
      "Extra luggage capacity",
      "Comfortable interiors",
      "Ideal for families and small groups",
    ],
    price: "$70",
    priceUnit: "Day",
    image:
      familyVanImg,
    imageAlt: "Premium family van on a scenic road",
  },
  {
    id: 3,
    number: "03",
    category: "GROUP COLLECTION",
    name: "Comfort Minibus",
    description:
      "Make group travel simple and comfortable. Our minibuses are ideal for friends, tour groups, and organized trips, offering convenient transportation with plenty of room.",
    features: [
      "Comfortable group seating",
      "Air-conditioned interior",
      "Space for group luggage",
      "Ideal for group excursions",
    ],
    price: "$110",
    priceUnit: "Day",
    image:
      comfortMinibusImg,
    imageAlt: "Comfort minibus traveling along the coast",
  },
  {
    id: 4,
    number: "04",
    category: "LUXURY GROUP COLLECTION",
    name: "Luxury Tour Coach",
    description:
      "Discover Egypt together in a spacious luxury coach. Designed for larger groups and organized tours, offering a comfortable travel experience throughout your journey.",
    features: [
      "Spacious passenger seating",
      "Premium air-conditioned interior",
      "Large luggage compartments",
      "Ideal for organized tours and large groups",
    ],
    price: "$260",
    priceUnit: "Day",
    image:
      luxuryCoachImg,
    imageAlt: "Luxury tour coach near the pyramids",
  },
];

function Fleet() {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  function handleRequest(vehicle) {
    setSelectedVehicle(vehicle);
  }

  function handleCloseModal() {
    setSelectedVehicle(null);
  }

  return (
    <section className="fleet-section" id="fleet">
      <div className="fleet-container">

        {/* Section Header */}
        <header className="fleet-header">
          <span className="fleet-eyebrow">OUR FLEET</span>

          <h2>The Right Ride for Every Journey.</h2>

          <p>
            From private city transfers to comfortable group journeys,
            explore our collection of vehicles designed to make every trip
            across Egypt effortless.
          </p>
        </header>

        {/* Vehicles */}
        <div className="fleet-list">
          {vehicles.map((vehicle, index) => (
            <article
              className={`fleet-item ${
                index % 2 !== 0 ? "fleet-item-reverse" : ""
              }`}
              key={vehicle.id}
            >
              {/* Vehicle Information */}
              <div className="fleet-content">
                <span className="fleet-category">
                  {vehicle.number} — {vehicle.category}
                </span>

                <h3>{vehicle.name}</h3>

                <p className="fleet-description">
                  {vehicle.description}
                </p>

                {/* Features */}
                <ul className="fleet-features">
                  {vehicle.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price and Request */}
                <div className="fleet-footer">
                  <p className="fleet-price">
                    From {vehicle.price} / {vehicle.priceUnit}
                  </p>

                  <button
                    className="fleet-request-btn"
                    type="button"
                    onClick={() => handleRequest(vehicle)}
                  >
                    Request This Vehicle
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              {/* Vehicle Image */}
              <div className="fleet-image-wrapper">
                <img
                  className="fleet-image"
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Request Popup */}
      {selectedVehicle && (
        <VehicleRequestModal
          vehicle={selectedVehicle}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}

export default Fleet;
