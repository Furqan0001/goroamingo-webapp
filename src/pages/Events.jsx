
import { useEffect, useState } from "react";
import "./Events.css";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import SEO from "../components/SEO";
import HowItWorks from "../components/events/HowItWorks";
import EventEnquiry from "../components/events/EventEnquiry";

const heroSlides = [
  {
    image: "/images/events/desktop/hero-wedding.webp",
    mobileImage: "/images/events/mobile/hero-events-1-mobile.webp",
    alt: "Forest destination wedding in Kashmir",
  },
  {
    image: "/images/events/desktop/hero-romantic.webp",
    mobileImage: "/images/events/mobile/hero-events-2-mobile.webp",
    alt: "Romantic celebration in Kashmir",
  },
  {
    image: "/images/events/desktop/hero-engagement.webp",
    mobileImage: "/images/events/mobile/hero-events-3-mobile.webp",
    alt: "Engagement celebration in Kashmir",
  },
  {
    image: "/images/events/desktop/hero-birthday.webp",
    mobileImage: "/images/events/mobile/hero-events-4-mobile.webp",
    alt: "Luxury birthday celebration in Kashmir",
  },
  {
    image: "/images/events/desktop/hero-gathering.webp",
    mobileImage: "/images/events/mobile/hero-events-5-mobile.webp",
    alt: "Private celebration in Kashmir",
  },
  {
    image: "/images/events/desktop/hero-wedding.webp",
    mobileImage: "/images/events/mobile/hero-events-6-mobile.webp",
    alt: "Luxury lakeside celebration in Kashmir",
  },
];

const occasions = [
  {
    number: "01",
    title: "Romantic Celebrations",
    description: "Anniversaries, proposals and unforgettable surprises.",
    image: "/images/events/desktop/romantic.webp",
  },
  {
    number: "02",
    title: "Weddings & Engagements",
    description: "Beautifully planned destination weddings and ceremonies.",
    image: "/images/events/desktop/weddings.webp",
  },
  {
    number: "03",
    title: "Birthdays & Parties",
    description: "Personalized celebrations made memorable.",
    image: "/images/events/desktop/hero-birthday.webp",
  },
  {
    number: "04",
    title: "Ceremonies & Gatherings",
    description: "Meaningful family and cultural occasions.",
    image: "/images/events/desktop/ceremonies.webp",
  },
  {
    number: "05",
    title: "Custom Events",
    description: "Unique events created around your vision.",
    image: "/images/events/desktop/custom-events.webp",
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
    image="/images/events/desktop/hero-wedding.webp"
  />

           {/* HERO */}
      <section className="events-hero">
        <picture className="events-hero-picture">
          <source
            media="(max-width: 768px)"
            srcSet="/images/events/desktop/romantic.webp"
          />
          <img
            className="events-hero-image"
            src="/images/events/desktop/romantic.webp"
            alt="Forest destination wedding in Kashmir"
            fetchPriority="high"
          />
        </picture>

        <div className="events-hero-overlay" />

        <div className="events-hero-content">
          <span className="events-eyebrow">
            GO ROAMINGO · KASHMIR
          </span>

          <h1>
            Celebrate life's
            <br />
            <span>special moments.</span>
          </h1>

          <p>
            Weddings, engagements & private celebrations in Kashmir.
          </p>

          <div className="events-hero-actions">
            <Link to="/events#event-enquiry" className="events-primary-btn">
              Plan your celebration
              <ArrowUpRight size={16} />
            </Link>
          </div>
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
                decoding="async"
              />

              <div className="events-category-overlay" />

              <div className="events-category-content">
                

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
