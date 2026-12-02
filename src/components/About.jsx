
import React from "react";
import {
  Compass,
  Heart,
  MapPin,
  Users,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import "./About.css";

const values = [
  {
    icon: Compass,
    title: "Experiences first",
    description:
      "We focus on what you want to experience, not just where you want to go.",
  },
  {
    icon: Users,
    title: "Built around you",
    description:
      "Your interests, travel dates, group size and budget help shape your journey.",
  },
  {
    icon: Heart,
    title: "A more personal journey",
    description:
      "We want your Kashmir trip to feel meaningful, comfortable and truly yours.",
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-main">
          <div className="about-image">
            <img
              src="public/images/hero/dal-lake.webp"
              alt="Beautiful landscape of Kashmir"
              loading="lazy"
            />

            <div className="about-image-caption">
              <MapPin size={17} />
              <span>Discover Kashmir differently</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-eyebrow">GET TO KNOW US</span>

            <h2>
              Kashmir is more than a destination.
              <span> It's an experience.</span>
            </h2>

            <p className="about-intro">
              At GoRoamingo, we believe every traveller should have the
              freedom to experience Kashmir in their own way.
            </p>

            <p>
              Not everyone travels for the same reason. Some come for
              the mountains and adventure, some for peaceful stays,
              local food, culture or simply time away from everyday life.
            </p>

            <p>
              That's why we're building an experience-first travel
              platform. Instead of asking you to choose from fixed
              packages, we help you explore what interests you and
              shape a personalised trip around your preferences.
            </p>

            <a href="#build-your-trip" className="about-button">
              Let's plan your journey
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="about-divider"></div>

        <div className="about-values-heading">
          <span className="section-eyebrow">WHAT MAKES US DIFFERENT</span>
          <h3>A travel experience shaped around you.</h3>
          <p>
            Our approach is simple. Understand what you want, help you
            explore your options and bring the pieces together.
          </p>
        </div>

        <div className="about-values">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <article className="about-value-card" key={value.title}>
                <div className="about-value-icon">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <span className="about-value-number">
                  0{index + 1}
                </span>

                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>

        <div className="about-promise">
          <div className="about-promise-icon">
            <CheckCircle2 size={24} />
          </div>

          <div>
            <h3>Your interests lead the way.</h3>
            <p>
              We bring the experiences together and help turn your
              ideas into a Kashmir journey worth remembering.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
