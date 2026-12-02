
import React from "react";
import {
  ArrowUpRight,
  CarFront,
  BedDouble,
  Mountain,
  Utensils,
  Drama,
} from "lucide-react";
import "./Experiences.css";

const experiences = [
  {
    id: "travel",
    number: "01",
    title: "Travel",
    description:
      "Explore Kashmir at your own pace, with journeys shaped around you.",
    image: "public/images/experiences/travel.webp",
    icon: CarFront,
  },
  {
    id: "stays",
    number: "02",
    title: "Stays",
    description:
      "From lakeside houseboats to peaceful mountain retreats.",
    image: "public/images/experiences/stays.webp",
    icon: BedDouble,
  },
  {
    id: "adventure",
    number: "03",
    title: "Adventure",
    description:
      "Find your next thrill in the mountains, valleys and rivers.",
    image: "public/images/experiences/adventure.webp",
    icon: Mountain,
  },
  {
    id: "food",
    number: "04",
    title: "Food",
    description:
      "Discover authentic Kashmiri flavours and local food traditions.",
    image: "public/images/experiences/food.webp",
    icon: Utensils,
  },
  {
    id: "culture",
    number: "05",
    title: "Culture",
    description:
      "Experience the stories, crafts and traditions of Kashmir.",
    image: "public/images/experiences/culture.webp",
    icon: Drama,
  },
];

function Experiences() {
  return (
    <section className="experiences-section" id="experiences">
      <div className="experiences-container">

        <div className="experiences-heading">
          <div>
            <span className="section-eyebrow">DISCOVER KASHMIR</span>
            <h2>
              More than places.
              <br />
              <span>Experiences that stay with you.</span>
            </h2>
          </div>

          <p className="experiences-intro">
            Every traveller is different. Discover the experiences
            you love, and let us help you build a journey around them.
          </p>
        </div>

        <div className="experiences-grid">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <article
                className="experience-card"
                key={experience.id}
                style={{
                  backgroundImage: `url(${experience.image})`,
                }}
              >
                <div className="experience-overlay"></div>

                <div className="experience-top">
                  <span className="experience-number">
                    {experience.number}
                  </span>

                  <span className="experience-icon">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="experience-content">
                  <h3>{experience.title}</h3>
                  <p>{experience.description}</p>

                  <a
                    href={`#build-your-trip`}
                    className="experience-link"
                  >
                    Explore experience
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="experiences-bottom">
          <p>
            Your interests. Your choices. Your Kashmir.
          </p>
          <a href="#build-your-trip">
            Build your own trip
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Experiences;
