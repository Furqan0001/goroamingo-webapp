
import React from "react";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Share Your Vision",
    description: "Tell us what you're celebrating and how you imagine your special day.",
  },
  {
    number: "02",
    title: "Personalised Planning",
    description: "We create an event concept tailored to your style and preferences.",
  },
  {
    number: "03",
    title: "Plan & Coordinate",
    description: "We bring everything together, managing vendors and arrangements.",
  },
  {
    number: "04",
    title: "Celebrate",
    description: "Enjoy every moment while we take care of the details.",
  },
];

function HowItWorks() {
  return (
    <section className="event-process" id="how-it-works">
      <div className="event-process-heading">
        <span>THE JOURNEY</span>
        <h2>From Your Idea to an Unforgettable Day</h2>
        <p>Four simple steps. One extraordinary celebration.</p>
      </div>

      <div className="event-process-grid">
        {steps.map((step) => (
          <div className="event-process-step" key={step.number}>
            <div className="event-process-number">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
