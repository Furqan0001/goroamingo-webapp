
import React from "react";
import {
  Compass,
  CalendarDays,
  Users,
  Wallet,
  Send,
  Map,
  CheckCircle2,
  ArrowRight,
  Mountain,
  BedDouble,
  Utensils,
  CarFront,
  Palette,
} from "lucide-react";
import "./BuildYourTrip.css";


const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Choose your experiences",
    description:
      "Select the things you want to experience in Kashmir. Combine your interests to shape your ideal trip.",
    image: "/images/build-trip/choose-experiences.jpg",
    imageAlt: "Traveller exploring a scenic Kashmir landscape",
    details: ["Travel", "Stays", "Adventure", "Food", "Culture"],
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Tell us your travel plans",
    description:
      "Share your travel dates, group size and approximate budget so we can understand your needs.",
    image: "/images/build-trip/travel-plans.jpg",
    imageAlt: "Travel planning with a map and notebook",
    details: ["Travel dates", "Travellers", "Your budget"],
  },
  {
    number: "03",
    icon: Send,
    title: "We get to work",
    description:
      "Our team receives your request, reviews your preferences and starts planning your trip.",
    image: "/images/build-trip/request-received.jpg",
    imageAlt: "Travel planner reviewing a trip itinerary",
    details: ["Request received", "Preferences reviewed"],
  },
  {
    number: "04",
    icon: Map,
    title: "Receive your custom trip",
    description:
      "Get a personalised itinerary and a clear quotation built around your interests and budget.",
    image: "/images/build-trip/custom-itinerary.jpg",
    imageAlt: "Beautiful Kashmir travel destination and itinerary",
    details: ["Custom itinerary", "Trip quotation"],
  },
];


function BuildYourTrip() {
  return (
    <section className="build-trip-section" id="build-your-trip">
      <div className="build-trip-container">

        <div className="build-trip-heading">
          <span className="section-eyebrow">YOUR JOURNEY, YOUR WAY</span>

          <h2>
            Your Kashmir trip.
            <br />
            <span>Built around you.</span>
          </h2>

          <p>
            Forget one-size-fits-all packages. Choose what you want to
            experience, tell us your preferences, and let us plan the rest.
          </p>
        </div>

        <div className="build-trip-steps">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              
<article className="build-trip-card" key={step.number}>
  <div className="build-trip-image">
    <img src={step.image} alt={step.imageAlt} loading="lazy" />

    <span className="build-trip-number">{step.number}</span>

    <span className="build-trip-image-icon">
      <Icon size={21} />
    </span>
  </div>

  <div className="build-trip-card-content">
    <h3>{step.title}</h3>

    <p className="build-trip-description">
      {step.description}
    </p>

    <div className="build-trip-details">
      {step.details.map((detail) => (
        <span className="build-trip-detail" key={detail}>
          {detail}
        </span>
      ))}
    </div>
  </div>
</article>

            );
          })}
        </div>

        <div className="build-trip-cta">
          <div>
            <span className="build-trip-cta-label">LET'S START PLANNING</span>
            <h3>Ready to experience Kashmir your way?</h3>
            <p>
              Tell us what you have in mind. We'll help bring your trip together.
            </p>
          </div>

          <a href="#contact" className="build-trip-button">
            Plan my trip
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default BuildYourTrip;
