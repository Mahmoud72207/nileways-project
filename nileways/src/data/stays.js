import cairoImage from "../assets/images/TripsImgs/cairo.jpg";
import pyramidsImage from "../assets/images/TripsImgs/pyramids.jpg";
import luxorImage from "../assets/images/TripsImgs/luxor.jpg";
import aswanImage from "../assets/images/TripsImgs/aswan.jpg";
import alexandriaImage from "../assets/images/TripsImgs/alexandria.jpg";
import hurghadaImage from "../assets/images/TripsImgs/hurghada.jpg";
import sharmImage from "../assets/images/TripsImgs/sharm.jpg";
import dahabImage from "../assets/images/TripsImgs/dahab.jpg";
import siwaImage from "../assets/images/TripsImgs/siwa.jpg";
import fayoumImage from "../assets/images/TripsImgs/fayoum.jpg";
import whiteDesertImage from "../assets/images/TripsImgs/white-desert.jpg";
import nileCruiseImage from "../assets/images/TripsImgs/nile-cruise.jpg";

// NOTE: text, prices and ratings follow the Figma design.
// The images are TEMPORARY placeholders taken from the existing Trips images:
// replace each `image` with the real stay photo (put it in src/assets/images/StaysImgs/).
// `keywords` only help the search box (Pool, Beach, Nile View, Luxury...).
const stays = [
  {
    id: 1,
    slug: "pyramids-view-boutique-hotel",
    name: "Pyramids View Boutique Hotel",
    type: "Hotel",
    destination: "Giza",
    area: "Giza Antiquities",
    nights: 3,
    rating: 4.9,
    pricePerNight: 290,
    description:
      "Wake up to breathtaking views of the Great Pyramids in a beautifully designed boutique hotel.",
    keywords: "pyramids view luxury boutique",
    image: pyramidsImage,
  },
  {
    id: 2,
    slug: "nile-serenity-hotel",
    name: "Nile Serenity Hotel",
    type: "Hotel",
    destination: "Aswan",
    area: "Upper Nile River",
    nights: 2,
    rating: 4.8,
    pricePerNight: 180,
    description:
      "Enjoy peaceful Nile views and the timeless beauty of southern Egypt.",
    keywords: "nile view river pool",
    image: aswanImage,
  },
  {
    id: 3,
    slug: "royal-thebes-hotel",
    name: "Royal Thebes Hotel",
    type: "Hotel",
    destination: "Luxor",
    area: "Thebes West Bank",
    nights: 3,
    rating: 4.9,
    pricePerNight: 150,
    description:
      "Experience elegant accommodation close to the ancient wonders of Luxor.",
    keywords: "luxury nile view pool",
    image: luxorImage,
  },
  {
    id: 4,
    slug: "coral-bay-resort",
    name: "Coral Bay Resort",
    type: "Resort",
    destination: "Hurghada",
    area: "Red Sea Coast",
    nights: 4,
    rating: 4.8,
    pricePerNight: 220,
    description:
      "Relax by crystal-clear waters and enjoy a beautiful beachfront escape.",
    keywords: "beach pool sea luxury",
    image: hurghadaImage,
  },
  {
    id: 5,
    slug: "red-sea-paradise",
    name: "Red Sea Paradise",
    type: "Resort",
    destination: "Sharm El Sheikh",
    area: "Sinai Peninsula",
    nights: 3,
    rating: 4.9,
    pricePerNight: 250,
    description:
      "Discover stunning sea views, relaxing pools, and unforgettable coastal experiences.",
    keywords: "beach pool sea luxury",
    image: sharmImage,
  },
  {
    id: 6,
    slug: "blue-lagoon-chalet",
    name: "Blue Lagoon Chalet",
    type: "Chalet",
    destination: "Dahab",
    area: "Sinai Coast",
    nights: 2,
    rating: 4.7,
    pricePerNight: 95,
    description:
      "A peaceful seaside escape with beautiful views and a relaxed atmosphere.",
    keywords: "beach sea lagoon",
    image: dahabImage,
  },
  {
    id: 7,
    slug: "mediterranean-pearl-hotel",
    name: "Mediterranean Pearl Hotel",
    type: "Hotel",
    destination: "Alexandria",
    area: "Mediterranean Sea",
    nights: 2,
    rating: 4.8,
    pricePerNight: 130,
    description:
      "Enjoy Mediterranean charm and relaxing views along Alexandria's coastline.",
    keywords: "sea view beach",
    image: alexandriaImage,
  },
  {
    id: 8,
    slug: "downtown-heritage-suites",
    name: "Downtown Heritage Suites",
    type: "Hotel",
    destination: "Cairo",
    area: "Historic City Center",
    nights: 3,
    rating: 4.7,
    pricePerNight: 110,
    description:
      "Stay close to Cairo's vibrant streets, cultural landmarks, and historic attractions.",
    keywords: "heritage city center",
    image: cairoImage,
  },
  {
    id: 9,
    slug: "lagoon-escape-villa",
    name: "Lagoon Escape Villa",
    type: "Villa",
    destination: "El Gouna",
    area: "Private Waterways",
    nights: 4,
    rating: 4.9,
    pricePerNight: 320,
    description:
      "Enjoy a private villa surrounded by beautiful lagoons and peaceful scenery.",
    keywords: "private pool lagoon luxury",
    image: nileCruiseImage,
  },
  {
    id: 10,
    slug: "desert-moon-retreat",
    name: "Desert Moon Retreat",
    type: "Chalet",
    destination: "Siwa Oasis",
    area: "Western Desert",
    nights: 2,
    rating: 4.8,
    pricePerNight: 85,
    description:
      "Experience a unique desert retreat surrounded by nature and traditional Siwan architecture.",
    keywords: "desert oasis nature",
    image: siwaImage,
  },
  {
    id: 11,
    slug: "azure-reef-resort",
    name: "Azure Reef Resort",
    type: "Resort",
    destination: "Marsa Alam",
    area: "Southern Coast",
    nights: 4,
    rating: 4.9,
    pricePerNight: 270,
    description:
      "Escape to a beautiful Red Sea destination with exceptional coastal scenery.",
    keywords: "beach reef sea pool luxury",
    image: whiteDesertImage,
  },
  {
    id: 12,
    slug: "lakeview-eco-villa",
    name: "Lakeview Eco Villa",
    type: "Villa",
    destination: "Fayoum",
    area: "Lake Qarun Oasis",
    nights: 2,
    rating: 4.8,
    pricePerNight: 160,
    description:
      "Enjoy a relaxing nature-inspired stay overlooking the beautiful landscapes of Fayoum.",
    keywords: "lake nature eco pool",
    image: fayoumImage,
  },
];

// Tabs & "Accommodation" dropdown share the same values
export const stayTypes = ["All Stays", "Hotels", "Chalets", "Villas", "Resorts"];

// Singular type stored on each stay  ->  plural tab label
export const typeLabels = {
  Hotel: "Hotels",
  Chalet: "Chalets",
  Villa: "Villas",
  Resort: "Resorts",
};

export default stays;
