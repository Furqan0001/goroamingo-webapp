
import {
  Compass,
  Heart,
  MapPin,
  Mountain,
  ArrowUpRight,
  Lightbulb,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router";
import "./AboutUs.css";

const founders = [
  {
    name: "Furqan Fayaz",
    role: "Founder & CEO",
    expertise: "Software Engineer · Tech Entrepreneur",
    image: "/images/team/furqan-fayaz.webp",
    initial: "FF",
    description:
      "Furqan leads the vision behind GoRoamingo, bringing together technology, product thinking and entrepreneurship to create a more personal way to discover Kashmir.",
  },
  {
    name: "Mohammad Faizan ",
    role: "Co-founder & CMO",
    expertise: "Tech Sales · Sales & Marketing",
    image: "/images/team/faizan.webp",
    initial: "FS",
    description:
      "Faizan focuses on sales, marketing and building customer relationships, helping travellers discover experiences that match what they are looking for.",
  },
  {
    name: "Shakir Dar",
    role: "Co-founder & CTO",
    expertise: "Human Resource · Tour Services Expert",
    image: "/images/team/shakir.webp",
    initial: "SD",
    description:
      "Shakir brings tourism and tour guide services expertise to the team, contributing a practical understanding of Kashmir's destinations and travel experiences.",
  },
];

const values = [
  {
    icon: Compass,
    title: "Your interests come first",
    description:
      "Love adventure, nature, food, culture or peaceful escapes? We start with what interests you and shape your journey around it.",
  },
  {
    icon: Heart,
    title: "No forced packages",
    description:
      "You don't have to fit into a predefined itinerary. Your preferences, pace and priorities help decide what your trip looks like.",
  },
  {
    icon: Sparkles,
    title: "Memories that last",
    description:
      "We want you to get more value from every part of your Kashmir trip and return with experiences worth remembering for years.",
  },
];

export default function AboutUs() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <img
          className="about-hero-image"
          src="/images/hero/desktop/dal-lake.webp"
          alt="Dal Lake in Kashmir"
        />
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <span className="about-eyebrow">GET TO KNOW GOROAMINGO</span>

          <h1>
            Rooted in Kashmir.
            <br />
            <span>Built around you.</span>
          </h1>

          <p>
            Your interests. Your pace. Your kind of adventure.
            We're here to help you experience Kashmir in a way
            that feels truly yours.
          </p>

          <a href="#our-story" className="about-hero-link">
            Discover our story <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="about-hero-location">
          <MapPin size={16} />
          Kashmir, India
        </div>
      </section>

      <section className="about-story" id="our-story">
        <div className="about-story-image">
          <img
            src="/images/hero/desktop/pahalgam.webp"
            alt="Mountain scenery in Pahalgam"
            loading="lazy"
          />

          <div className="about-image-note">
            <Mountain size={18} />
            <span>Discover Kashmir your way</span>
          </div>
        </div>

        <div className="about-story-content">
          <span className="about-section-label">OUR STORY</span>

          <h2>
            A trip should be built around you.
            <span> Not a package.</span>
          </h2>

          <p className="about-story-lead">
            No two travellers are alike. So why should every
            Kashmir trip follow the same itinerary?
          </p>

          <p>
            Some people come for mountain adventures and outdoor
            activities. Others want peaceful stays, local food,
            cultural discoveries or time to simply slow down and
            enjoy the surroundings.
          </p>

          <p>
            We believe the best journeys begin with understanding
            what you actually want to experience. Instead of asking
            you to choose from a fixed package, we want to know
            what interests you, what you enjoy and what you want
            to take away from your trip.
          </p>

          <p>
            That's the idea behind GoRoamingo: bringing together
            technology, travel knowledge and personalised planning
            to shape a Kashmir journey around your choices.
          </p>

          <p>
            Our goal is to bring more value to your trip and help
            create memories you'll carry with you for years.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <div className="about-mission-inner">
          <div className="about-mission-icon">
            <Lightbulb size={27} />
          </div>

          <span className="about-section-label">WHY WE EXIST</span>

          <h2>
            More than visiting Kashmir. Experience it your way.
          </h2>

          <p>
            Our mission is to make every Kashmir journey more
            personal and worthwhile. We listen to what travellers
            love, connect them with experiences that match their
            interests and help build trips that become memories
            for a lifetime.
          </p>
        </div>
      </section>

      <section className="about-team" id="our-team">
        <div className="about-team-heading">
          <span className="about-section-label">
            THE PEOPLE BEHIND GOROAMINGO
          </span>

          <h2>
            Different strengths. <span>One shared vision.</span>
          </h2>

          <p>
            We're bringing together technology, business and
            tourism expertise to create a more thoughtful way
            to experience Kashmir.
          </p>
        </div>

        <div className="about-team-grid">
          {founders.map((founder, index) => (
            <article className="about-founder-card" key={founder.name}>
              <div className="about-founder-portrait">
                <img
                  src={founder.image}
                  alt={founder.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextElementSibling.style.display = "grid";
                  }}
                />

                <div className="about-founder-fallback">
                  {founder.initial}
                </div>

                <span className="about-founder-number">
                  0{index + 1}
                </span>
              </div>

              <div className="about-founder-info">
                <span className="about-founder-role">
                  {founder.role}
                </span>

                <h3>{founder.name}</h3>

                <span className="about-founder-expertise">
                  {founder.expertise}
                </span>

                <p>{founder.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-section-label">WHAT WE BELIEVE IN</span>

          <h2>The way we see travel.</h2>

          <p>
            Three simple principles guide how we plan journeys
            and how we want people to experience Kashmir.
          </p>
        </div>

        <div className="about-values-grid">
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

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about-closing">
        <div className="about-closing-content">
          <span className="about-section-label">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>
            Kashmir is waiting. Make the journey yours.
          </h2>

          <p>
            Tell us what excites you, what you want to explore
            and how you imagine your trip. Let's build a Kashmir
            experience around you.
          </p>

          <Link to="/#contact" className="about-closing-button">
            Plan your Kashmir trip <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
