
import React, { useEffect, useState } from "react";
import "./Events.css";
import SEO from "../components/SEO";
import HowItWorks from "../components/events/HowItWorks";
import EventEnquiry from "../components/events/EventEnquiry";

const heroSlides = [
  {
    image: "/images/events/hero-wedding.webp",
    alt: "Destination wedding in Kashmir",
  },
  {
    image: "/images/events/hero-romantic.webp",
    alt: "Romantic celebration in Kashmir",
  },
  {
    image: "/images/events/hero-engagement.webp",
    alt: "Engagement celebration",
  },
  {
    image: "/images/events/hero-birthday.webp",
    alt: "Luxury birthday celebration",
  },
  {
    image: "/images/events/hero-gathering.webp",
    alt: "Private celebration in Kashmir",
  },
];

const occasions = [
  {
    number: "01",
    title: "Romantic Celebrations",
    description: "Anniversaries, proposals and unforgettable surprises.",
    image: "/images/events/romantic.webp",
  },
  {
    number: "02",
    title: "Weddings & Engagements",
    description: "Beautifully planned destination weddings and ceremonies.",
    image: "/images/events/weddings.webp",
  },
  {
    number: "03",
    title: "Birthdays & Parties",
    description: "Personalized celebrations made memorable.",
    image: "/images/events/birthdays.webp",
  },
  {
    number: "04",
    title: "Ceremonies & Gatherings",
    description: "Meaningful family and cultural occasions.",
    image: "/images/events/ceremonies.webp",
  },
  {
    number: "05",
    title: "Custom Events",
    description: "Unique events created around your vision.",
    image: "/images/events/custom-events.webp",
  },
];

function Events() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".events-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const changeSlide = (direction) => {
    setActiveSlide(
      (current) =>
        (current + direction + heroSlides.length) % heroSlides.length
    );
  };

  return (
    <main className="events-page">
  <SEO
    title="Events & Celebrations in Kashmir"
    description="Plan destination weddings, romantic celebrations, birthdays and private events in Kashmir with GoRoamingo. Create memorable occasions with thoughtful planning."
    path="/events"
    image="/images/events/hero-wedding.webp"
  />

      {/* HERO SLIDESHOW */}
      <section className="events-hero">

        <div className="events-slideshow">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.image}
              className={`events-slide ${
                activeSlide === index ? "active" : ""
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
          ))}
        </div>

        <div className="events-hero-overlay" />

        <div className="events-hero-content">
          <span className="events-eyebrow">
            GO ROAMINGO PRESENTS · EVENTS & CELEBRATIONS
          </span>

          <h1>
            Celebrate life's
            <br />
            beautiful moments
            <br />
            <span>in Kashmir.</span>
          </h1>

          <p>
            From intimate romantic surprises to extraordinary
            destination weddings, we bring your vision to life
            with thoughtful planning and beautiful details.
          </p>

          <div className="events-hero-actions">
            <a href="#event-occasions" className="events-primary-btn">
              Plan Your Event <span>↗</span>
            </a>

            <a href="#event-occasions" className="events-secondary-btn">
              Explore Occasions
            </a>
          </div>
        </div>

        {/* SLIDESHOW CONTROLS */}
        <div className="events-slider-controls">
          <button
            onClick={() => changeSlide(-1)}
            aria-label="Previous image"
          >
            ←
          </button>

          <div className="events-slider-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
              />
            ))}
          </div>

          <button
            onClick={() => changeSlide(1)}
            aria-label="Next image"
          >
            →
          </button>

          <span className="events-slide-count">
            0{activeSlide + 1} / 0{heroSlides.length}
          </span>
        </div>

        <div className="events-hero-bottom">
          <span>THOUGHTFULLY PLANNED · BEAUTIFULLY CELEBRATED</span>
          <span>KASHMIR, INDIA</span>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="events-intro events-reveal">
        <span className="events-section-label">
          MORE THAN JUST AN OCCASION
        </span>

        <h2>
          Some moments deserve
          <br />
          <span>something extraordinary.</span>
        </h2>

        <p>
          Every celebration has a story. We help you bring it
          to life with carefully planned experiences, beautiful
          settings and seamless arrangements across Kashmir.
        </p>
      </section>

      {/* OCCASION CATEGORIES */}
      <section className="events-occasions" id="event-occasions">

        <div className="events-occasions-heading events-reveal">
          <div>
            <span className="events-section-label">
              FIND YOUR OCCASION
            </span>

            <h2>
              Every celebration,
              <br />
              <span>beautifully imagined.</span>
            </h2>
          </div>

          <p>
            Whatever the occasion, we'll help you create
            something worth remembering.
          </p>
        </div>

        <div className="events-category-grid">
          {occasions.map((occasion) => (
            <a
              href="#event-enquiry"
              className="events-category-card events-reveal"
              key={occasion.number}
            >
              <img
                src={occasion.image}
                alt={occasion.title}
                loading="lazy"
              />

              <div className="events-category-overlay" />

              <div className="events-category-content">
                <span>{occasion.number}</span>

                <div>
                  <h3>{occasion.title}</h3>
                  <p>{occasion.description}</p>
                  <span className="events-category-link">
                    DISCOVER MORE ↗
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </section>
      <HowItWorks />
      <EventEnquiry />

    </main>
  );
}

export default Events;
