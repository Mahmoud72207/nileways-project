import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send, Loader2 } from "lucide-react";

import { sendContactMessage } from "../../../services/contactService";
import "./ContactForm.css";

const initialForm = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

function ContactForm() {
  const [searchParams] = useSearchParams();

  // e.g. coming from a Stay card: /contact?subject=Stay inquiry: Coral Bay Resort
  const [formData, setFormData] = useState({
    ...initialForm,
    subject: searchParams.get("subject") || "",
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (feedback.text) {
      setFeedback({ type: "", text: "" });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setFeedback({ type: "", text: "" });

    try {
      await sendContactMessage({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      setFeedback({
        type: "success",
        text: "Thank you! Your message has been sent and our team will get back to you soon.",
      });
      setFormData(initialForm);
    } catch (error) {
      console.error("Contact message error:", error);
      setFeedback({
        type: "error",
        text: "We couldn't send your message right now. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-card contact-form-card">
      <h2>How Can We Help?</h2>
      <p className="contact-card__subtitle">
        Tell us what you need, and our team will get back to you as soon as
        possible.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form__group">
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            maxLength={80}
            required
            disabled={loading}
          />
        </div>

        <div className="contact-form__group">
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            maxLength={120}
            required
            disabled={loading}
          />
        </div>

        <div className="contact-form__group">
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            placeholder="What is your inquiry about?"
            value={formData.subject}
            onChange={handleChange}
            maxLength={120}
            required
            disabled={loading}
          />
        </div>

        <div className="contact-form__group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Tell us how we can help..."
            value={formData.message}
            onChange={handleChange}
            minLength={10}
            maxLength={1500}
            required
            disabled={loading}
          />
        </div>

        <button type="submit" className="contact-form__submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={15} className="contact-form__spin" />
              <span>SENDING...</span>
            </>
          ) : (
            <>
              <span>SEND MESSAGE</span>
              <Send size={14} />
            </>
          )}
        </button>

        {feedback.text && (
          <p
            className={`contact-form__feedback ${feedback.type}`}
            role={feedback.type === "error" ? "alert" : "status"}
          >
            {feedback.text}
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactForm;
