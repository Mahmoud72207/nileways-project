
import { useEffect, useState } from "react";
import { X, CarFront, CalendarDays } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import "./VehicleRequestModal.css";

const WHATSAPP_NUMBER = "201022485441";

function VehicleRequestModal({ vehicle, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    passengers: "1",
    notes: "",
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

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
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

    // Open a blank tab immediately to avoid popup blockers.
    const whatsappWindow = window.open("about:blank", "_blank");

    const requestData = {
      vehicle_name: vehicle.name,
      vehicle_price: String(vehicle.price),
      vehicle_price_unit: vehicle.priceUnit,
      full_name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      pickup_location: formData.pickup.trim(),
      destination: formData.destination.trim(),
      journey_date: formData.date,
      passengers: Number(formData.passengers),
      additional_notes: formData.notes.trim(),
    };

    const whatsappMessage = `
New Transportation Request - NileWays

Vehicle: ${vehicle.name}
Price: ${vehicle.price} / ${vehicle.priceUnit}

Customer Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Pickup Location: ${formData.pickup}
Destination: ${formData.destination}
Journey Date: ${formData.date}
Passengers: ${formData.passengers}

Additional Notes: ${formData.notes || "None"}
    `.trim();

    const generatedWhatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    try {
      const { data, error: functionError } =
        await supabase.functions.invoke("transportation-request", {
          body: requestData,
        });

      if (functionError) {
        throw new Error(
          functionError.message || "Could not submit your request."
        );
      }

      if (!data?.success || !data?.saved) {
        throw new Error(
          data?.error || "Your request could not be saved."
        );
      }

      // The request was saved successfully.
      setEmailSent(data.emailSent === true);
      setWhatsappUrl(generatedWhatsappUrl);
      setSubmitted(true);

      // Redirect the already-opened tab to WhatsApp.
      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.location.href = generatedWhatsappUrl;
      }
    } catch (submitError) {
      console.error("Transportation request error:", submitError);

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close();
      }

      setError(
        submitError.message ||
          "Something went wrong. Please try again."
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
    <div
      className="vehicle-modal-overlay"
      onMouseDown={handleOverlayClick}
    >
      <div
        className="vehicle-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-modal-title"
      >
        <button
          type="button"
          className="vehicle-modal-close"
          onClick={onClose}
          aria-label="Close request form"
          disabled={loading}
        >
          <X size={21} />
        </button>

        <div className="vehicle-modal-header">
          <span className="vehicle-modal-eyebrow">
            PRIVATE TRANSPORTATION
          </span>

          <h2 id="vehicle-modal-title">
            Request Your Journey
          </h2>

          <p>
            Share your trip details and our team will help arrange
            your transportation.
          </p>
        </div>

        <div className="vehicle-modal-selected">
          <div className="vehicle-modal-car-icon">
            <CarFront size={25} />
          </div>

          <div className="vehicle-modal-car-info">
            <span>SELECTED VEHICLE</span>
            <h3>{vehicle.name}</h3>
            <p>
              From {vehicle.price} / {vehicle.priceUnit}
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="vehicle-modal-success" role="status">
            <div className="vehicle-modal-success-icon">
              <CalendarDays size={27} />
            </div>

            <h3>Your request has been saved!</h3>

            <p>
              Thank you for choosing NileWays. Your transportation
              request has been successfully saved.
            </p>

            <p>
              {emailSent
                ? "An email notification has been sent successfully."
                : "Your request is saved, but the email notification could not be sent."}
            </p>

            <button
              type="button"
              className="vehicle-modal-submit"
              onClick={openWhatsApp}
            >
              Open WhatsApp
            </button>

            <button
              type="button"
              className="vehicle-modal-submit"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <form
            className="vehicle-request-form"
            onSubmit={handleSubmit}
          >
            <div className="vehicle-form-grid">
              <div className="vehicle-form-group">
                <label htmlFor="vehicle-name">Full Name</label>
                <input
                  id="vehicle-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vehicle-form-group">
                <label htmlFor="vehicle-email">Email Address</label>
                <input
                  id="vehicle-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vehicle-form-group">
                <label htmlFor="vehicle-phone">Phone Number</label>
                <input
                  id="vehicle-phone"
                  type="tel"
                  name="phone"
                  placeholder="+20 000 000 0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vehicle-form-group">
                <label htmlFor="vehicle-passengers">
                  Number of Passengers
                </label>
                <select
                  id="vehicle-passengers"
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                  required
                >
                  {Array.from({ length: 20 }, (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1} {index === 0 ? "Passenger" : "Passengers"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="vehicle-form-group">
                <label htmlFor="vehicle-pickup">Pickup Location</label>
                <input
                  id="vehicle-pickup"
                  type="text"
                  name="pickup"
                  placeholder="Where should we pick you up?"
                  value={formData.pickup}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vehicle-form-group">
                <label htmlFor="vehicle-destination">
                  Destination
                </label>
                <input
                  id="vehicle-destination"
                  type="text"
                  name="destination"
                  placeholder="Where are you going?"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vehicle-form-group vehicle-form-full">
                <label htmlFor="vehicle-date">Journey Date</label>
                <input
                  id="vehicle-date"
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vehicle-form-group vehicle-form-full">
                <label htmlFor="vehicle-notes">
                  Additional Notes
                </label>
                <textarea
                  id="vehicle-notes"
                  name="notes"
                  rows="3"
                  placeholder="Tell us anything else about your journey..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
            </div>

            {error && (
              <p className="vehicle-modal-note" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="vehicle-modal-submit"
              disabled={loading}
            >
              {loading
                ? "Submitting Your Request..."
                : "Submit Transportation Request"}
            </button>

            <p className="vehicle-modal-note">
              {loading
                ? "Please wait while we process your request."
                : "Our team will review your journey details."}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default VehicleRequestModal;

