
import { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router";
import "./Hero.css";

const slides = [
  "/images/hero/desktop/verinag-winter.webp",
  "/images/hero/desktop/dal-lake.webp",
  "/images/hero/desktop/gulmarg.webp",
  "/images/hero/desktop/pahalgam.webp",
  "/images/hero/desktop/gulmarg-khyber-1.webp",
  "/images/hero/desktop/gulmarg-khyber-2.webp",
];

const experiences = [
  {
    title: "Travel",
    image: "/images/experiences/travel.webp",
    link: "/experiences/travel",
  },
  {
    title: "Stays",
    image: "/images/experiences/stays.webp",
    link: "/stays",
  },
  {
    title: "Adventure",
    image: "/images/experiences/adventure.webp",
    link: "/experiences/adventure",
  },
  {
    title: "Food",
    image: "/images/experiences/food.webp",
    link: "/experiences/food",
  },
  {
    title: "Culture",
    image: "/images/experiences/culture.webp",
    link: "/experiences/culture",
  },
  {
    title: "Events",
    image: "/images/experiences/events.webp",
    link: "/events",
  },
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [secondarySlidesReady, setSecondarySlidesReady] = useState(false);
  const experienceViewportRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const scrollExperience = (direction) => {
    const viewport = experienceViewportRef.current;

    if (!viewport) return;

    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const step = 228;

    if (direction === 1) {
      if (viewport.scrollLeft >= maxScroll - 5) {
        viewport.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        viewport.scrollBy({
          left: step,
          behavior: "smooth",
        });
      }
    } else {
      if (viewport.scrollLeft <= 5) {
        viewport.scrollTo({
          left: maxScroll,
          behavior: "smooth",
        });
      } else {
        viewport.scrollBy({
          left: -step,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-background">
          {slides.map((image, index) => (
            (index === 0 || secondarySlidesReady) && (
              <div
                key={image}
                className={`hero-slide ${
                  activeSlide === index ? "active" : ""
                }`}
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding="async"
                  onLoad={
                    index === 0
                      ? () => setSecondarySlidesReady(true)
                      : undefined
                  }
                />
              </div>
            )
          ))}
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="hero-location">
            KASHMIR, INDIA <span>·</span> WINTER
          </span>

          <h1>
            The Kashmir
            <br />
            experience
          </h1>

          <p className="hero-tagline">Beyond ordinary.</p>

          <p className="hero-description">
            Snow-covered peaks, extraordinary stays and moments that
            stay with you forever. Discover Kashmir, your way.
          </p>

          <Link prefetch="intent" to="/#contact-form" className="hero-primary-btn">
  Plan My Trip
  <ChevronRight size={18} />
</Link>
        </div>

        {/* Desktop experience carousel */}

        <div className="hero-experiences">
          <div className="hero-experiences-header">
            <span className="hero-experiences-label">
              FIND YOUR EXPERIENCE
            </span>

            <div className="hero-experience-controls">
              <button
                type="button"
                onClick={() => scrollExperience(-1)}
                aria-label="Previous experience"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                onClick={() => scrollExperience(1)}
                aria-label="Next experience"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          <div
            className="hero-experiences-viewport"
            ref={experienceViewportRef}
          >
            <div className="hero-experiences-grid">
              {experiences.map((experience) => (
                <Link
                  prefetch="intent"
                  to={experience.link}
                  className="hero-experience-card"
                  key={experience.title}
                >
                  <img
                    src={experience.image}
                    alt={experience.title}
                    decoding="async"
                  />

                  <div className="hero-experience-info">
                    <span>{experience.title}</span>
                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Background slideshow controls */}

        <div className="hero-bottom">
          <span>DISCOVER KASHMIR. EXPERIENCE IT DIFFERENTLY.</span>

          <div className="hero-slider-controls">
            <span>
              {String(activeSlide + 1).padStart(2, "0")}
              <span className="hero-counter-divider"> / </span>
              {String(slides.length).padStart(2, "0")}
            </span>

            <div className="hero-dots">
              {slides.map((image, index) => (
                <button
                  key={image}
                  className={`hero-dot ${
                    activeSlide === index ? "active" : ""
                  }`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile experiences */}

      <section className="hero-mobile-experiences">
        <div className="mobile-experiences-heading">
          <span>EXPLORE YOUR KASHMIR</span>
          <h2>Find your experience.</h2>
        </div>

        <div className="mobile-experiences-grid">
          {experiences.map((experience) => (
            <Link
              prefetch="intent"
              to={experience.link}
              className="mobile-experience-card"
              key={experience.title}
            >
              <img
                src={experience.image}
                alt={experience.title}
                loading="lazy"
                decoding="async"
              />

              <div className="mobile-experience-info">
                <span>{experience.title}</span>
                <ArrowUpRight size={18} />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Hero;
