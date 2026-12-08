import { useState } from "react";
import { addTestimonial } from "../../../services/testimonialsService";
import "./ShareExperienceForm.css";

function ShareExperienceForm() {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    trip: "",
    rating: "5",
    review: "",
  });

  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (message) {
      setMessage("");
      setIsSubmitted(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");
    setIsSubmitted(false);

    try {
      await addTestimonial({
        traveler_name: formData.name.trim(),
        traveler_origin: formData.location.trim(),
        trip_name: formData.trip.trim(),
        rating: Number(formData.rating),
        review: formData.review.trim(),
      });

      setMessage(
        "Your story has been submitted successfully and is awaiting review!"
      );
      setIsSubmitted(true);

      setFormData({
        name: "",
        location: "",
        trip: "",
        rating: "5",
        review: "",
      });
    } catch (err) {
      console.error("Failed to submit testimonial:", err);
      setMessage("Unable to submit your story right now. Please try again.");
      setIsSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className="share-experience-section"
      id="share-experience-form"
    >
      <div className="share-experience-container">
        {/* Form Header */}
        <div className="share-experience-header">
          <span className="share-experience-label">
            YOUR JOURNEY, YOUR STORY
          </span>

          <h2 id="experience-modal-title">
            Share Your Experience
          </h2>

          <p>
            Tell us about your journey through Egypt and inspire
            other travelers to discover its beauty.
          </p>
        </div>

        {/* Form */}
        <form
          className="share-experience-form"
          onSubmit={handleSubmit}
        >
          {/* Name */}
          <div className="form-group">
            <label htmlFor="traveler-name">
              Your Name
            </label>

            <input
              type="text"
              id="traveler-name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              maxLength={60}
              disabled={isSubmitting}
            />
          </div>

          {/* Location */}
          <div className="form-group">
            <label htmlFor="traveler-location">
              Country / City
            </label>

            <input
              type="text"
              id="traveler-location"
              name="location"
              placeholder="e.g. London, United Kingdom"
              value={formData.location}
              onChange={handleChange}
              required
              maxLength={100}
              disabled={isSubmitting}
            />
          </div>

          {/* Trip */}
          <div className="form-group">
            <label htmlFor="traveler-trip">
              Your Trip
            </label>

            <input
              type="text"
              id="traveler-trip"
              name="trip"
              placeholder="e.g. Cairo & Giza, Nile Charter"
              value={formData.trip}
              onChange={handleChange}
              required
              maxLength={100}
              disabled={isSubmitting}
            />
          </div>

          {/* Rating */}
          <div className="form-group">
            <label htmlFor="traveler-rating">
              Your Rating
            </label>

            <select
              id="traveler-rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            >
              <option value="5">★★★★★ — Excellent</option>
              <option value="4">★★★★☆ — Very Good</option>
              <option value="3">★★★☆☆ — Good</option>
              <option value="2">★★☆☆☆ — Fair</option>
              <option value="1">★☆☆☆☆ — Poor</option>
            </select>
          </div>

          {/* Review */}
          <div className="form-group">
            <label htmlFor="traveler-review">
              Your Experience
            </label>

            <textarea
              id="traveler-review"
              name="review"
              placeholder="Tell us about the places you visited, the moments you loved, and your overall experience..."
              value={formData.review}
              onChange={handleChange}
              required
              minLength={10}
              maxLength={1000}
              rows={6}
              disabled={isSubmitting}
            />

            <span className="review-character-count">
              {formData.review.length} / 1000
            </span>
          </div>

          {/* Submit Button */}
          <button
            className="submit-review-btn"
            type="submit"
            disabled={isSubmitting}
          >
            <span>
              {isSubmitting ? "Submitting..." : "Submit Your Story"}
            </span>
            {!isSubmitting && (
              <span className="submit-review-arrow">
                →
              </span>
            )}
          </button>

          {/* Feedback */}
          {message && (
            <p
              className={`form-feedback ${isSubmitted ? "success" : "error"}`}
              role="status"
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default ShareExperienceForm;

