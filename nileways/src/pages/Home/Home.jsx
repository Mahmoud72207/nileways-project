
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../sections/Home/Hero/Hero";
import Destinations from "../../sections/Home/Destinations/Destinations";
import Journeys from "../../sections/Home/Journeys/Journeys";
import Testimonials from "../../sections/Home/Testimonials/Testimonials";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Destinations />
        <Journeys />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default Home;
