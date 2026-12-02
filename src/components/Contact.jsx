
import React from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
  CalendarDays,
  Users,
  Wallet,
} from "lucide-react";
import "./Contact.css";

const CONTACT_EMAIL = "your-email@example.com";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const subject = encodeURIComponent("New GoRoamingo Trip Enquiry");

    const message = encodeURIComponent(`
New Trip Enquiry

Name: ${formData.get("name")}
Email: ${formData.get("email")}
Phone: ${formData.get("phone")}

Travel Start Date: ${formData.get("startDate")}
Travel End Date: ${formData.get("endDate")}
Number of Travellers: ${formData.get("travellers")}
Budget: ${formData.get("budget")}

Message:
${formData.get("message")}
    `);

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${message}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-eyebrow">LET'S PLAN SOMETHING SPECIAL</span>

          <h2>
            Your Kashmir story
            <br />
            <span>starts with a conversation.</span>
          </h2>

          <p>
            Have a trip in mind? Tell us what you would love to experience.
            We'll help you bring your Kashmir journey together.
          </p>
        </div>

        <div className="contact-layout">

          {/* Contact information */}

          <div className="contact-info">
            <div className="contact-info-content">
              <span className="contact-info-label">GET IN TOUCH</span>

              <h3>Let's make your trip personal.</h3>

              <p>
                Whether you're planning an adventure, a peaceful getaway
                or a cultural experience, we'd love to hear your ideas.
              </p>

              <div className="contact-info-divider"></div>

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <Mail size={19} />
                </span>

                <div>
                  <span>Email us</span>
                  <p>your-email@example.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <MapPin size={19} />
                </span>

                <div>
                  <span>Our destination</span>
                  <p>Kashmir, Jammu & Kashmir, India</p>
                </div>
              </div>

              <div className="contact-info-note">
                <span className="contact-note-dot"></span>
                <p>
                  Share your preferences. We'll take it from there.
                </p>
              </div>
            </div>

            <div className="contact-decoration">
              <span>GO ROAMINGO</span>
              <ArrowUpRight size={23} />
            </div>
          </div>

          {/* Enquiry form */}

          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <h3>Tell us about your trip</h3>
              <p>Fill in a few details to help us understand your plans.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">Phone number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Your contact number"
                />
              </div>

              <div className="contact-form-divider"></div>

              <div className="contact-form-subheading">
                <CalendarDays size={18} />
                <h4>Your travel plans</h4>
              </div>

              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="contact-start-date">Start date *</label>
                  <input
                    id="contact-start-date"
                    name="startDate"
                    type="date"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-end-date">End date *</label>
                  <input
                    id="contact-end-date"
                    name="endDate"
                    type="date"
                    required
                  />
                </div>
              </div>

              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="contact-travellers">
                    <Users size={14} /> Travellers *
                  </label>

                  <select
                    id="contact-travellers"
                    name="travellers"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>Select travellers</option>
                    <option value="1">1 traveller</option>
                    <option value="2">2 travellers</option>
                    <option value="3-4">3–4 travellers</option>
                    <option value="5-8">5–8 travellers</option>
                    <option value="9+">9 or more</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-budget">
                    <Wallet size={14} /> Approximate budget
                  </label>

                  <select
                    id="contact-budget"
                    name="budget"
                    defaultValue=""
                  >
                    <option value="">Select your budget</option>
                    <option value="Below ₹25,000">Below ₹25,000</option>
                    <option value="₹25,000–₹50,000">₹25,000–₹50,000</option>
                    <option value="₹50,000–₹1,00,000">₹50,000–₹1,00,000</option>
                    <option value="₹1,00,000–₹2,00,000">₹1,00,000–₹2,00,000</option>
                    <option value="Above ₹2,00,000">Above ₹2,00,000</option>
                    <option value="Not decided yet">Not decided yet</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">
                  What would you love to experience?
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your interests, preferred experiences or anything else we should know..."
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send your enquiry
                <Send size={17} />
              </button>

              <p className="contact-form-footnote">
                Your journey starts here. We'll use these details to
                understand your travel preferences.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
