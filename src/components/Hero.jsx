
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Hero.css";

const slides = [
  {
    image: "public/images/hero/dal-lake.webp",
    location: "SRINAGAR, KASHMIR",
    title: "Where every journey",
    highlight: "feels magical.",
    description: "Discover the timeless beauty of Kashmir."
  },
  {
    image: "public/images/hero/gulmarg.webp",
    location: "GULMARG, KASHMIR",
    title: "Find your escape",
    highlight: "in the mountains.",
    description: "Experience breathtaking landscapes and mountain adventures."
  },
  {
    image: "public/images/hero/pahalgam.webp",
    location: "PAHALGAM, KASHMIR",
    title: "A little closer",
    highlight: "to nature.",
    description: "Explore peaceful valleys, rivers and unforgettable views."
  },
  {
    image: "public/images/hero/sonamarg.webp",
    location: "NISHAT, SRINAGAR",
    title: "Let the mountains",
    highlight: "take you away.",
    description: "Your next unforgettable Kashmir experience starts here."
  }
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      {/* Background Slides */}
      <div className="hero-background">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`hero-slide ${
              activeSlide === index ? "active" : ""
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="hero-overlay" />

      {/* Hero Content */}
      <div className="hero-content" key={activeSlide}>
        <span className="hero-location">
          <span className="location-dot" />
          {slides[activeSlide].location}
        </span>

        <h1>
          {slides[activeSlide].title}
          <br />
          <span>{slides[activeSlide].highlight}</span>
        </h1>

        <p>{slides[activeSlide].description}</p>

        <div className="hero-actions">
          <a href="#destinations" className="hero-primary-btn">
            Explore Kashmir
            <ChevronRight size={18} />
          </a>

          <a href="#packages" className="hero-secondary-btn">
            Discover Packages
          </a>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="hero-controls">

        <div className="hero-counter">
          <span>0{activeSlide + 1}</span>
          <div className="counter-line" />
          <span>0{slides.length}</span>
        </div>

        <div className="hero-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              className={`hero-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <div className="hero-arrows">
          <button onClick={prevSlide} aria-label="Previous slide">
            <ChevronLeft size={22} />
          </button>

          <button onClick={nextSlide} aria-label="Next slide">
            <ChevronRight size={22} />
          </button>
        </div>

      </div>

      <div className="hero-scroll">
        <span>AI GENERATED IMAGES</span>
        <div />
      </div>

    </section>
  );
}

export default Hero;
