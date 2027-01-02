
import { Link, useParams } from "react-router";
import SEO from "../components/SEO";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Clock,
  CalendarDays,
} from "lucide-react";

import placeData from "../data/placeData";
import "./PlaceDetail.css";

function PlaceDetail() {
  const { slug } = useParams();
  const place = placeData[slug];

  if (!place) {
    return (
      <main className="place-not-found">
        <h1>Destination not found</h1>
        <p>We couldn't find the place you're looking for.</p>
        <Link to="/explore-kashmir">
          Explore Kashmir
        </Link>
      </main>
    );
  }

return (
    <main className="place-detail">
      <SEO
        title={`Explore ${place.name} – Things to Do, Travel Guide`}
        description={place.metaDescription || place.description}
        path={`/places/${slug}`}
        image={place.heroImage}
      />

      {/* HERO */}
      <section className="place-hero">
        <img
          src={place.heroImage}
          alt={place.name}
          className="place-hero-image"
          fetchPriority="high"
          decoding="async"
        />

        <div className="place-hero-overlay" />

        <div className="place-container place-hero-content">
          <Link to="/explore-kashmir" className="place-back">
            <ArrowLeft size={17} />
            Explore Kashmir
          </Link>

          <span className="place-eyebrow">
            DISCOVER KASHMIR · GOROAMINGO
          </span>

          <h1>{place.name}</h1>

          <p>{place.tagline}</p>

          <div className="place-location">
            <MapPin size={17} />
            {place.location}
          </div>

          <a href="#place-intro" className="place-hero-button">
            Discover this place
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="place-intro section-padding" id="place-intro">
        <div className="place-container place-intro-grid">
          <div>
            <span className="place-section-label">
              GET TO KNOW THE PLACE
            </span>
            <h2>{place.heading}</h2>
          </div>

          <div className="place-intro-description">
            <p>{place.description}</p>
            <p>{place.about}</p>
          </div>
        </div>
      </section>

      {/* QUICK INFORMATION */}
      <section className="place-facts">
        <div className="place-container place-facts-grid">
          <div className="place-fact">
            <MapPin />
            <div>
              <span>Location</span>
              <strong>{place.location}</strong>
            </div>
          </div>

          <div className="place-fact">
            <CalendarDays />
            <div>
              <span>Best time to visit</span>
              <strong>{place.bestTime}</strong>
            </div>
          </div>

          <div className="place-fact">
            <Clock />
            <div>
              <span>Recommended stay</span>
              <strong>{place.duration}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="place-activities section-padding">
        <div className="place-container">
          <div className="place-section-heading">
            <div>
              <span className="place-section-label">
                MAKE THE MOST OF YOUR VISIT
              </span>
              <h2>Things to do in {place.name}</h2>
              <p>
                Discover experiences and activities that make
                this destination special.
              </p>
            </div>
          </div>

          <div className="place-activity-grid">
            {place.activities.map((activity, index) => (
              <article className="place-activity-card" key={index}>
                <div className="place-activity-image">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="place-activity-content">
                  <span>EXPERIENCE {String(index + 1).padStart(2, "0")}</span>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY */}
      <section className="place-history section-padding">
        <div className="place-container place-history-grid">
          <div className="place-history-image">
            <img
              src={place.historyImage}
              alt={`${place.name} heritage`}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="place-history-content">
            <span className="place-section-label">
              STORIES THROUGH TIME
            </span>

            <h2>The history of {place.name}</h2>

            <p>{place.history}</p>

            <p>{place.heritage}</p>
          </div>
        </div>
      </section>

      {/* NEARBY PLACES */}
      <section className="place-nearby section-padding">
        <div className="place-container">
          <span className="place-section-label">
            EXPLORE MORE
          </span>

          <h2>Places to explore nearby</h2>

          <div className="place-nearby-grid">
            {place.nearby.map((item, index) => (
              <article className="place-nearby-card" key={index}>
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL TIPS */}
      <section className="place-tips section-padding">
        <div className="place-container place-tips-grid">
          <div>
            <span className="place-section-label">
              BEFORE YOU VISIT
            </span>
            <h2>Travel tips for {place.name}</h2>
          </div>

          <ul>
            {place.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="place-cta">
        <div className="place-cta-overlay" />

        <div className="place-container place-cta-content">
          <span>YOUR KASHMIR JOURNEY STARTS HERE</span>

          <h2>Make {place.name} part of your story.</h2>

          <p>
            Let us help you create a journey around the places
            and experiences you love.
          </p>

          <Link to="/#build-your-trip" className="place-cta-button">
            Plan your Kashmir trip
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default PlaceDetail;
