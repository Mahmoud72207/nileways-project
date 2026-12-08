import { useEffect, useState } from "react";
import {
  X,
  Compass,
  CalendarDays,
  MapPin,
  Users,
  Send,
  MessageCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import trips from "../../data/trips";
import "./PlanTripModal.css";

const WHATSAPP_NUMBER = "201022485441";

function PlanTripModal({
  trip,
  initialData = null,
  allowTripSelect = false,
  onClose,
}) {
  const [selectedTripSlug, setSelectedTripSlug] = useState(
    trip?.slug || "custom-journey"
  );

  useEffect(() => {
    if (trip?.slug) {
      setSelectedTripSlug(trip.slug);
    }
  }, [trip]);

  const activeTrip =
    trips.find((item) => item.slug === selectedTripSlug) || trip;

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    date: initialData?.date || "",
    travelers: String(initialData?.travelers || "2"),
    notes: initialData?.notes || "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(false);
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

  if (!activeTrip) return null;

  const travelersCount = Math.max(1, Number(formData.travelers) || 1);
  const isCustomQuote = !activeTrip.price || Number(activeTrip.price) === 0;
  const estimatedTotal = isCustomQuote
    ? 0
    : Number(activeTrip.price) * travelersCount;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    // فتح تاب مسبقاً لتجنب حظر المتصفح للـ Popup
    const whatsappWindow = window.open("about:blank", "_blank");

    const requestData = {
      trip_slug: activeTrip.slug,
      trip_title: activeTrip.title,
      destination: activeTrip.destination,
      duration_days: Number(activeTrip.duration) || 3,
      price_per_person: Number(activeTrip.price) || 0,
      estimated_total: estimatedTotal,
      full_name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      travel_date: formData.date,
      travelers: travelersCount,
      additional_notes: formData.notes.trim(),
    };

    const whatsappMessage = `
New Trip Request - NileWays

Trip: ${activeTrip.title}
Destination: ${activeTrip.destination}
Duration: ${activeTrip.duration} ${activeTrip.duration === 1 ? "Day" : "Days"}
Price / Person: ${isCustomQuote ? "Custom Quote" : `$${activeTrip.price}`}
Estimated Total: ${
      isCustomQuote ? "Custom Quote" : `$${estimatedTotal}`
    } (${travelersCount} ${travelersCount === 1 ? "Traveler" : "Travelers"})

Customer Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Preferred Date: ${formData.date}

Additional Notes: ${formData.notes || "None"}
    `.trim();

    const generatedWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    try {
      const { data, error: functionError } = await supabase.functions.invoke(
        "trip-request",
        {
          body: requestData,
        }
      );

      if (functionError) {
        throw new Error(
          functionError.message || "Could not submit your trip request."
        );
      }

      if (!data?.success || !data?.saved) {
        throw new Error(data?.error || "Your trip request could not be saved.");
      }

      setEmailSent(data.emailSent === true);
      setWhatsappUrl(generatedWhatsappUrl);
      setSubmitted(true);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.location.href = generatedWhatsappUrl;
      }
    } catch (submitError) {
      console.error("Trip request error:", submitError);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }

      setError(
        submitError.message || "Something went wrong. Please try again."
      );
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
    <div className="trip-modal-overlay" onMouseDown={handleOverlayClick}>
      <div
        className="trip-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trip-modal-title"
      >
        <button
          type="button"
          className="trip-modal-close"
          onClick={onClose}
          aria-label="Close trip booking form"
          disabled={loading}
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="trip-modal-header">
          <span className="trip-modal-eyebrow">PRIVATE JOURNEY INQUIRY</span>
          <h2 id="trip-modal-title">Plan Your Journey</h2>
          <p>
            Share your travel details and our private curators will finalize
            your itinerary within 24 hours.
          </p>
        </div>

        {/* Selected Trip Summary */}
        <div className="trip-modal-selected">
          <div className="trip-modal-selected-icon">
            <Compass size={22} />
          </div>

          <div className="trip-modal-selected-info">
            <span>SELECTED ITINERARY</span>
            <h3>{activeTrip.title}</h3>
            <div className="trip-modal-selected-meta">
              <span>
                <MapPin size={12} />
                {activeTrip.destination}
              </span>
              <span>
                <CalendarDays size={12} />
                {activeTrip.duration}{" "}
                {activeTrip.duration === 1 ? "Day" : "Days"}
              </span>
              <span>
                <Users size={12} />
                {isCustomQuote
                  ? "Tailored Quote"
                  : `$${activeTrip.price} / Person`}
              </span>
            </div>
          </div>
        </div>

        {/* Success Screen or Form */}
        {submitted ? (
          <div className="trip-modal-success" role="status">
            <div className="trip-modal-success-icon">
              <CheckCircle2 size={32} />
            </div>

            <h3>Your Trip Request Has Been Saved!</h3>

            <p>
              Thank you, <strong>{formData.name}</strong>. Your inquiry for{" "}
              <strong>{activeTrip.title}</strong> has been recorded.
            </p>

            <p className="trip-modal-email-status">
              {emailSent
                ? "An email notification has been sent to our concierge team."
                : "Your request is saved, though the instant email alert could not be dispatched."}
            </p>

            <div className="trip-modal-success-actions">
              <button
                type="button"
                className="trip-modal-whatsapp-btn"
                onClick={openWhatsApp}
              >
                <MessageCircle size={16} />
                <span>SEND DETAILS ON WHATSAPP</span>
              </button>

              <button
                type="button"
                className="trip-modal-close-btn"
                onClick={onClose}
              >
                CLOSE
              </button>
            </div>
          </div>
        ) : (
          <form className="trip-request-form" onSubmit={handleSubmit}>
            <div className="trip-form-grid">
              {allowTripSelect && (
                <div className="trip-form-group trip-form-full">
                  <label htmlFor="trip-package-select">Choose Experience</label>
                  <select
                    id="trip-package-select"
                    value={selectedTripSlug}
                    onChange={(e) => setSelectedTripSlug(e.target.value)}
                  >
                    {trip?.slug === "custom-journey" && (
                      <option value="custom-journey">
                        {trip.title} (Custom Itinerary)
                      </option>
                    )}
                    {trips.map((item) => (
                      <option key={item.id} value={item.slug}>
                        {item.title} — {item.duration}{" "}
                        {item.duration === 1 ? "Day" : "Days"} (${item.price}
                        /person)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="trip-form-group">
                <label htmlFor="trip-user-name">Full Name *</label>
                <input
                  id="trip-user-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="trip-form-group">
                <label htmlFor="trip-user-email">Email Address *</label>
                <input
                  id="trip-user-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="trip-form-group">
                <label htmlFor="trip-user-phone">Phone / WhatsApp *</label>
                <input
                  id="trip-user-phone"
                  type="tel"
                  name="phone"
                  placeholder="+20 000 000 0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="trip-form-group">
                <label htmlFor="trip-travelers">Number of Travelers *</label>
                <select
                  id="trip-travelers"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  required
                >
                  {Array.from({ length: 20 }, (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1} {index === 0 ? "Traveler" : "Travelers"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="trip-form-group trip-form-full">
                <label htmlFor="trip-travel-date">Preferred Travel Date *</label>
                <input
                  id="trip-travel-date"
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="trip-form-group trip-form-full">
                <label htmlFor="trip-notes">
                  Special Requests or Preferences
                </label>
                <textarea
                  id="trip-notes"
                  name="notes"
                  rows="3"
                  placeholder="Tell us about hotel preferences, guide language, dietary needs, or custom stops..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="trip-modal-total">
              <span>
                Estimated Total ({travelersCount}{" "}
                {travelersCount === 1 ? "Traveler" : "Travelers"})
              </span>
              <strong>
                {isCustomQuote ? "Custom Quote" : `$${estimatedTotal}`}
              </strong>
            </div>

            {error && (
              <p className="trip-modal-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="trip-modal-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="trip-modal-spin" />
                  <span>SUBMITTING YOUR REQUEST...</span>
                </>
              ) : (
                <>
                  <span>CONFIRM & SEND REQUEST</span>
                  <Send size={14} />
                </>
              )}
            </button>

            <p className="trip-modal-note">
              No payment required now. Our team will confirm availability and
              private logistics.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default PlanTripModal;