
import React, { useState, useRef } from "react";
import "./EventEnquiry.css";

function EventEnquiry() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const turnstileRef = useRef(null);
  const turnstileWrapperRef = useRef(null);
  const [TurnstileComponent, setTurnstileComponent] = useState(null);

  // Load Turnstile only when the verification area approaches the viewport.
  React.useEffect(() => {
    const target = turnstileWrapperRef.current;
    if (!target || TurnstileComponent) return;

    let cancelled = false;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        observer.disconnect();

        try {
          const module = await import("@marsidev/react-turnstile");
          if (!cancelled) {
            setTurnstileComponent(() => module.Turnstile);
          }
        } catch (error) {
          console.error("Unable to load Turnstile:", error);
          setSubmitError(true);
        }
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(target);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [TurnstileComponent]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    if (!turnstileToken) {
      setSubmitError(true);
      return;
    }

    setIsSubmitting(true);
    setIsSubmitted(false);
    setSubmitError(false);

    const enquiry = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      occasion: formData.get("occasion"),
      event_date: formData.get("event_date"),
      guests: Number(formData.get("guests")),
      location: formData.get("location") || null,
      message: formData.get("message") || null,
      turnstileToken,
    };

    try {
      const { supabase } = await import("../../lib/superbase.js");

      const { data, error } = await supabase.functions.invoke(
        "submit-event-enquiry",
        {
          body: enquiry,
        }
      );

      if (error) throw error;

      if (!data?.success) {
        throw new Error(
          data?.error || "Unable to submit your enquiry."
        );
      }

      setIsSubmitted(true);
      form.reset();
      setTurnstileToken("");
      turnstileRef.current?.reset();

    } catch (error) {
      console.error("Event enquiry submission error:", error);

      setSubmitError(true);
      setTurnstileToken("");
      turnstileRef.current?.reset();

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="event-enquiry" id="event-enquiry">
      <div className="event-enquiry-content">

        <span className="event-enquiry-eyebrow">
          LET'S CREATE SOMETHING SPECIAL
        </span>

        <h2>Tell Us About Your Celebration</h2>

        <p>
          Share your vision with us. We'll help bring your perfect
          Kashmir celebration to life.
        </p>

        <form
          className="event-enquiry-form"
          onSubmit={handleSubmit}
        >
          <div className="event-form-group">
            <label htmlFor="event-name">Your Name</label>
            <input
              id="event-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              maxLength="100"
              required
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="event-email">Email Address</label>
            <input
              id="event-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              maxLength="254"
              required
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="event-phone">Phone Number</label>
            <input
              id="event-phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              maxLength="30"
              required
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="event-occasion">
              What are you celebrating?
            </label>

            <select
              id="event-occasion"
              name="occasion"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select an occasion
              </option>
              <option value="Romantic Celebration">
                Romantic Celebration
              </option>
              <option value="Wedding & Engagement">
                Wedding & Engagement
              </option>
              <option value="Birthday & Party">
                Birthday & Party
              </option>
              <option value="Ceremony & Gathering">
                Ceremony & Gathering
              </option>
              <option value="Custom Event">
                Custom Event
              </option>
            </select>
          </div>

          <div className="event-form-group">
            <label htmlFor="event-location">
              Preferred Location in Kashmir (Optional)
            </label>
            <input
              id="event-location"
              type="text"
              name="location"
              placeholder="e.g. Srinagar, Gulmarg..."
              maxLength="150"
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="event-date">Event Date</label>
            <input
              id="event-date"
              type="date"
              name="event_date"
              min={new Date().toLocaleDateString("en-CA", {
                timeZone: "Asia/Kolkata",
              })}
              required
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="event-guests">
              Expected Number of Guests
            </label>
            <input
              id="event-guests"
              type="number"
              name="guests"
              min="1"
              max="10000"
              placeholder="Number of guests"
              required
            />
          </div>

          <div className="event-form-group">
            <label htmlFor="event-message">
              Tell Us More About Your Event (Optional)
            </label>
            <textarea
              id="event-message"
              name="message"
              rows="4"
              maxLength="2000"
              placeholder="Describe your ideas, preferences or plans..."
            />
          </div>

          <div
            className="event-turnstile"
            ref={turnstileWrapperRef}
          >
            {TurnstileComponent && (
              <TurnstileComponent
                ref={turnstileRef}
                siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
                onSuccess={(token) => {
                  setTurnstileToken(token);
                  setSubmitError(false);
                }}
                onExpire={() => setTurnstileToken("")}
                onError={() => setTurnstileToken("")}
              />
            )}
          </div>

          {submitError && (
            <p className="event-submit-error" role="alert">
              Something went wrong. Please verify the security check
              and try again.
            </p>
          )}

          <button
            type="submit"
            disabled={
              isSubmitting ||
              isSubmitted ||
              !turnstileToken
            }
          >
            {isSubmitting
              ? "Submitting..."
              : isSubmitted
              ? "Enquiry Sent!"
              : "Send Event Enquiry"}
          </button>

        </form>
      </div>
    </section>
  );
}

export default EventEnquiry;
