import { useEffect, useState } from "react";
import {
  X,
  BedDouble,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Send,
  Loader2,
} from "lucide-react";

import { addStayRequest } from "../../../services/stayRequestsService";
import "./StayRequestModal.css";

const WHATSAPP_NUMBER = "201022485441";

function StayRequestModal({ stay, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    nights: String(stay.nights),
    guests: "2",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && !loading) {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, loading]);

  const nightsCount = Math.max(1, Number(formData.nights) || 1);
  const estimatedTotal = stay.pricePerNight * nightsCount;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    // Open a blank tab right away so the browser doesn't block the popup
    const whatsappWindow = window.open("about:blank", "_blank");

    const requestData = {
      stay_slug: stay.slug,
      stay_name: stay.name,
      destination: stay.destination,
      price_per_night: stay.pricePerNight,
      nights: nightsCount,
      estimated_total: estimatedTotal,
      full_name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      check_in_date: formData.date,
      guests: Number(formData.guests),
      additional_notes: formData.notes.trim(),
    };

    const whatsappMessage = `
New Stay Request - NileWays

Stay: ${stay.name} (${stay.type})
Location: ${stay.destination}
Price: $${stay.pricePerNight} / Night
Nights: ${nightsCount}
Estimated Total: $${estimatedTotal}

Customer Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Check-in Date: ${formData.date}
Guests: ${formData.guests}

Additional Notes: ${formData.notes || "None"}
    `.trim();

    const generatedUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    try {
      await addStayRequest(requestData);

      setWhatsappUrl(generatedUrl);
      setSubmitted(true);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.location.href = generatedUrl;
      }
    } catch (submitError) {
      console.error("Stay request error:", submitError);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }

      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget && !loading) {
      onClose();
    }
  }

  function openWhatsApp() {
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="stay-modal-overlay" onMouseDown={handleOverlayClick}>
      <div
        className="stay-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="stay-modal-title"
      >
        <button
          type="button"
          className="stay-modal-close"
          onClick={onClose}
          aria-label="Close stay request form"
          disabled={loading}
        >
          <X size={20} />
        </button>

        <div className="stay-modal-header">
          <span className="stay-modal-eyebrow">STAY REQUEST</span>
          <h2 id="stay-modal-title">Reserve Your Stay</h2>
          <p>
            Share your dates and our team will confirm availability and rates
            for you.
          </p>
        </div>

        <div className="stay-modal-selected">
          <div className="stay-modal-selected-icon">
            <BedDouble size={22} />
          </div>

          <div className="stay-modal-selected-info">
            <span>SELECTED STAY</span>
            <h3>{stay.name}</h3>
            <div className="stay-modal-selected-meta">
              <span>
                <MapPin size={12} />
                {stay.destination} &middot; {stay.type}
              </span>
              <span>From ${stay.pricePerNight} / Night</span>
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="stay-modal-success" role="status">
            <div className="stay-modal-success-icon">
              <CheckCircle2 size={32} />
            </div>

            <h3>Your stay request has been saved!</h3>

            <p>
              Thank you, <strong>{formData.name}</strong>. We received your
              request for <strong>{stay.name}</strong> and will contact you
              soon.
            </p>

            <div className="stay-modal-success-actions">
              <button
                type="button"
                className="stay-modal-whatsapp-btn"
                onClick={openWhatsApp}
              >
                <MessageCircle size={16} />
                <span>SEND DETAILS ON WHATSAPP</span>
              </button>

              <button
                type="button"
                className="stay-modal-close-btn"
                onClick={onClose}
              >
                CLOSE
              </button>
            </div>
          </div>
        ) : (
          <form className="stay-request-form" onSubmit={handleSubmit}>
            <div className="stay-form-grid">
              <div className="stay-form-group">
                <label htmlFor="stay-user-name">Full Name *</label>
                <input
                  id="stay-user-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="stay-form-group">
                <label htmlFor="stay-user-email">Email Address *</label>
                <input
                  id="stay-user-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="stay-form-group">
                <label htmlFor="stay-user-phone">Phone / WhatsApp *</label>
                <input
                  id="stay-user-phone"
                  type="tel"
                  name="phone"
                  placeholder="+20 000 000 0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="stay-form-group">
                <label htmlFor="stay-date">Check-in Date *</label>
                <input
                  id="stay-date"
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="stay-form-group">
                <label htmlFor="stay-nights">Number of Nights *</label>
                <select
                  id="stay-nights"
                  name="nights"
                  value={formData.nights}
                  onChange={handleChange}
                  required
                >
                  {Array.from({ length: 30 }, (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1} {index === 0 ? "Night" : "Nights"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="stay-form-group">
                <label htmlFor="stay-guests">Number of Guests *</label>
                <select
                  id="stay-guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  {Array.from({ length: 12 }, (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1} {index === 0 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="stay-form-group stay-form-full">
                <label htmlFor="stay-notes">Special Requests</label>
                <textarea
                  id="stay-notes"
                  name="notes"
                  rows="3"
                  placeholder="Room preferences, arrival time, dietary needs..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="stay-modal-total">
              <span>
                Estimated Total ({nightsCount}{" "}
                {nightsCount === 1 ? "Night" : "Nights"})
              </span>
              <strong>${estimatedTotal}</strong>
            </div>

            {error && (
              <p className="stay-modal-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="stay-modal-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="stay-modal-spin" />
                  <span>SUBMITTING YOUR REQUEST...</span>
                </>
              ) : (
                <>
                  <span>CONFIRM &amp; SEND REQUEST</span>
                  <Send size={14} />
                </>
              )}
            </button>

            <p className="stay-modal-note">
              No payment required now. Our team will confirm availability and
              the final rate.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default StayRequestModal;
