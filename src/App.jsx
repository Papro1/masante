import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import Hero from "./components/Hero";
import InfoSection from "./components/InfoSection";
import About from "./components/About";
import MissionSection from "./components/MissionSection";
import FeaturesSection from "./components/FeaturesSection";
import Contact from "./components/Contact";

function Accueil() {
  return (
    <>
      <Banner />
      <Hero />
      <InfoSection />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/apropos" element={<About />} />
            <Route path="/mission" element={<MissionSection />} />
            <Route path="/fonctionnalites" element={<FeaturesSection />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
