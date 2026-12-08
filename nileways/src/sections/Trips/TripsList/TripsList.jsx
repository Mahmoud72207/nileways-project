
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import trips from "../../../data/trips";
import "./TripsList.css";

const TRIPS_PER_PAGE = 12;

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

function TripsList({ filters = {} }) {
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTrips = useMemo(() => {
    const searchTerm = (filters.search || "").trim().toLowerCase();

    return trips.filter((trip) => {
      const matchesCategory =
        !filters.category ||
        filters.category === "All Types" ||
        trip.category === filters.category;

      const searchableText =
        `${trip.title} ${trip.description} ${trip.destination} ${trip.category}`.toLowerCase();

      const matchesSearch =
        !searchTerm || searchableText.includes(searchTerm);

      const matchesDestination =
        !filters.destination ||
        trip.destination === filters.destination;

      const matchesDuration =
        !filters.duration ||
        trip.duration === Number(filters.duration);

      const matchesPrice = matchesBudget(
        trip.price,
        filters.budget
      );

      return (
        matchesCategory &&
        matchesSearch &&
        matchesDestination &&
        matchesDuration &&
        matchesPrice
      );
    });
  }, [filters]);

  // Return to the first page whenever filters change.
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTrips.length / TRIPS_PER_PAGE)
  );

  const startIndex = (currentPage - 1) * TRIPS_PER_PAGE;

  const currentTrips = filteredTrips.slice(
    startIndex,
    startIndex + TRIPS_PER_PAGE
  );

  const goToPreviousPage = () => {
    setCurrentPage((page) => Math.max(1, page - 1));
  };

  const goToNextPage = () => {
    setCurrentPage((page) => Math.min(totalPages, page + 1));
  };

  return (
    <section className="trips-list" id="trips-list">
      <div className="trips-list__container">
        <div className="trips-list__header">
          <h2>
            Showing {filteredTrips.length} of {trips.length} Trips
          </h2>

          <p>
            Explore unforgettable experiences across Egypt, from ancient
            history to breathtaking adventures.
          </p>
        </div>

        {filteredTrips.length > 0 ? (
          <>
            <div className="trips-list__grid">
              {currentTrips.map((trip) => (
                <article className="trip-card" key={trip.id}>
                  {/* Image */}
                  <div className="trip-card__image-wrapper">
                    <img
                      src={trip.image}
                      alt={trip.title}
                      className="trip-card__image"
                      loading="lazy"
                    />

                    <div className="trip-card__badges">
                      <span className="trip-card__destination-badge">
                        {trip.locationLabel}
                      </span>

                      <span className="trip-card__category-badge">
                        {trip.category}
                      </span>
                    </div>

                    <div className="trip-card__rating">
                      <Star size={13} fill="currentColor" />
                      <span>{trip.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="trip-card__content">
                    <div className="trip-card__meta">
                      <span>
                        <CalendarDays size={13} />
                        {trip.duration}{" "}
                        {trip.duration === 1 ? "Day" : "Days"}
                      </span>

                      <span>{trip.locationLabel}</span>
                    </div>

                    <h3 className="trip-card__title">
                      {trip.title}
                    </h3>

                    <p className="trip-card__description">
                      {trip.description}
                    </p>

                    <div className="trip-card__footer">
                      <div className="trip-card__price">
                        <span>Starting rate</span>

                        <p>
                          From <strong>${trip.price}</strong>
                          <small> / Person</small>
                        </p>
                      </div>

                        <Link
                            to={`/trips/${trip.slug}`}
                            className="trip-card__details"
                            >
                            View Details
                            <ArrowRight size={15} />
                        </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="trips-pagination">
              <button
                type="button"
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="trips-pagination__button"
              >
                Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  type="button"
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`trips-pagination__number ${
                    currentPage === page ? "active" : ""
                  }`}
                  aria-label={`Go to page ${page}`}
                  aria-current={
                    currentPage === page ? "page" : undefined
                  }
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="trips-pagination__button"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <div className="trips-list__empty">
            <h3>No trips match these filters yet.</h3>

            <p>
              Try adjusting your search or filters to discover more
              experiences across Egypt.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TripsList;
