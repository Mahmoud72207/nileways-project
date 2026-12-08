
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Hero from "../../sections/Transportation/Hero/Hero";
import Features from "../../sections/Transportation/Features/Features";
import Fleet from "../../sections/Transportation/Fleet/Fleet";

import "./Transportation.css";

function Transportation() {
  return (
    <>
      <Navbar />

      <main className="transportation-page">
        <Hero />
        <Features />
        <Fleet />
      </main>

      <Footer />
    </>
  );
}

export default Transportation;

