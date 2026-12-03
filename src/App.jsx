
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experiences from "./components/Experiences";
import BuildYourTrip from "./components/BuildYourTrip";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Experiences />
      <BuildYourTrip />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
