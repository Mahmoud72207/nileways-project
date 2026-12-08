import { Link } from "react-router-dom";
import "./Destinations.css";

import cairoImage from "../../../assets/images/destinations/cairo-giza.jpg";
import whiteDesertImage from "../../../assets/images/destinations/white-desert.jpg";
import luxorImage from "../../../assets/images/destinations/luxor.jpg";
import redSeaImage from "../../../assets/images/destinations/red-sea.jpg";
import aswanImage from "../../../assets/images/destinations/aswan.jpg";
import alexandriaImage from "../../../assets/images/destinations/alexandria.jpg";
import dahabImage from "../../../assets/images/destinations/daheb-sinai.jpg";

const destinations = [
  {
    id: 1,
    region: "LOWER EGYPT",
    name: "Cairo & Giza",
    filterDestination: "Cairo & Giza",
    image: cairoImage,
    className: "destination-cairo",
  },
  {
    id: 2,
    region: "WESTERN DESERT",
    name: "White Desert",
    filterDestination: "White Desert",
    image: whiteDesertImage,
    className: "destination-white-desert",
  },
  {
    id: 3,
    region: "UPPER EGYPT",
    name: "Luxor",
    filterDestination: "Luxor",
    image: luxorImage,
    className: "destination-luxor",
  },
  {
    id: 4,
    region: "COASTAL OASIS",
    name: "Red Sea",
    filterDestination: "Hurghada",
    image: redSeaImage,
    className: "destination-red-sea",
  },
  {
    id: 5,
    region: "NUBIAN WATERS",
    name: "Aswan",
    filterDestination: "Aswan",
    image: aswanImage,
    className: "destination-aswan",
  },
  {
    id: 6,
    region: "MEDITERRANEAN",
    name: "Alexandria",
    filterDestination: "Alexandria",
    image: alexandriaImage,
    className: "destination-alexandria",
  },
  {
    id: 7,
    region: "SINAI PENINSULA",
    name: "Dahab & Sinai",
    filterDestination: "Dahab",
    image: dahabImage,
    className: "destination-dahab",
  },
];

function Destinations() {
  return (
    <section className="destinations-section" id="destinations">
      <div className="destinations-container">
        {/* Section Heading */}
        <div className="destinations-header">
          <h2>Where Will Egypt Take You?</h2>

          <p>
            From the ancient wonders of the south to the breathtaking Red Sea
            coast, every region tells a different chapter of Egypt's story.
          </p>
        </div>

        {/* Destination Cards */}
        <div className="destinations-grid">
          {destinations.map((destination) => (
            <Link
              to={`/trips?destination=${encodeURIComponent(
                destination.filterDestination
              )}`}
              className={`destination-card ${destination.className}`}
              key={destination.id}
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="destination-image"
              />

              <div className="destination-overlay"></div>

              <div className="destination-content">
                <span className="destination-region">
                  {destination.region}
                </span>

                <h3>{destination.name}</h3>
              </div>

              <span className="destination-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Destinations;