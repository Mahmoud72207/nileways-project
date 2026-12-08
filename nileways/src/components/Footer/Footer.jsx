import Logo from "./logo.png";
import Icon from "./Icon.svg";
import { NavLink, Link } from "react-router-dom";
import "./Footer.css";

// Main navigation links
const exploreLinks = [
  { label: "Home", href: "/", end: true },
  { label: "About Us", href: "/about" },
  { label: "Transportation", href: "/transportation" },
  { label: "Trips", href: "/trips" },
  { label: "Stays", href: "/stays" },
  { label: "Contact Us", href: "/contact" },
];

// Linked to /trips with destination query params matching App.jsx routes
const destinationLinks = [
  { label: "Cairo & Giza", href: "/trips?destination=Cairo" },
  { label: "Luxor & Upper Nile", href: "/trips?destination=Luxor" },
  { label: "Siwa Oasis", href: "/trips?destination=Siwa" },
  { label: "Red Sea & Sinai", href: "/trips?destination=Red%20Sea" },
  { label: "Aswan & Nubia", href: "/trips?destination=Aswan" },
];

// Reusable footer icons
function FooterIcon({ name }) {
  const icons = {
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.28-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92Z" />
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" />
      </>
    ),
    facebook: (
      <path d="M15 3h3V0h-3a5 5 0 0 0-5 5v3H7v3h3v10h3V14h3l1-3h-4V5a2 2 0 0 1 2-2Z" />
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </>
    ),
    message: (
      <>
        <path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
        <path d="M7 8h10M7 12h7" />
      </>
    ),
    pin: (
      <>
        <path d="M12 22V8M8 8h8M9 3h6l-1 5H10z" />
      </>
    ),
  };

  return (
    <svg
      className="footer-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* Main Footer Content */}
        <div className="footer-main">

          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="NileWaves Home">
              <img
                className="image"
                src={Logo}
                alt="NileWaves Logo"
              />
            </Link>

            <p className="footer-description">
              Crafting bespoke private sanctuaries, heritage desert
              expeditions, and unhurried journeys across Egypt for
              the discerning traveler.
            </p>

            <a
              href="mailto:concierge@nilewaves.com"
              className="footer-concierge-link"
            >
              <img
                className="footer-concierge-icon"
                src={Icon}
                alt=""
              />
              <span>Contact Private Concierge</span>
            </a>
          </div>

          {/* Explore Column */}
          <div className="footer-column">
            <h3 className="footer-column-title">Explore</h3>

            <ul className="footer-links">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.href}
                    end={link.end}
                    className={({ isActive }) =>
                      isActive ? "footer-link active" : "footer-link"
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Column */}
          <div className="footer-column footer-destinations">
            <h3 className="footer-column-title">Destinations</h3>

            <ul className="footer-links">
              {destinationLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-column footer-contact">
            <h3 className="footer-column-title">Concierge Atelier</h3>

            <ul className="footer-contact-list">
              <li>
                <FooterIcon name="location" />
                <Link to="/contact" className="footer-link">
                  Zamalek, Cairo, Egypt
                </Link>
              </li>

              <li>
                <FooterIcon name="phone" />
                <a href="tel:+20227368400">
                  +20 (2) 2736 8400
                </a>
              </li>

              <li>
                <FooterIcon name="email" />
                <a href="mailto:concierge@nilewaves.com">
                  concierge@nilewaves.com
                </a>
              </li>

              <li>
                <FooterIcon name="clock" />
                <span>Daily 24/7 Dedicated Support</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Divider */}
        <div className="footer-divider"></div>

        {/* Bottom Footer */}
        <div className="footer-bottom">

          <p className="footer-copyright">
            © {new Date().getFullYear()} NileWays Journeys. All rights reserved.
          </p>

          {/* Social & Quick Action Links */}
          <div className="footer-socials">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FooterIcon name="instagram" />
            </a>

            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FooterIcon name="facebook" />
            </a>

            <Link to="/trips" aria-label="Explore trips">
              <FooterIcon name="briefcase" />
            </Link>

            <Link to="/contact" aria-label="Send a message">
              <FooterIcon name="message" />
            </Link>

            <Link to="/contact" aria-label="Our location">
              <FooterIcon name="pin" />
            </Link>
          </div>

          {/* Legal Links */}
          <div className="footer-legal">
            <Link to="/about">Privacy Statement</Link>
            <Link to="/about">Terms of Service</Link>
            <Link to="/contact">Concierge Desk</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;