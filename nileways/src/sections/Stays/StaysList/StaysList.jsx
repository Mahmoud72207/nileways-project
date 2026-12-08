import { useMemo, useState } from "react";
import { Star, BedDouble, ArrowRight } from "lucide-react";

import stays, { typeLabels } from "../../../data/stays";
import StayRequestModal from "../StayRequestModal/StayRequestModal";
import "./StaysList.css";

const STAYS_PER_PAGE = 12;

function matchesBudget(price, budget) {
  switch (budget) {
    case "under-100":
      return price < 100;
    case "100-200":
      return price >= 100 && price <= 200;
    case "200-300":
      return price > 200 && price <= 300;
    case "300-plus":
      return price > 300;
    default:
      return true;
  }
}

function StaysList({ filters, onResetFilters }) {
  const [selectedStay, setSelectedStay] = useState(null);
  const [pageState, setPageState] = useState({ filters, page: 1 });

  // Go back to page 1 whenever the filters change
  if (pageState.filters !== filters) {
    setPageState({ filters, page: 1 });
  }

  const currentPage = pageState.page;
  const setCurrentPage = (value) =>
    setPageState((prev) => ({
      ...prev,
      page: typeof value === "function" ? value(prev.page) : value,
    }));

  const filteredStays = useMemo(() => {
    const term = (filters.search || "").trim().toLowerCase();

    return stays.filter((stay) => {
      const matchesType =
        !filters.type ||
        filters.type === "All Stays" ||
        typeLabels[stay.type] === filters.type;

      const searchable =
        `${stay.name} ${stay.description} ${stay.destination} ${stay.area} ${stay.type} ${stay.keywords}`.toLowerCase();

      return (
        matchesType &&
        (!term || searchable.includes(term)) &&
        (!filters.location || stay.destination === filters.location) &&
        matchesBudget(stay.pricePerNight, filters.budget)
      );
    });
  }, [filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStays.length / STAYS_PER_PAGE)
  );

  const currentStays = filteredStays.slice(
    (currentPage - 1) * STAYS_PER_PAGE,
    currentPage * STAYS_PER_PAGE
  );

  const isAll = !filters.type || filters.type === "All Stays";
  const typeLabel = isAll ? "Stays" : filters.type;

  return (
    <section className="stays-list" id="stays-list">
      <div className="stays-list__container">
        <div className="stays-list__header">
          <h2>
            Showing {filteredStays.length} of{" "}
            {isAll
              ? stays.length
              : stays.filter((s) => typeLabels[s.type] === filters.type).length}{" "}
            {typeLabel}
          </h2>
          <p>
            {isAll
              ? "Discover handpicked places to stay across Egypt."
              : `Discover handpicked ${filters.type.toLowerCase()} across Egypt, selected to make every stay memorable.`}
          </p>
        </div>

        {filteredStays.length > 0 ? (
          <div className="stays-list__grid">
            {currentStays.map((stay) => (
              <article className="stay-card" key={stay.id}>
                <div className="stay-card__image-wrapper">
                  <img
                    src={stay.image}
                    alt={stay.name}
                    className="stay-card__image"
                    loading="lazy"
                  />

                  <div className="stay-card__badges">
                    <span className="stay-card__destination-badge">
                      {stay.destination}
                    </span>
                    <span className="stay-card__type-badge">{stay.type}</span>
                  </div>

                  <div className="stay-card__rating">
                    <Star size={13} />
                    <span>{stay.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="stay-card__content">
                  <div className="stay-card__meta">
                    <span>
                      <BedDouble size={13} />
                      {stay.nights} Nights
                    </span>
                    <span>{stay.area}</span>
                  </div>

                  <h3 className="stay-card__title">{stay.name}</h3>
                  <p className="stay-card__description">{stay.description}</p>

                  <div className="stay-card__footer">
                    <div className="stay-card__price">
                      <span>Starting rate</span>
                      <p>
                        From <strong>${stay.pricePerNight}</strong>
                        <small> / Night</small>
                      </p>
                    </div>

                    <button
                      type="button"
                      className="stay-card__request"
                      onClick={() => setSelectedStay(stay)}
                    >
                      VIEW DETAILS
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="stays-list__empty">
            <h3>No stays match these filters yet.</h3>
            <p>
              Try adjusting your search or filters to discover more places to
              stay across Egypt.
            </p>
            <button type="button" onClick={onResetFilters}>
              Clear Filters
            </button>
          </div>
        )}

        {filteredStays.length > 0 && (
          <div className="stays-pagination">
            <button
              type="button"
              className="stays-pagination__button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              PREVIOUS
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                type="button"
                key={page}
                className={`stays-pagination__number ${
                  currentPage === page ? "active" : ""
                }`}
                onClick={() => setCurrentPage(page)}
                aria-label={`Go to page ${page}`}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              className="stays-pagination__button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              NEXT
            </button>
          </div>
        )}
      </div>

      {selectedStay && (
        <StayRequestModal
          stay={selectedStay}
          onClose={() => setSelectedStay(null)}
        />
      )}
    </section>
  );
}

export default StaysList;
