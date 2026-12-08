import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import StaysHero from "../../sections/Stays/Hero/StaysHero";
import StaysFilters from "../../sections/Stays/Filters/StaysFilters";
import StaysList from "../../sections/Stays/StaysList/StaysList";

import "./Stays.css";

const initialFilters = {
  type: "All Stays",
  search: "",
  location: "",
  budget: "",
};

function Stays() {
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="stays-page">
        <StaysHero />

        <StaysFilters filters={filters} onFiltersChange={setFilters} />

        <StaysList
          filters={filters}
          onResetFilters={() => setFilters(initialFilters)}
        />
      </main>

      <Footer />
    </>
  );
}

export default Stays;
