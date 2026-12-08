
import { useState } from "react";
import { Search, X } from "lucide-react";

import "./TripsFilters.css";

const categories = [
  "All Types",
  "Historical",
  "Cultural",
  "Adventure",
  "Relaxation",
  "Family",
];

const destinations = [
  "All Destinations",
  "Cairo & Giza",
  "Luxor",
  "Aswan",
  "Alexandria",
  "White Desert",
  "Hurghada",
  "Siwa Oasis",
  "Fayoum",
  "Sharm El Sheikh",
  "Dahab",
  "Luxor & Aswan",
];

const durations = [
  { label: "Any Duration", value: "" },
  { label: "1 Day", value: "1" },
  { label: "2 Days", value: "2" },
  { label: "3 Days", value: "3" },
  { label: "4 Days", value: "4" },
  { label: "5 Days", value: "5" },
];

const budgets = [
  { label: "Any Budget", value: "" },
  { label: "Under $100", value: "under-100" },
  { label: "$100 - $200", value: "100-200" },
  { label: "$200 - $300", value: "200-300" },
  { label: "$300+", value: "300-plus" },
];

const initialFilters = {
  category: "All Types",
  search: "",
  destination: "",
  duration: "",
  budget: "",
};

function TripsFilters({ onFiltersChange = () => {} }) {
  const [filters, setFilters] = useState(initialFilters);

  const updateFilter = (name, value) => {
    const updatedFilters = {
      ...filters,
      [name]: value,
    };

    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    onFiltersChange(initialFilters);
  };

  return (
    <section className="trips-filters">
      {/* Categories */}
      <div className="trips-filters__categories">
        <div className="trips-filters__categories-inner">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`trips-filters__category ${
                filters.category === category ? "active" : ""
              }`}
              onClick={() => updateFilter("category", category)}
              aria-pressed={filters.category === category}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="trips-filters__container">
        <div className="trips-filters__bar">
          {/* Search */}
          <div className="trips-filters__field trips-filters__search">
            <label htmlFor="trip-search">Search</label>

            <div className="trips-filters__search-input">
              <Search size={19} strokeWidth={2} />

              <input
                id="trip-search"
                type="text"
                placeholder="Pyramids, Nile Cruise, Desert Safari..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
              />
            </div>
          </div>

          {/* Destination */}
          <div className="trips-filters__field trips-filters__destination">
            <label htmlFor="trip-destination">Destination</label>

            <select
              id="trip-destination"
              value={filters.destination}
              onChange={(e) => updateFilter("destination", e.target.value)}
            >
              {destinations.map((destination) => (
                <option
                  key={destination}
                  value={
                    destination === "All Destinations" ? "" : destination
                  }
                >
                  {destination}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="trips-filters__field trips-filters__duration">
            <label htmlFor="trip-duration">Duration</label>

            <select
              id="trip-duration"
              value={filters.duration}
              onChange={(e) => updateFilter("duration", e.target.value)}
            >
              {durations.map((duration) => (
                <option key={duration.value} value={duration.value}>
                  {duration.label}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="trips-filters__field trips-filters__budget">
            <label htmlFor="trip-budget">Budget</label>

            <select
              id="trip-budget"
              value={filters.budget}
              onChange={(e) => updateFilter("budget", e.target.value)}
            >
              {budgets.map((budget) => (
                <option key={budget.value} value={budget.value}>
                  {budget.label}
                </option>
              ))}
            </select>
          </div>

          {/* Clear */}
          <button
            type="button"
            className="trips-filters__clear"
            onClick={clearFilters}
          >
            <X size={15} />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default TripsFilters;
