import pyramidsImage from "../assets/images/TripsImgs/pyramids.jpg";
import luxorImage from "../assets/images/TripsImgs/luxor.jpg";
import aswanImage from "../assets/images/TripsImgs/aswan.jpg";
import alexandriaImage from "../assets/images/TripsImgs/alexandria.jpg";
import whiteDesertImage from "../assets/images/TripsImgs/white-desert.jpg";
import hurghadaImage from "../assets/images/TripsImgs/hurghada.jpg";
import siwaImage from "../assets/images/TripsImgs/siwa.jpg";
import fayoumImage from "../assets/images/TripsImgs/fayoum.jpg";
import sharmImage from "../assets/images/TripsImgs/sharm.jpg";
import dahabImage from "../assets/images/TripsImgs/dahab.jpg";
import cairoImage from "../assets/images/TripsImgs/cairo.jpg";
import nileCruiseImage from "../assets/images/TripsImgs/nile-cruise.jpg";

const trips = [
  {
    id: 1,
    slug: "pyramids-of-giza",
    title: "Discover the Pyramids of Giza",
    destination: "Cairo & Giza",
    locationLabel: "Cairo & Giza",
    heroLocation: "Cairo & Giza, Egypt",
    eyebrow: "CURATED PRIVATE ITINERARY · EGYPT CLASSIC",
    category: "Historical",
    tripStyle: "Historical & Cultural",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 1,
    price: 65,
    rating: 4.9,
    image: pyramidsImage,
    description:
      "Explore the Great Pyramids and the iconic Great Sphinx on an unforgettable journey through ancient Egyptian history.",
    overview:
      "Step into the story of ancient Egypt as you explore the legendary Pyramids of Giza, stand before the enigmatic Great Sphinx, and uncover millennia of royal history. Accompanied by a private Egyptologist, this curated full-day journey blends iconic wonders, panoramic desert viewpoints, and authentic Egyptian hospitality.",
    highlights: [
      {
        icon: "landmark",
        title: "The Great Pyramids & Sphinx",
        description:
          "Discover the legendary monuments and celestial alignment of the Giza Plateau.",
      },
      {
        icon: "compass",
        title: "Panoramic Plateau Viewpoint",
        description:
          "Capture sweeping desert views of all nine pyramids rising from the golden sands.",
      },
      {
        icon: "building",
        title: "Valley Temple of Khafre",
        description:
          "Walk through the remarkably preserved granite temple used for royal mummification.",
      },
      {
        icon: "utensils",
        title: "Authentic Egyptian Lunch",
        description:
          "Savor traditional local cuisine at a curated restaurant overlooking the plateau.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "MORNING TO SUNSET",
        title: "Day 01 · The Pyramids of Giza & Sphinx",
        description:
          "Begin your journey at the legendary Giza Plateau with private door-to-door pickup. Explore the Great Pyramids of Khufu, Khafre, and Menkaure, stand before the Great Sphinx, enjoy a curated local lunch, and conclude with panoramic desert views before returning to your hotel.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE TRANSPORTATION",
        description: "Private luxury air-conditioned vehicle throughout the day.",
      },
      {
        icon: "userCheck",
        title: "EGYPTOLOGIST TOUR GUIDE",
        description: "Professional English-speaking licensed archaeologist guide.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Authentic gourmet Egyptian lunch during your expedition.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR TRANSFERS",
        description: "Full hotel pickup and drop-off in Cairo & Giza districts.",
      },
      {
        icon: "ticket",
        title: "ALL MONUMENTS & SITES",
        description: "Full-access entrance tickets to the Giza Plateau attractions.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Complimentary chilled bottled water and cold towels.",
      },
    ],
    notIncluded: [
      "Personal expenses & souvenirs",
      "Optional pyramid interior tickets",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 2,
    slug: "luxor-ancient-wonders",
    title: "Luxor Ancient Wonders",
    destination: "Luxor",
    locationLabel: "Luxor",
    heroLocation: "Luxor, Upper Egypt",
    eyebrow: "CURATED PRIVATE ITINERARY · THEBES HERITAGE",
    category: "Historical",
    tripStyle: "Historical & Archaeological",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 2,
    price: 120,
    rating: 4.9,
    image: luxorImage,
    description:
      "Discover Karnak Temple, Luxor Temple, and the magnificent Valley of the Kings.",
    overview:
      "Journey to ancient Thebes, the world's greatest open-air museum. Over two immersive days, explore the colossal hypostyle hall of Karnak, walk the Avenue of Sphinxes at sunset, and descend into the richly painted royal tombs of the Valley of the Kings with an expert Egyptologist.",
    highlights: [
      {
        icon: "landmark",
        title: "Valley of the Kings",
        description:
          "Enter the hidden subterranean tombs of New Kingdom pharaohs on the West Bank.",
      },
      {
        icon: "building",
        title: "Karnak Temple Complex",
        description:
          "Walk beneath 134 towering sandstone columns in Egypt's largest temple sanctuary.",
      },
      {
        icon: "sun",
        title: "Temple of Hatshepsut",
        description:
          "Admire the dramatic terraced mortuary temple carved into the cliffs of Deir el-Bahari.",
      },
      {
        icon: "compass",
        title: "Luxor Temple at Dusk",
        description:
          "Experience illuminated colonnades and ancient obelisks along the Nile corniche.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "EAST BANK SANCTUARIES",
        title: "Day 01 · Karnak & Luxor Temples",
        description:
          "Explore the vast religious complex of Karnak in the morning, followed by a riverside lunch. As golden hour settles over the Nile, walk the sacred Avenue of Sphinxes into the illuminated courts of Luxor Temple.",
      },
      {
        day: "02",
        tag: "WEST BANK NECROPOLIS",
        title: "Day 02 · Valley of the Kings & Hatshepsut",
        description:
          "Cross to the West Bank to explore the royal tombs in the Valley of the Kings, visit the architectural masterpiece of Queen Hatshepsut's temple, and stop by the towering Colossi of Memnon.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE TRANSPORTATION",
        description: "Private air-conditioned vehicle across East & West Banks.",
      },
      {
        icon: "userCheck",
        title: "EGYPTOLOGIST TOUR GUIDE",
        description: "Dedicated licensed Egyptologist throughout both days.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Daily authentic Upper Egyptian lunch at curated venues.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR TRANSFERS",
        description: "Seamless pickup and drop-off from your Luxor hotel or boat.",
      },
      {
        icon: "ticket",
        title: "ALL MONUMENTS & SITES",
        description: "Standard admission tickets to all listed temples and tombs.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Chilled bottled water and refreshments provided daily.",
      },
    ],
    notIncluded: [
      "Personal expenses & souvenirs",
      "Optional Tutankhamun tomb entry",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 3,
    slug: "aswan-nile-experience",
    title: "Aswan Nile Experience",
    destination: "Aswan",
    locationLabel: "Aswan",
    heroLocation: "Aswan & Nubia, Egypt",
    eyebrow: "CURATED PRIVATE ITINERARY · NUBIAN CHARM",
    category: "Cultural",
    tripStyle: "Cultural & Scenic",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 2,
    price: 110,
    rating: 4.8,
    image: aswanImage,
    description:
      "Experience Nubian culture, beautiful Nile views, and the peaceful atmosphere of Aswan.",
    overview:
      "Unwind in Egypt's sunniest southern jewel, where granite boulders meet sapphire Nile waters. Sail by traditional wooden felucca around Elephantine Island, visit the island sanctuary of Philae Temple, and experience vibrant Nubian hospitality in colorful riverside villages.",
    highlights: [
      {
        icon: "landmark",
        title: "Philae Island Temple",
        description:
          "Reach the romantic island temple dedicated to Goddess Isis by private motorboat.",
      },
      {
        icon: "ship",
        title: "Sunset Felucca Sail",
        description:
          "Glide silently past Kitchener's Botanical Island as the sun sets over desert dunes.",
      },
      {
        icon: "building",
        title: "Nubian Village Immersion",
        description:
          "Discover hand-painted Nubian homes, local spices, and warm traditional hospitality.",
      },
      {
        icon: "compass",
        title: "The Unfinished Obelisk",
        description:
          "Inspect ancient quarrying techniques at Aswan's historic pink granite quarries.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "ISLAND TEMPLES & QUARRIES",
        title: "Day 01 · Philae Temple & Unfinished Obelisk",
        description:
          "Board a private motorboat to Agilkia Island to explore the Temple of Philae, then visit the Aswan High Dam and the colossal Unfinished Obelisk before enjoying a Nile-view lunch.",
      },
      {
        day: "02",
        tag: "NUBIA & THE NILE",
        title: "Day 02 · Felucca Cruise & Nubian Village",
        description:
          "Sail along the First Cataract on a traditional felucca, wander through the lush Botanical Gardens, and spend the afternoon experiencing authentic culture and tea in a Nubian village.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE TRANSPORTATION",
        description: "Air-conditioned vehicle plus private Nile motorboat transfers.",
      },
      {
        icon: "userCheck",
        title: "LOCAL CULTURAL GUIDE",
        description: "Expert licensed guide fluent in Egyptian & Nubian heritage.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Traditional Nubian feast and riverside lunch experiences.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR TRANSFERS",
        description: "Full pickup and drop-off at your Aswan accommodation.",
      },
      {
        icon: "ticket",
        title: "ALL MONUMENTS & BOATS",
        description: "All site entrance fees and private felucca sailing included.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Hibiscus welcome drinks and chilled bottled water daily.",
      },
    ],
    notIncluded: [
      "Personal expenses & handicrafts",
      "Optional Abu Simbel excursion",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 4,
    slug: "alexandria-heritage-tour",
    title: "Alexandria Heritage Tour",
    destination: "Alexandria",
    locationLabel: "Alexandria",
    heroLocation: "Alexandria, Mediterranean Coast",
    eyebrow: "CURATED PRIVATE ITINERARY · PEARL OF THE MEDITERRANEAN",
    category: "Historical",
    tripStyle: "Historical & Coastal",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 1,
    price: 55,
    rating: 4.7,
    image: alexandriaImage,
    description:
      "Explore Alexandria's historic landmarks, Mediterranean atmosphere, and cultural treasures.",
    overview:
      "Trace the Greco-Roman and Mediterranean legacy of the city founded by Alexander the Great. From subterranean Roman catacombs to the seafront Citadel of Qaitbay and the architectural marvel of the Bibliotheca Alexandrina, experience coastal elegance and timeless history in a single day.",
    highlights: [
      {
        icon: "building",
        title: "Bibliotheca Alexandrina",
        description:
          "Explore the striking modern tribute to the ancient Great Library of Alexandria.",
      },
      {
        icon: "landmark",
        title: "Citadel of Qaitbay",
        description:
          "Walk the 15th-century coastal fortress built atop the ancient Lighthouse ruins.",
      },
      {
        icon: "compass",
        title: "Catacombs of Kom El Shoqafa",
        description:
          "Descend into a fascinating fusion of Pharaonic, Greek, and Roman funerary art.",
      },
      {
        icon: "utensils",
        title: "Mediterranean Seafood Dining",
        description:
          "Enjoy fresh coastal catch overlooking the sweeping Alexandria Corniche.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "COASTAL HERITAGE",
        title: "Day 01 · Greco-Roman Wonders & The Corniche",
        description:
          "Visit the Catacombs of Kom El Shoqafa and Pompey's Pillar in the morning, enjoy a fresh seafood lunch by the harbor, and spend the afternoon exploring the Citadel of Qaitbay and the Bibliotheca Alexandrina.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE TRANSPORTATION",
        description: "Comfortable air-conditioned vehicle for the full coastal tour.",
      },
      {
        icon: "userCheck",
        title: "HISTORIAN TOUR GUIDE",
        description: "Licensed specialist in Greco-Roman & Alexandrian history.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Fresh Mediterranean seafood lunch overlooking the sea.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR TRANSFERS",
        description: "Pickup and drop-off from your hotel in Alexandria or Cairo.",
      },
      {
        icon: "ticket",
        title: "ALL MONUMENTS & SITES",
        description: "Entrance fees to all historical landmarks and library halls.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Bottled water and refreshments throughout your journey.",
      },
    ],
    notIncluded: [
      "Personal expenses & souvenirs",
      "Optional Montaza Palace gardens entry",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 5,
    slug: "white-desert-adventure",
    title: "White Desert Adventure",
    destination: "White Desert",
    locationLabel: "White Desert",
    heroLocation: "Bahariya & White Desert, Western Desert",
    eyebrow: "CURATED PRIVATE EXPEDITION · SAHARA STARLIGHT",
    category: "Adventure",
    tripStyle: "Desert Expedition & Camping",
    groupType: "Private Party",
    partyCapacity: "1–6 Travelers",
    duration: 2,
    price: 150,
    rating: 4.9,
    image: whiteDesertImage,
    description:
      "Discover surreal white rock formations and enjoy an unforgettable desert camping experience.",
    overview:
      "Venture deep into Egypt's Western Desert where wind-sculpted chalk formations glow beneath a canopy of a million stars. Traverse the volcanic peaks of the Black Desert, sparkle at Crystal Mountain, and spend an unforgettable night at a private Bedouin desert camp.",
    highlights: [
      {
        icon: "compass",
        title: "Chalk Rock Sculptures",
        description:
          "Wander among surreal mushroom and monolith chalk formations at sunset.",
      },
      {
        icon: "sparkles",
        title: "Starlit Desert Camp",
        description:
          "Dine by campfire and sleep beneath pristine, zero-light-pollution Sahara skies.",
      },
      {
        icon: "sun",
        title: "Black Desert & Crystal Mountain",
        description:
          "Explore volcanic iron-capped hills and quartz-encrusted desert ridges.",
      },
      {
        icon: "car",
        title: "4x4 Dune & Valley Safari",
        description:
          "Traverse off-road desert tracks and golden sand dunes in a private 4x4 cruiser.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "INTO THE SAHARA",
        title: "Day 01 · Black Desert, Crystal Mountain & Camp",
        description:
          "Meet your 4x4 desert crew in Bahariya Oasis, explore the Black Desert, Crystal Mountain, and Agabat Valley, and arrive at the White Desert before sunset to set up private camp and enjoy a Bedouin dinner.",
      },
      {
        day: "02",
        tag: "DESERT DAWN & HOT SPRINGS",
        title: "Day 02 · Sunrise Formations & Oasis Springs",
        description:
          "Wake to sunrise painting the white chalk formations gold, enjoy breakfast in the open desert, unwind at natural desert hot springs, and return comfortably to Bahariya.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE 4X4 EXPEDITION",
        description: "Equipped Toyota Land Cruiser with experienced desert driver.",
      },
      {
        icon: "userCheck",
        title: "BEDOUIN DESERT GUIDE",
        description: "Local Sahara navigator and expedition host throughout.",
      },
      {
        icon: "utensils",
        title: "ALL EXPEDITION MEALS",
        description: "Freshly cooked Bedouin dinner, breakfast, and desert lunches.",
      },
      {
        icon: "mapPin",
        title: "PRIVATE CAMPING GEAR",
        description: "Tents, thick mattresses, sleeping bags, and campfire setup.",
      },
      {
        icon: "ticket",
        title: "NATIONAL PARK PERMITS",
        description: "All White Desert Protectorate entry fees and permits.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Bedouin mint tea, coffee, and ample bottled water.",
      },
    ],
    notIncluded: [
      "Personal expenses & tips",
      "Optional sandboarding gear rental",
      "Discretionary crew gratuities",
    ],
  },
  {
    id: 6,
    slug: "hurghada-red-sea-escape",
    title: "Hurghada Red Sea Escape",
    destination: "Hurghada",
    locationLabel: "Hurghada",
    heroLocation: "Hurghada, Red Sea Riviera",
    eyebrow: "CURATED PRIVATE ESCAPE · RED SEA SERENITY",
    category: "Relaxation",
    tripStyle: "Coastal & Marine Leisure",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 3,
    price: 180,
    rating: 4.8,
    image: hurghadaImage,
    description:
      "Relax by crystal-clear waters and enjoy the beautiful beaches of the Red Sea.",
    overview:
      "Escape to the turquoise waters of the Red Sea for three days of effortless coastal rejuvenation. Charter a private yacht to Giftun Island's white sandbars, snorkel vibrant coral gardens teeming with marine life, and unwind at sunset along Hurghada's scenic marina.",
    highlights: [
      {
        icon: "ship",
        title: "Private Giftun Island Yacht",
        description:
          "Anchor off powder-soft sandbars surrounded by crystal-clear turquoise lagoons.",
      },
      {
        icon: "waves",
        title: "Coral Reef Snorkeling",
        description:
          "Swim alongside colorful reef fish in sheltered Red Sea coral sanctuaries.",
      },
      {
        icon: "sun",
        title: "Sunset Marina Promenade",
        description:
          "Stroll the waterfront marina with curated dining and sea-breeze views.",
      },
      {
        icon: "sparkles",
        title: "Unrushed Beachfront Leisure",
        description:
          "Enjoy dedicated free time for spa treatments or seaside relaxation.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "COASTAL ARRIVAL",
        title: "Day 01 · Red Sea Welcome & Marina Evening",
        description:
          "Arrive with private airport or hotel transfer, settle into the coastal rhythm, and enjoy a relaxed evening stroll and seafood dinner along Hurghada Marina.",
      },
      {
        day: "02",
        tag: "MARINE SANCTUARY",
        title: "Day 02 · Private Yacht to Giftun Island",
        description:
          "Spend a full day at sea aboard a private boat stopping at two pristine coral reefs for guided snorkeling, followed by beach relaxation and fresh lunch onboard.",
      },
      {
        day: "03",
        tag: "LEISURE & DEPARTURE",
        title: "Day 03 · Morning Seaside Calm",
        description:
          "Enjoy a slow morning by the Red Sea shore before your private transfer concludes your coastal escape.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE TRANSFERS",
        description: "Private air-conditioned transfers throughout your stay.",
      },
      {
        icon: "ship",
        title: "PRIVATE BOAT CHARTER",
        description: "Full-day private yacht excursion to Giftun Island reefs.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Fresh onboard yacht lunch and welcome coastal dinner.",
      },
      {
        icon: "userCheck",
        title: "MARINE SNORKEL GUIDE",
        description: "Certified marine guide and full snorkeling equipment.",
      },
      {
        icon: "ticket",
        title: "MARINE PARK FEES",
        description: "All Red Sea island and protectorate conservation fees.",
      },
      {
        icon: "sparkles",
        title: "ONBOARD REFRESHMENTS",
        description: "Fresh juices, soft drinks, bottled water, and beach towels.",
      },
    ],
    notIncluded: [
      "Hotel accommodation",
      "Optional scuba diving sessions",
      "Discretionary crew gratuities",
    ],
  },
  {
    id: 7,
    slug: "siwa-oasis-discovery",
    title: "Siwa Oasis Discovery",
    destination: "Siwa Oasis",
    locationLabel: "Siwa Oasis",
    heroLocation: "Siwa Oasis, Great Sand Sea",
    eyebrow: "CURATED PRIVATE JOURNEY · ANCIENT OASIS",
    category: "Cultural",
    tripStyle: "Cultural & Desert Heritage",
    groupType: "Private Party",
    partyCapacity: "1–6 Travelers",
    duration: 3,
    price: 190,
    rating: 4.9,
    image: siwaImage,
    description:
      "Discover traditional Siwan culture, natural springs, and breathtaking desert landscapes.",
    overview:
      "Journey to Egypt's most remote and enchanting oasis on the edge of the Great Sand Sea. Float effortlessly in buoyant turquoise salt lakes, explore the mud-brick Shali Fortress, visit the Oracle Temple of Amun, and watch the sun dip behind golden dunes at Fatnas Island.",
    highlights: [
      {
        icon: "waves",
        title: "Crystal Salt Lakes & Cleopatra Spring",
        description:
          "Float effortlessly in mineral-rich turquoise pools framed by date palms.",
      },
      {
        icon: "landmark",
        title: "Shali Fortress & Oracle Temple",
        description:
          "Explore 13th-century kershef architecture and the ancient temple visited by Alexander.",
      },
      {
        icon: "car",
        title: "Great Sand Sea 4x4 Safari",
        description:
          "Ride sweeping sand dunes to hidden cold and hot desert springs.",
      },
      {
        icon: "sun",
        title: "Fatnas Island Sunset",
        description:
          "Sip Siwan lemongrass tea while watching reflections across Birket Siwa.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "OASIS HERITAGE",
        title: "Day 01 · Shali Fortress & Fatnas Sunset",
        description:
          "Begin with a guided walk through the historic Shali Fortress and Siwa's artisan markets, followed by sunset tea overlooking the palm-fringed lake at Fatnas Island.",
      },
      {
        day: "02",
        tag: "SALT LAKES & ORACLE",
        title: "Day 02 · Temple of the Oracle & Salt Pools",
        description:
          "Visit the Temple of the Oracle of Amun and the Mountain of the Dead, then spend the afternoon floating in Siwa's famed turquoise salt lakes and bathing in Cleopatra's Spring.",
      },
      {
        day: "03",
        tag: "GREAT SAND SEA",
        title: "Day 03 · 4x4 Dune Expedition & Bir Wahed",
        description:
          "Head into the Great Sand Sea by 4x4 for dune bashing, sandboarding, and a dip in the desert hot spring of Bir Wahed before a traditional Siwan dinner.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE 4X4 & TRANSFERS",
        description: "Private oasis transport and Great Sand Sea 4x4 expedition.",
      },
      {
        icon: "userCheck",
        title: "LOCAL SIWAN GUIDE",
        description: "Knowledgeable local host sharing Amazigh-Siwan traditions.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Authentic Siwan tagine lunches and desert campfire dinner.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR PICKUP",
        description: "Full transfers from your Siwa eco-lodge or hotel.",
      },
      {
        icon: "ticket",
        title: "ALL SITES & SPRINGS",
        description: "All archaeological entry fees and desert safari permits.",
      },
      {
        icon: "sparkles",
        title: "OASIS REFRESHMENTS",
        description: "Siwan dates, herbal tea, and bottled water daily.",
      },
    ],
    notIncluded: [
      "Eco-lodge accommodation",
      "Personal expenses & olive oil products",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 8,
    slug: "fayoum-nature-retreat",
    title: "Fayoum Nature Retreat",
    destination: "Fayoum",
    locationLabel: "Fayoum",
    heroLocation: "Fayoum Oasis & Wadi El Rayan, Egypt",
    eyebrow: "CURATED PRIVATE RETREAT · LAKES & DUNES",
    category: "Relaxation",
    tripStyle: "Nature & Slow Travel",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 2,
    price: 95,
    rating: 4.7,
    image: fayoumImage,
    description:
      "Enjoy peaceful lakes, beautiful nature, and the unique landscapes of Wadi El Rayan.",
    overview:
      "Just beyond Cairo lies a serene sanctuary of shimmering lakes, desert waterfalls, and artisan pottery studios. Discover the ancient whale fossils of Wadi El Hitan, ride across the dunes to Magic Lake, and unwind in the leafy lanes of Tunis Village.",
    highlights: [
      {
        icon: "compass",
        title: "Wadi El Hitan (Valley of the Whales)",
        description:
          "Explore a UNESCO World Heritage site preserving 40-million-year-old marine fossils.",
      },
      {
        icon: "waves",
        title: "Magic Lake & Wadi El Rayan",
        description:
          "Admire desert waterfalls and dunes descending straight into shimmering waters.",
      },
      {
        icon: "building",
        title: "Tunis Village Pottery Studios",
        description:
          "Visit renowned ceramic workshops overlooking Lake Qarun's migratory birds.",
      },
      {
        icon: "utensils",
        title: "Farm-to-Table Oasis Dining",
        description:
          "Enjoy fresh rural Egyptian dishes in tranquil garden surroundings.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "DESERT LAKES & FOSSILS",
        title: "Day 01 · Wadi El Rayan, Magic Lake & Wadi El Hitan",
        description:
          "Journey into the desert protectorate by 4x4 to visit the waterfalls of Wadi El Rayan, the UNESCO fossil trails of Wadi El Hitan, and sunset over Magic Lake.",
      },
      {
        day: "02",
        tag: "ARTISAN VILLAGE LIFE",
        title: "Day 02 · Tunis Village & Lake Qarun",
        description:
          "Spend a peaceful morning exploring Tunis Village's pottery studios, enjoy a lakeside brunch, and take a quiet boat ride along Lake Qarun before returning.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE 4X4 & VEHICLE",
        description: "Private transfer from Cairo plus 4x4 access inside the reserves.",
      },
      {
        icon: "userCheck",
        title: "NATURE & HERITAGE GUIDE",
        description: "Dedicated guide for natural reserves and Tunis Village.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Authentic Fayoumi countryside lunches on both days.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR TRANSFERS",
        description: "Round-trip pickup and drop-off from Cairo or Giza.",
      },
      {
        icon: "ticket",
        title: "PROTECTORATE TICKETS",
        description: "All Wadi El Rayan and Wadi El Hitan entry fees.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Bottled water, tea, and snacks throughout the retreat.",
      },
    ],
    notIncluded: [
      "Overnight lodge stay",
      "Pottery purchases & souvenirs",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 9,
    slug: "sharm-el-sheikh-family-escape",
    title: "Sharm El Sheikh Family Escape",
    destination: "Sharm El Sheikh",
    locationLabel: "Sharm El Sheikh",
    heroLocation: "Sharm El Sheikh, South Sinai",
    eyebrow: "CURATED FAMILY ITINERARY · SINAI RIVIERA",
    category: "Family",
    tripStyle: "Family & Marine Adventure",
    groupType: "Private Family Party",
    partyCapacity: "2–10 Travelers",
    duration: 4,
    price: 220,
    rating: 4.8,
    image: sharmImage,
    description:
      "Enjoy family-friendly beaches, exciting activities, and relaxing moments by the Red Sea.",
    overview:
      "Designed for effortless multi-generational fun, this four-day Sinai getaway pairs calm, shallow coral bays with gentle desert adventures. Explore Ras Mohammed National Park by private boat, enjoy a Bedouin starlight evening, and keep plenty of unhurried beach time for everyone.",
    highlights: [
      {
        icon: "ship",
        title: "Ras Mohammed Family Boat Day",
        description:
          "Safe, shallow reef snorkeling and white-sand stops suitable for all ages.",
      },
      {
        icon: "sparkles",
        title: "Sinai Desert Bedouin Evening",
        description:
          "Gentle camel rides, stargazing, and family-friendly Sinai hospitality.",
      },
      {
        icon: "waves",
        title: "Semi-Submarine Reef Discovery",
        description:
          "View vibrant coral walls from panoramic underwater windows without getting wet.",
      },
      {
        icon: "compass",
        title: "SOHO Square & Old Market",
        description:
          "Evening walks through lively fountains, cafes, and colorful Sinai bazaars.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "SINAI WELCOME",
        title: "Day 01 · Arrival & Naama Bay Promenade",
        description:
          "Arrive with private family van transfer and enjoy a relaxed evening welcome dinner along Sharm El Sheikh's palm-lined bay.",
      },
      {
        day: "02",
        tag: "MARINE WONDERLAND",
        title: "Day 02 · Ras Mohammed Private Boat Excursion",
        description:
          "Cruise the crystal waters of Ras Mohammed National Park with dedicated snorkel guides, shallow reef stops, and a freshly prepared family lunch onboard.",
      },
      {
        day: "03",
        tag: "REEFS & DESERT STARS",
        title: "Day 03 · Underwater Panorama & Bedouin Dinner",
        description:
          "Board a semi-submarine in the morning to admire coral gardens, followed by a sunset desert excursion with Bedouin tea, dinner, and telescope stargazing.",
      },
      {
        day: "04",
        tag: "BEACH LEISURE",
        title: "Day 04 · Morning Shore & Departure",
        description:
          "Enjoy a final leisurely morning by the Red Sea before your private transfer to the airport.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE FAMILY VAN",
        description: "Spacious air-conditioned vehicle for all family transfers.",
      },
      {
        icon: "userCheck",
        title: "DEDICATED FAMILY HOST",
        description: "Attentive local guide experienced with family itineraries.",
      },
      {
        icon: "utensils",
        title: "CURATED FAMILY MEALS",
        description: "Yacht lunch and Bedouin desert dinner included.",
      },
      {
        icon: "ship",
        title: "PRIVATE BOAT & SUBMARINE",
        description: "All marine excursions and snorkeling gear for adults & kids.",
      },
      {
        icon: "ticket",
        title: "NATIONAL PARK TICKETS",
        description: "Ras Mohammed entry permits and activity passes.",
      },
      {
        icon: "sparkles",
        title: "DAILY REFRESHMENTS",
        description: "Chilled water, juices, and snacks throughout all tours.",
      },
    ],
    notIncluded: [
      "Resort accommodation",
      "Personal expenses & souvenirs",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 10,
    slug: "dahab-coastal-adventure",
    title: "Dahab Coastal Adventure",
    destination: "Dahab",
    locationLabel: "Dahab",
    heroLocation: "Dahab, Gulf of Aqaba",
    eyebrow: "CURATED PRIVATE EXPEDITION · GULF OF AQABA",
    category: "Adventure",
    tripStyle: "Active Coastal & Canyon",
    groupType: "Private Party",
    partyCapacity: "1–6 Travelers",
    duration: 2,
    price: 130,
    rating: 4.8,
    image: dahabImage,
    description:
      "Explore the beautiful coastline, discover underwater wonders, and enjoy outdoor adventures.",
    overview:
      "Experience the laid-back bohemian spirit and dramatic mountain-meets-sea scenery of Dahab. Snorkel the world-renowned coral walls of the Blue Hole, ride along the shoreline to the Blue Lagoon, and hike through the sculpted sandstone walls of the Colored Canyon.",
    highlights: [
      {
        icon: "waves",
        title: "Blue Hole & Canyon Reefs",
        description:
          "Snorkel dramatic drop-offs and kaleidoscope coral gardens in crystal visibility.",
      },
      {
        icon: "compass",
        title: "Blue Lagoon Coastal Escape",
        description:
          "Reach a secluded turquoise lagoon framed by Sinai's rugged granite peaks.",
      },
      {
        icon: "sun",
        title: "Colored Canyon 4x4 & Hike",
        description:
          "Walk through narrow wind-carved sandstone corridors glowing in ochre and rose.",
      },
      {
        icon: "utensils",
        title: "Lighthouse Waterfront Dining",
        description:
          "Unwind on cushions right beside the water along Dahab's iconic promenade.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "REEFS & LAGOON",
        title: "Day 01 · Blue Hole Snorkeling & Blue Lagoon",
        description:
          "Begin with a guided snorkel session at the famous Blue Hole, continue by boat or coastal 4x4 to the serene Blue Lagoon for lunch, and return for sunset at Dahab's Lighthouse.",
      },
      {
        day: "02",
        tag: "SINAI MOUNTAINS",
        title: "Day 02 · Colored Canyon 4x4 Expedition",
        description:
          "Venture inland by 4x4 to hike the vibrant sandstone passages of the Colored Canyon, enjoy Bedouin tea in the mountains, and return to Dahab by afternoon.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE 4X4 & TRANSFERS",
        description: "All coastal and mountain 4x4 transfers throughout Dahab.",
      },
      {
        icon: "userCheck",
        title: "ADVENTURE & REEF GUIDE",
        description: "Certified local Sinai guide for both canyon and marine routes.",
      },
      {
        icon: "utensils",
        title: "CURATED DINING",
        description: "Seaside Bedouin lunch at Blue Lagoon and canyon refreshments.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR PICKUP",
        description: "Pickup and drop-off from your Dahab hotel or camp.",
      },
      {
        icon: "ticket",
        title: "RESERVE & PARK PERMITS",
        description: "All Abu Galum and canyon protectorate entrance fees.",
      },
      {
        icon: "sparkles",
        title: "GEAR & REFRESHMENTS",
        description: "Snorkeling equipment, Bedouin tea, and bottled water.",
      },
    ],
    notIncluded: [
      "Hotel accommodation",
      "Optional scuba diving or kitesurfing lessons",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 11,
    slug: "cairo-cultural-experience",
    title: "Cairo Cultural Experience",
    destination: "Cairo & Giza",
    locationLabel: "Cairo",
    heroLocation: "Historic Cairo, Egypt",
    eyebrow: "CURATED PRIVATE WALK · LIVING HERITAGE",
    category: "Cultural",
    tripStyle: "Cultural & Culinary",
    groupType: "Private Party",
    partyCapacity: "1–8 Travelers",
    duration: 1,
    price: 50,
    rating: 4.7,
    image: cairoImage,
    description:
      "Discover traditional markets, historic streets, local food, and the vibrant culture of Cairo.",
    overview:
      "Immerse yourself in the living heartbeat of Islamic and Coptic Cairo. Wander through medieval stone gates along Al-Muizz Street, admire centuries-old mosques and churches, sample beloved Egyptian street delicacies, and browse copper and spice artisans in Khan El-Khalili.",
    highlights: [
      {
        icon: "landmark",
        title: "Al-Muizz Street Architecture",
        description:
          "Walk an open-air gallery of Fatimid and Mamluk domes, minarets, and palaces.",
      },
      {
        icon: "building",
        title: "Historic Coptic Cairo",
        description:
          "Visit the Hanging Church and ancient sanctuaries tucked behind Roman fortress walls.",
      },
      {
        icon: "compass",
        title: "Khan El-Khalili Artisans",
        description:
          "Explore hidden alleys of brass lanterns, perfumes, and traditional craftsmanship.",
      },
      {
        icon: "utensils",
        title: "Authentic Cairo Food Tasting",
        description:
          "Taste classic koshary, freshly baked baladi bread, and mint tea at historic cafes.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "OLD CAIRO IMMERSION",
        title: "Day 01 · Coptic Cairo, Al-Muizz & Khan El-Khalili",
        description:
          "Start your morning in serene Coptic Cairo, enjoy an authentic local culinary tasting for lunch, and spend the afternoon walking from Bab Al-Futuh down Al-Muizz Street into the vibrant lanes of Khan El-Khalili.",
      },
    ],
    included: [
      {
        icon: "car",
        title: "PRIVATE TRANSPORTATION",
        description: "Air-conditioned vehicle with door-to-door Cairo transfers.",
      },
      {
        icon: "userCheck",
        title: "CULTURAL HISTORIAN GUIDE",
        description: "Expert licensed guide specializing in Cairo's living history.",
      },
      {
        icon: "utensils",
        title: "CULINARY TASTINGS & LUNCH",
        description: "Curated Egyptian lunch plus traditional cafe tea & pastries.",
      },
      {
        icon: "mapPin",
        title: "DOOR-TO-DOOR PICKUP",
        description: "Pickup and drop-off at any Cairo or Giza hotel.",
      },
      {
        icon: "ticket",
        title: "ALL MONUMENT ENTRIES",
        description: "Entrance tickets to Al-Muizz monuments and museums.",
      },
      {
        icon: "sparkles",
        title: "EXPEDITION REFRESHMENTS",
        description: "Bottled water and refreshing hibiscus drink included.",
      },
    ],
    notIncluded: [
      "Personal shopping & souvenirs",
      "Optional evening Nile dinner cruise",
      "Discretionary guide gratuities",
    ],
  },
  {
    id: 12,
    slug: "nile-cruise-journey",
    title: "Nile Cruise Journey",
    destination: "Luxor & Aswan",
    locationLabel: "Luxor & Aswan",
    heroLocation: "Luxor to Aswan, Upper Egypt",
    eyebrow: "CURATED PRIVATE VOYAGE · TIMELESS NILE",
    category: "Relaxation",
    tripStyle: "Luxury Cruise & Heritage",
    groupType: "Private Guided",
    partyCapacity: "1–8 Travelers",
    duration: 5,
    price: 350,
    rating: 4.9,
    image: nileCruiseImage,
    description:
      "Enjoy a scenic Nile cruise connecting Luxor and Aswan with unforgettable views and historic sites.",
    overview:
      "Sail the legendary stretch of the Nile between Luxor and Aswan in timeless comfort. Combining private Egyptologist-led shore excursions at Karnak, Edfu, Kom Ombo, and Philae with unhurried afternoons watching lush riverbanks drift past from the sun deck, this five-day voyage is the quintessential Egyptian journey.",
    highlights: [
      {
        icon: "ship",
        title: "5-Star Nile River Cruiser",
        description:
          "Unwind in panoramic river-view cabins with sun deck pool and gourmet dining.",
      },
      {
        icon: "landmark",
        title: "Luxor & Valley of the Kings",
        description:
          "Explore Karnak, Luxor Temple, and royal West Bank tombs with a private guide.",
      },
      {
        icon: "building",
        title: "Edfu & Kom Ombo Temples",
        description:
          "Step ashore at riverside temples dedicated to Horus and Sobek along the route.",
      },
      {
        icon: "sun",
        title: "Philae Temple & Aswan Sail",
        description:
          "Conclude in Aswan with a boat visit to Philae and a sunset felucca glide.",
      },
    ],
    itinerary: [
      {
        day: "01",
        tag: "EMBARKATION IN LUXOR",
        title: "Day 01 · Karnak & Luxor East Bank",
        description:
          "Board your Nile cruiser in Luxor, enjoy lunch onboard, and explore the grand temples of Karnak and Luxor with your private Egyptologist.",
      },
      {
        day: "02",
        tag: "ROYAL TOMBS & SAILING",
        title: "Day 02 · Valley of the Kings & Esna Lock",
        description:
          "Visit the Valley of the Kings, Hatshepsut Temple, and Colossi of Memnon in the morning, then set sail south toward Edfu.",
      },
      {
        day: "03",
        tag: "RIVERSIDE SANCTUARIES",
        title: "Day 03 · Temples of Edfu & Kom Ombo",
        description:
          "Explore the remarkably preserved Temple of Horus at Edfu and the double riverside Temple of Kom Ombo as the Nile scenery unfolds.",
      },
      {
        day: "04",
        tag: "ARRIVAL IN ASWAN",
        title: "Day 04 · Philae Island & Sunset Felucca",
        description:
          "Arrive in Aswan to visit the island sanctuary of Philae Temple and enjoy a tranquil late-afternoon felucca sail around Elephantine Island.",
      },
      {
        day: "05",
        tag: "DISEMBARKATION",
        title: "Day 05 · Aswan Morning & Farewell Transfer",
        description:
          "Enjoy a final breakfast overlooking the Nile before disembarkation and private transfer to Aswan Airport or your hotel.",
      },
    ],
    included: [
      {
        icon: "ship",
        title: "4 NIGHTS NILE CRUISE",
        description: "Full-board accommodation in a panoramic Nile-view cabin.",
      },
      {
        icon: "userCheck",
        title: "PRIVATE EGYPTOLOGIST",
        description: "Dedicated private guide for all shore excursions.",
      },
      {
        icon: "utensils",
        title: "FULL-BOARD DINING",
        description: "Daily breakfast, lunch, afternoon tea, and dinner onboard.",
      },
      {
        icon: "mapPin",
        title: "ALL PORT TRANSFERS",
        description: "Private transfers in both Luxor and Aswan.",
      },
      {
        icon: "ticket",
        title: "ALL TEMPLE TICKETS",
        description: "Entrance fees to every historical site along the Nile.",
      },
      {
        icon: "sparkles",
        title: "FELUCCA & REFRESHMENTS",
        description: "Private Aswan felucca sail and bottled water on excursions.",
      },
    ],
    notIncluded: [
      "Beverages onboard during meals",
      "Optional Abu Simbel or hot air balloon",
      "Discretionary cruise & guide gratuities",
    ],
  },
];

export default trips;