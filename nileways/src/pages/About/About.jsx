import Navbar from "../../components/Navbar/Navbar";
import AboutHero from "../../sections/About/AboutHero/AboutHero";
import WhoWeAre from "../../sections/About/WhoWeAre/WhoWeAre";
import JourneySimple from "../../sections/About/JourneySimple/JourneySimple";
import Footer from "../../components/Footer/Footer";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        <AboutHero />
        <WhoWeAre />
        <JourneySimple />
      </main>

      <Footer />
    </>
  );
}

export default About;