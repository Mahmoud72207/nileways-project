import { Search, X } from "lucide-react";

import stays, { stayTypes } from "../../../data/stays";

// Locations are built from the stays data, so they never go out of sync
const locations = [...new Set(stays.map((stay) => stay.destination))];
import "./StaysFilters.css";

const budgetOptions = [
  { label: "Any Budget", value: "" },
  { label: "Under $100", value: "under-100" },
  { label: "$100 - $200", value: "100-200" },
  { label: "$200 - $300", value: "200-300" },
  { label: "$300+", value: "300-plus" },
];

const initialFilters = {
  type: "All Stays",
  search: "",
  location: "",
  budget: "",
};

function StaysFilters({ filters, onFiltersChange }) {
  const update = (name, value) => {
    onFiltersChange({ ...filters, [name]: value });
  };

  return (
    <section className="stays-filters">
      {/* Type tabs */}
      <div className="stays-filters__tabs">
        <div className="stays-filters__tabs-inner">
          {stayTypes.map((type) => (
            <button
              key={type}
              type="button"
              className={`stays-filters__tab ${
                filters.type === type ? "active" : ""
              }`}
              onClick={() => update("type", type)}
              aria-pressed={filters.type === type}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Filter bar */}
      <div className="stays-filters__container">
        <div className="stays-filters__bar">
          <div className="stays-filters__field stays-filters__search">
            <label htmlFor="stay-search">Search</label>
            <div className="stays-filters__search-input">
              <Search size={18} />
              <input
                id="stay-search"
                type="text"
                placeholder="Pool, Beach, Nile View, Luxury"
                value={filters.search}
                onChange={(e) => update("search", e.target.value)}
              />
            </div>
          </div>

          <div className="stays-filters__field">
            <label htmlFor="stay-accommodation">Accommodation</label>
            <select
              id="stay-accommodation"
              value={filters.type}
              onChange={(e) => update("type", e.target.value)}
            >
              {stayTypes.map((type) => (
                <option key={type} value={type}>
                  {type === "All Stays" ? "All Types" : type}
                </option>
              ))}
            </select>
          </div>

          <div className="stays-filters__field">
            <label htmlFor="stay-location">Location</label>
            <select
              id="stay-location"
              value={filters.location}
              onChange={(e) => update("location", e.target.value)}
            >
              <option value="">All Locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div className="stays-filters__field">
            <label htmlFor="stay-budget">Budget per night</label>
            <select
              id="stay-budget"
              value={filters.budget}
              onChange={(e) => update("budget", e.target.value)}
            >
              {budgetOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="stays-filters__clear"
            onClick={() => onFiltersChange(initialFilters)}
          >
            <X size={15} />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default StaysFilters;
