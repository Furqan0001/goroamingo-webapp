
import React from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
} from "lucide-react";
import "./Contact.css";

function formatDateForInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return formatDateForInput(date);
}

function getDayAfterDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return formatDateForInput(date);
}

function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitMessage, setSubmitMessage] = React.useState("");
  const [submitError, setSubmitError] = React.useState(false);
  const [startDate, setStartDate] = React.useState("");
  const [turnstileToken, setTurnstileToken] = React.useState("");

  const [stayContext, setStayContext] = React.useState(null);
  const [stayContextLoading, setStayContextLoading] = React.useState(false);
  const [stayContextError, setStayContextError] = React.useState(false);

  const turnstileRef = React.useRef(null);
  const turnstileWrapperRef = React.useRef(null);
  const [TurnstileComponent, setTurnstileComponent] = React.useState(null);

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

  // Read the selected stay from the URL and verify it against Supabase.
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const staySlug = params.get("stay");

    if (!staySlug) return;

    let cancelled = false;

    const loadStay = async () => {
      setStayContextLoading(true);

      try {
        const { supabase } = await import("../lib/superbase.js");

        const { data, error } = await supabase
          .from("stays")
          .select("id, name, slug, destination, location")
          .eq("slug", staySlug)
          .eq("published", true)
          .maybeSingle();

        if (cancelled) return;

        if (error || !data) {
          console.error("Unable to load selected stay:", error);
          setStayContextError(true);
          setStayContext(null);
        } else {
          setStayContext(data);
          setStayContextError(false);
        }
      } catch (error) {
        if (cancelled) return;

        console.error("Unable to load selected stay:", error);
        setStayContextError(true);
        setStayContext(null);
      } finally {
        if (!cancelled) setStayContextLoading(false);
      }
    };

    loadStay();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const start = formData.get("startDate");
    const end = formData.get("endDate");

    if (end < start) {
      setSubmitError(true);
      setSubmitMessage(
        "Your end date cannot be before your start date."
      );
      return;
    }

    if (stayContextLoading || stayContextError) {
      setSubmitError(true);
      setSubmitMessage(
        "We couldn't verify the selected stay. Please reload the page and try again."
      );
      return;
    }

    if (!turnstileToken) {
      setSubmitError(true);
      setSubmitMessage(
        "Please complete the security verification before submitting."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitError(false);

    const enquiry = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || null,
      start_date: start,
      end_date: end,
      travellers: formData.get("travellers"),
      budget: formData.get("budget") || null,
      message: formData.get("message") || null,

      // Selected accommodation details, if applicable.
     stay_id: stayContext?.id || null,
stay_name: stayContext?.name || null,
stay_slug: stayContext?.slug || null,
stay_destination: stayContext?.destination || null,
stay_location: stayContext?.location || null,

      turnstileToken,
    };

    try {
      const { supabase } = await import("../lib/superbase.js");

      const { data, error } = await supabase.functions.invoke(
        "submit-trip-enquiry",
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

      setSubmitMessage(
        "Your enquiry has been submitted successfully! We'll get back to you soon."
      );

      form.reset();
      setStartDate("");
      setTurnstileToken("");
      turnstileRef.current?.reset();
    } catch (error) {
      console.error("Enquiry submission error:", error);
      setSubmitError(true);
      setSubmitMessage(
        "Something went wrong. Please try again in a moment."
      );

      setTurnstileToken("");
      turnstileRef.current?.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-eyebrow">
            LET'S PLAN SOMETHING SPECIAL
          </span>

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
                  <p>info@goroamingo.com</p>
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

          <div className="contact-form-wrapper" id="contact-form">
            <div className="contact-form-heading">
              <h3>Tell us about your trip</h3>
              <p>
                Fill in a few details to help us understand your plans.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              {stayContextLoading && (
                <p role="status">
                  Loading your selected accommodation...
                </p>
              )}

              {stayContext && (
                <div className="selected-stay-context">
                  <span>ACCOMMODATION ENQUIRY</span>
                  <strong>{stayContext.name}</strong>
                  <p>Your enquiry will include this selected property.</p>
                </div>
              )}

              {stayContextError && (
                <p role="alert" style={{ color: "#DC2626" }}>
                  We couldn't load the selected accommodation.
                  Please return to the property page and try again.
                </p>
              )}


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
                    min={getTomorrowDate()}
                    value={startDate}
                    onChange={(event) =>
                      setStartDate(event.target.value)
                    }
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-end-date">End date *</label>
                  <input
                    id="contact-end-date"
                    name="endDate"
                    type="date"
                    min={
                      startDate
                        ? getDayAfterDate(startDate)
                        : getTomorrowDate()
                    }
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
                    <option value="" disabled>
                      Select travellers
                    </option>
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
                    <option value="₹25,000–₹50,000">
                      ₹25,000–₹50,000
                    </option>
                    <option value="₹50,000–₹1,00,000">
                      ₹50,000–₹1,00,000
                    </option>
                    <option value="₹1,00,000–₹2,00,000">
                      ₹1,00,000–₹2,00,000
                    </option>
                    <option value="Above ₹2,00,000">
                      Above ₹2,00,000
                    </option>
                    <option value="Not decided yet">
                      Not decided yet
                    </option>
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

              {/* Cloudflare Turnstile verification */}

              <div
                className="turnstile-wrapper"
                ref={turnstileWrapperRef}
              >
                {TurnstileComponent && (
                  <TurnstileComponent
                    ref={turnstileRef}
                    siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onExpire={() => setTurnstileToken("")}
                    onError={() => setTurnstileToken("")}
                  />
                )}
              </div>

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  !turnstileToken ||
                  stayContextLoading ||
                  stayContextError
                }
                className="submit-enquiry-btn"
              >
                <span>
                  {isSubmitting
                    ? "Submitting..."
                    : "Send Enquiry"}
                </span>
                {!isSubmitting && <ArrowUpRight size={20} />}
                           </button>

              {submitMessage && (
                <p
                  role="status"
                  style={{
                    color: submitError ? "#DC2626" : "#15803D",
                    marginTop: "14px",
                    marginBottom: "0",
                  }}
                >
                  {submitMessage}
                </p>
              )}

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
