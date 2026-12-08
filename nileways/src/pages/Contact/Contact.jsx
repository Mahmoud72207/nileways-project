import { useEffect } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ContactForm from "../../sections/Contact/ContactForm/ContactForm";
import ContactInfo from "../../sections/Contact/ContactInfo/ContactInfo";

import "./Contact.css";

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="contact-page">
        <div className="contact-page__container">
          <header className="contact-page__header">
            <span className="contact-page__badge">
              <span className="contact-page__badge-dot"></span>
              GET IN TOUCH
            </span>

            <h1>
              Let&rsquo;s Make Your Next
              <br className="desktop-break" />
              Journey Special.
            </h1>

            <p>
              Have a question or need help planning your trip? We&rsquo;re here
              to help you make your Egyptian adventure unforgettable.
            </p>
          </header>

          <div className="contact-page__grid">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;
