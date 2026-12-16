
import React from "react";
import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CalendarDays,
  MapPin,
  Lightbulb,
} from "lucide-react";

import experienceData from "../data/experienceData";
import "./ExperienceDetail.css";

function ExperienceDetail() {
  const { id } = useParams();
  const experience = experienceData[id];

  if (!experience) {
    return (
      <main className="experience-not-found">
        <h1>Experience not found</h1>
        <p>Let's help you discover something else in Kashmir.</p>
        <Link to="/">Back to homepage</Link>
      </main>
    );
  }

  return (
  <main className="experience-detail">
    <SEO
      title={`${experience.title} in Kashmir`}
      description={experience.description}
      path={`/experiences/${id}`}
      image={experience.heroImage.src}
    />

      {/* Hero */}
      
<section className="detail-hero">
  <img
    className="detail-hero-image"
    src={experience.heroImage.src}
    alt={experience.heroImage.alt}
  />

  <div className="detail-hero-overlay" />

  <div className="detail-container detail-hero-content">
    <Link to="/#experiences" className="detail-back">
      <ArrowLeft size={17} />
      All experiences
    </Link>

    <span className="detail-eyebrow">
      DISCOVER KASHMIR · GOROAMINGO
    </span>

    <h1>{experience.title}</h1>

    <p className="detail-subtitle">
      {experience.subtitle}
    </p>

    <a href="#experience-information" className="detail-hero-button">
      Discover more
      <ArrowUpRight size={18} />
    </a>
  </div>
</section>


      {/* Introduction */}
      <section
        className="detail-introduction"
        id="experience-information"
      >
        <div className="detail-container intro-grid">
          <div>
            <span className="section-eyebrow">THE EXPERIENCE</span>
            <h2>{experience.intro}</h2>
          </div>

          <p>{experience.description}</p>
        </div>
      </section>

      {/* Four Image Gallery */}
      <section className="detail-gallery-section">
        <div className="detail-container">
          <div className="detail-section-heading">
            <div>
              <span className="section-eyebrow">
                A GLIMPSE OF KASHMIR
              </span>
              <h2>Explore the experience.</h2>
            </div>
            <p>
              Every corner has a story. Here are a few ways
              to experience it.
            </p>
          </div>

          <div className="detail-gallery">
            {experience.images.map((image, index) => (
              <div
                className={`detail-gallery-item gallery-item-${index + 1}`}
                key={image.src}
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(0,0,0,.65)), url("${image.src}")`,
                }}
                role="img"
                aria-label={image.alt}
              >
                <span className="gallery-number">
                  0{index + 1}
                </span>
                <h3>{image.caption}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="detail-highlights">
        <div className="detail-container highlights-grid">
          <div className="highlights-heading">
            <span className="section-eyebrow">WHAT TO EXPERIENCE</span>
            <h2>Make the most of your journey.</h2>
            <p>
              Discover the experiences and activities that
              make this part of Kashmir special.
            </p>
          </div>

          <div className="highlights-list">
            {experience.highlights.map((item) => (
              <div className="highlight-item" key={item}>
                <CheckCircle2 size={21} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Time */}
      <section className="detail-season">
        <div className="detail-container season-card">
          <div className="season-icon">
            <CalendarDays size={27} />
          </div>

          <div>
            <span className="section-eyebrow">PLAN YOUR VISIT</span>
            <h2>When is the best time?</h2>
            <p>{experience.bestTime}</p>
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="detail-tips">
        <div className="detail-container">
          <div className="detail-section-heading">
            <div>
              <span className="section-eyebrow">TRAVEL SMART</span>
              <h2>A few things to keep in mind.</h2>
            </div>
          </div>

          <div className="tips-grid">
            {experience.tips.map((tip, index) => (
              <div className="tip-card" key={tip}>
                <div className="tip-icon">
                  <Lightbulb size={21} />
                </div>
                <span>TIP 0{index + 1}</span>
                <p>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build Your Trip CTA */}
      <section className="detail-cta">
        <div className="detail-container detail-cta-content">
          <span className="detail-eyebrow">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            Let's make this experience
            <br />
            part of your Kashmir story.
          </h2>

          <p>
            Tell us what interests you. We'll help create
            a personalised Kashmir journey around it.
          </p>

          <Link to="/#build-your-trip" className="detail-cta-button">
            Build your trip
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  );
}

export default ExperienceDetail;
