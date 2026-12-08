import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import "./ContactInfo.css";

// Same details used in the Footer, so the whole site stays consistent
const contactItems = [
  {
    icon: Mail,
    label: "EMAIL",
    value: "concierge@nilewaves.com",
    href: "mailto:concierge@nilewaves.com",
  },
  {
    icon: Phone,
    label: "PHONE",
    value: "+20 (2) 2736 8400",
    href: "tel:+20227368400",
  },
  {
    icon: MapPin,
    label: "OUR OFFICE",
    value: "Zamalek, Cairo, Egypt",
  },
  {
    icon: Clock,
    label: "SUPPORT",
    value: "Daily 24/7 Dedicated Support",
  },
];

const WHATSAPP_URL = "https://wa.me/201022485441";

function ContactInfo() {
  return (
    <div className="contact-info">
      {/* Get in touch */}
      <section className="contact-card">
        <h2>Get in Touch</h2>
        <p className="contact-card__subtitle">
          We&rsquo;d love to hear from you. Reach out to us through any of the
          following channels.
        </p>

        <ul className="contact-info__list">
          {contactItems.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="contact-info__item">
              <span className="contact-info__icon">
                <Icon size={16} strokeWidth={1.8} />
              </span>

              <div>
                <span className="contact-info__label">{label}</span>
                {href ? (
                  <a href={href} className="contact-info__value">
                    {value}
                  </a>
                ) : (
                  <span className="contact-info__value">{value}</span>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="contact-info__follow">
          <h3>Chat With Us</h3>
          <p>Prefer messaging? We usually reply within a few hours.</p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info__whatsapp"
          >
            <MessageCircle size={16} />
            <span>Message us on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Map */}
      <section className="contact-card contact-map-card">
        <h2>Find Our Location</h2>
        <p className="contact-card__subtitle">
          Visit us in the heart of Cairo, Egypt.
        </p>

        <div className="contact-map">
          <iframe
            title="NileWays office location in Zamalek, Cairo"
            src="https://www.openstreetmap.org/export/embed.html?bbox=31.2000%2C30.0450%2C31.2500%2C30.0750&layer=mapnik&marker=30.0626%2C31.2197"
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

export default ContactInfo;
