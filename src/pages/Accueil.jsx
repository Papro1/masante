// src/pages/Accueil.js
import Banner from "../components/Banner";
import Hero from "../components/Hero";
import InfoSection from "../components/InfoSection";
import About from "../components/About";
import MissionSection from "../components/MissionSection";
import FeaturesSection from "../components/FeaturesSection";
import Contact from "../components/Contact";

export default function Accueil() {
  return (
    <div>
      <Banner />
      <Hero />
      <InfoSection />
      <About />
      <MissionSection />
      <FeaturesSection />
      <Contact />
    </div>
  );
}
