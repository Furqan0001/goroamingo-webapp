
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experiences from "./components/Experiences";
import BuildYourTrip from "./components/BuildYourTrip";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import ExploreKashmir from "./pages/ExploreKashmir";
import ExperienceDetail from "./pages/ExperienceDetail";
import PlaceDetail from "./pages/PlaceDetail";
import Events from "./pages/Events";

import TermsAndConditions from "./pages/Legal/TermsAndConditions";
import PrivacyPolicy from "./pages/Legal/PrivacyPolicy";

import "./App.css";
import SEO from "./components/SEO";

function Home() {
  return (
    <>
      <SEO
        title="Discover Kashmir, Experience It Differently"
        description="Discover Kashmir with GoRoamingo. Explore beautiful destinations, unique stays, mountain adventures, local food and culture. Plan a customised Kashmir trip with us."
        path="/"
        image="/logo.webp"
      />

      <Hero />
      <Experiences />
      <BuildYourTrip />
      <About />
      <Contact />
    </>
  );
}
    <>
      <Hero />
      <Experiences />
      <BuildYourTrip />
      <About />
      <Contact />
    </>
  


function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/explore-kashmir"
          element={<ExploreKashmir />}
        />

        <Route
          path="/experiences/:id"
          element={<ExperienceDetail />}
        />

        <Route
          path="/places/:slug"
          element={<PlaceDetail />}
        />

        {/* Events */}
        <Route
          path="/events"
          element={<Events />}
        />

        {/* Legal Pages */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms-and-conditions"
          element={<TermsAndConditions />}
        />

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
