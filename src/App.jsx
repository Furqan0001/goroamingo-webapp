
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experiences from "./components/Experiences";
import BuildYourTrip from "./components/BuildYourTrip";
import About from "./components/About";
import Contact from "./components/Contact";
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
    </>
  );
}

export default App;
