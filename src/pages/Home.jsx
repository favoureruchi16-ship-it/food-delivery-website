import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Menu from "../components/Menu";
import Testimonials from "../components/Testimonials";
import AppPromotion from "../components/AppPromotion";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Menu />
      <Testimonials />
      <AppPromotion />
      <Footer />
    </div>
  );
}

export default Home;