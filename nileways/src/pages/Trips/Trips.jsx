import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import TripsHero from "../../sections/Trips/Hero/TripsHero";
import TripsFilters from "../../sections/Trips/Filters/TripsFilters";
import TripsList from "../../sections/Trips/TripsList/TripsList";

import "./Trips.css";

const initialFilters = {
  category: "All Types",
  search: "",
  destination: "",
  duration: "",
  budget: "",
};

function Trips() {
  const [searchParams, setSearchParams] = useSearchParams();
  const destinationParam = searchParams.get("destination") || "";

  const [filters, setFilters] = useState({
    ...initialFilters,
    destination: destinationParam,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      destination: destinationParam,
    }));
  }, [destinationParam]);

  const handleFiltersChange = (updatedFilters) => {
    setFilters(updatedFilters);

    if (updatedFilters.destination) {
      setSearchParams({ destination: updatedFilters.destination });
    } else {
      setSearchParams({});
    }
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
    setSearchParams({});
  };

  return (
    <>
      <Navbar />

      <main className="trips-page">
        <TripsHero />

        <TripsFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />

        <TripsList
          filters={filters}
          onResetFilters={handleResetFilters}
        />
      </main>

      <Footer />
    </>
  );
}

export default Trips;
