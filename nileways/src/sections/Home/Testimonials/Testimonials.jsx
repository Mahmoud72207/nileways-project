
import { useEffect, useState } from "react";
import { getTestimonials } from "../../../services/testimonialsService";
import TestimonialCard from "./TestimonialCard";
import ShareExperienceForm from "./ShareExperienceForm";
import "./Testimonials.css";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Fetch testimonials from Supabase
  useEffect(() => {
    async function loadTestimonials() {
      try {
        const data = await getTestimonials();
        setTestimonials(data);
      } catch (err) {
        console.error("Failed to load testimonials:", err);
        setError("Unable to load traveler stories right now.");
      } finally {
        setLoading(false);
      }
    }

    loadTestimonials();
  }, []);

  // Close modal with Escape key and lock page scrolling
  useEffect(() => {
    if (!showForm) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setShowForm(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showForm]);

  // Open the review modal
  function handleShareClick() {
    setShowForm(true);
  }

  // Close the review modal
  function handleCloseForm() {
    setShowForm(false);
  }

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">

        {/* Section Heading */}
        <header className="testimonials-header">
          <h2>Stories from Our Travelers</h2>
          <p>
            Real experiences, unforgettable memories, and journeys worth sharing.
          </p>
        </header>

        {/* Testimonials Cards */}
        {loading ? (
          <p className="testimonials-status">
            Loading stories...
          </p>
        ) : error ? (
          <p className="testimonials-status">
            {error}
          </p>
        ) : testimonials.length === 0 ? (
          <p className="testimonials-status">
            No traveler stories yet.
          </p>
        ) : (
          <div className="testimonials-grid">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        )}

        {/* Share Experience Button */}
        <div className="testimonials-cta">
          <button
            className="share-experience-btn"
            type="button"
            onClick={handleShareClick}
          >
            <span className="share-icon">↗</span>
            Share Your Experience
          </button>
        </div>

        {/* Share Experience Modal */}
        {showForm && (
          <div
            className="experience-modal-overlay"
            onClick={handleCloseForm}
          >
            <div
              className="experience-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="experience-modal-title"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="experience-modal-close"
                type="button"
                onClick={handleCloseForm}
                aria-label="Close review form"
              >
                &times;
              </button>

              {/* Form */}
              <ShareExperienceForm />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default Testimonials;

