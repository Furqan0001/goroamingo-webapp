
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  ShieldCheck,
  CalendarDays,
  CreditCard,
  MapPin,
  AlertTriangle,
  Scale,
} from "lucide-react";

import "./TermsAndConditions.css";
import SEO from "../../components/SEO";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: [
      "Welcome to GoRoamingo. These Terms and Conditions govern your access to and use of the GoRoamingo website, travel enquiry services and travel-related arrangements.",
      "GoRoamingo provides travel planning and coordination services focused on Jammu and Kashmir, including customised itineraries, accommodation enquiries, transportation arrangements and local experiences.",
      "By accessing our website, submitting an enquiry or proceeding with a service offered by us, you agree to these Terms and Conditions. Please read them carefully before using our services.",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility and Website Use",
    content: [
      "You must provide accurate and complete information when using our website or requesting travel services.",
      "If you are making arrangements on behalf of other travellers, you confirm that you are authorised to provide their information and communicate the relevant terms to them.",
      "You agree not to misuse the website, submit misleading information, interfere with its operation or use its content for unlawful purposes.",
    ],
  },
  {
    id: "services",
    title: "3. Our Services",
    content: [
      "GoRoamingo facilitates customised travel planning and may assist with accommodation, local transportation, sightseeing, cultural experiences, outdoor activities and other travel-related arrangements.",
      "The services available may change depending on location, season, weather, operational conditions, local regulations and service-provider availability.",
      "Some services may be delivered by independent third-party providers. The identity of the provider and the applicable service arrangements will be communicated where relevant.",
      "Our website content is intended to help travellers explore available experiences. A photograph, description or listing does not guarantee that a particular service or location will be available on your travel dates.",
    ],
  },
  {
    id: "enquiries",
    title: "4. Travel Enquiries and Itinerary Proposals",
    content: [
      "Submitting a travel enquiry through GoRoamingo does not constitute a confirmed booking, reservation or contract for travel services.",
      "We may contact you to understand your preferences, dates, group size, budget and other requirements before preparing a proposed itinerary or quotation.",
      "Any itinerary or quotation provided is subject to availability, confirmation by relevant service providers and the terms communicated with that proposal.",
      "You are responsible for reviewing the proposed itinerary, traveller details, dates, inclusions, exclusions and pricing before accepting it.",
    ],
  },
  {
    id: "pricing",
    title: "5. Pricing and Quotations",
    content: [
      "Prices will be communicated through the applicable quotation or booking communication. Prices may depend on travel dates, number of travellers, accommodation category, transport requirements, activities and seasonal demand.",
      "A quotation should specify its validity period, applicable charges, inclusions and exclusions. Prices may change after the stated validity period or if the requested arrangements change.",
      "Unless expressly included in writing, a quotation should not be understood to include personal expenses, meals, entry fees, permits, insurance, additional activities, tips or other incidental costs.",
      "Any applicable taxes, additional charges or changes to the quoted price will be communicated before the relevant booking is confirmed.",
    ],
  },
  {
    id: "booking",
    title: "6. Booking Confirmation",
    content: [
      "A travel enquiry or itinerary proposal is not a booking confirmation.",
      "A booking will be treated as confirmed only after the customer has accepted the relevant quotation, the required availability has been verified, the applicable payment or deposit requirements have been fulfilled and GoRoamingo has issued written confirmation.",
      "Confirmation may be communicated through email, WhatsApp or another official communication channel identified by GoRoamingo.",
      "Customers should not assume that accommodation, transportation, activities or other services are reserved until they receive the relevant confirmation.",
    ],
  },
  {
    id: "payments",
    title: "7. Payments and Receipts",
    content: [
      "Payment amounts, due dates, accepted payment methods and payment recipients will be communicated in the applicable quotation or booking confirmation.",
      "Depending on the arrangement, payments may be collected by GoRoamingo or made directly to a designated service provider. Customers should follow only the payment instructions officially communicated for their booking.",
      "Customers should verify the payment recipient and retain transaction references and receipts for their records.",
      "Any advance payment, balance payment, additional charge or payment deadline will be governed by the written terms communicated for the particular booking.",
      "Failure to make a required payment by the communicated deadline may result in the relevant service becoming unavailable or the booking being cancelled, subject to the applicable booking terms.",
    ],
  },
  {
    id: "changes",
    title: "8. Changes to Travel Arrangements",
    content: [
      "Requests to change travel dates, traveller numbers, accommodation, transportation or activities must be communicated to GoRoamingo as early as possible.",
      "Changes are subject to availability and may result in revised prices, additional charges or cancellation charges imposed by relevant service providers.",
      "GoRoamingo will communicate material changes to the proposed arrangements and seek the customer's acceptance where required.",
      "We may need to suggest alternative arrangements when an original service becomes unavailable due to operational, weather-related, safety or other circumstances.",
    ],
  },
  {
    id: "cancellation",
    title: "9. Cancellations and Refunds",
    content: [
      "Cancellation requests must be submitted through the official contact channel communicated with the booking.",
      "Refund eligibility, cancellation charges and applicable deadlines will be determined by the cancellation terms provided with the customer's quotation or booking confirmation.",
      "Where a third-party provider is involved, its applicable cancellation and refund conditions may also apply. These conditions should be communicated to the customer before confirmation.",
      "Any eligible refund will be processed using the applicable payment arrangement and within the timeframe communicated to the customer.",
      "Please review our separate Cancellation and Refund Policy and the specific terms of your booking before making payment.",
    ],
  },
  {
    id: "third-parties",
    title: "10. Third-Party Service Providers",
    content: [
      "Certain travel services may be delivered by independent hotels, homestays, transport operators, guides, activity organisers and other local service providers.",
      "The availability, operational conditions and service-specific rules of these providers may affect the arrangements offered to customers.",
      "GoRoamingo will communicate relevant provider conditions and coordinate with providers as applicable. The responsibilities of GoRoamingo and each provider will depend on the particular service and arrangement.",
      "Nothing in these Terms removes any responsibility or consumer right that cannot lawfully be excluded.",
    ],
  },
  {
    id: "travel-documents",
    title: "11. Travel Documents and Permissions",
    content: [
      "Customers are responsible for carrying valid identification and any documents required for their travel.",
      "Certain destinations, routes or activities may require permits, permissions, registrations or compliance with local authority instructions.",
      "Where assistance with permits or permissions is offered, the applicable requirements, charges and responsibilities will be communicated separately.",
      "Access to restricted or regulated areas is never guaranteed and remains subject to the relevant authorities.",
    ],
  },
  {
    id: "safety",
    title: "12. Safety and Adventure Activities",
    content: [
      "Outdoor and adventure activities may involve inherent risks arising from terrain, altitude, weather, physical conditions and other environmental factors.",
      "Customers should follow safety instructions issued by authorised operators and guides and should disclose any relevant limitations that may affect their safe participation.",
      "Activities must be undertaken only where permitted and subject to the applicable safety requirements and operating conditions.",
      "GoRoamingo may recommend postponing, modifying or cancelling an activity where conditions are considered unsuitable or unsafe.",
      "Customers are encouraged to arrange appropriate travel and medical insurance for their journey and activities.",
    ],
  },
  {
    id: "local-conditions",
    title: "13. Weather, Road Conditions and Local Restrictions",
    content: [
      "Travel within Jammu and Kashmir may be affected by snowfall, rainfall, landslides, road closures, traffic restrictions, security advisories, government directions and other local conditions.",
      "Access to destinations, mountain routes, glaciers, trekking trails and outdoor activities may vary by season and may change without prior notice.",
      "GoRoamingo may propose alternative routes, dates or experiences when circumstances affect the original itinerary.",
      "Customers should follow official advisories and instructions issued by relevant local authorities during their journey.",
    ],
  },
  {
    id: "force-majeure",
    title: "14. Unforeseen Events and Force Majeure",
    content: [
      "Neither party should be treated as having failed to perform an obligation to the extent that performance is prevented by circumstances beyond reasonable control, subject to applicable law.",
      "Such circumstances may include natural disasters, extreme weather, public emergencies, epidemics, government restrictions, road closures, civil disturbances, transport disruptions or other extraordinary events.",
      "Where such circumstances affect a booking, GoRoamingo will communicate reasonably available alternatives and the applicable rescheduling, cancellation or refund arrangements.",
      "Any financial consequences will be handled in accordance with the applicable booking terms, provider conditions and applicable law.",
    ],
  },
  {
    id: "customer-conduct",
    title: "15. Customer Responsibilities and Local Respect",
    content: [
      "Customers are expected to behave responsibly, follow local laws and respect the customs, privacy, property and traditions of local communities.",
      "Customers must follow environmental guidelines and avoid littering, damaging natural sites, disturbing wildlife or engaging in prohibited activities.",
      "Customers are responsible for personal belongings and for following reasonable instructions issued by accommodation providers, guides, drivers and activity operators.",
    ],
  },
  {
    id: "complaints",
    title: "16. Customer Support and Grievances",
    content: [
      "Customers may contact GoRoamingo through the contact details published on our website to request assistance, report an issue or raise a complaint.",
      "Please provide your name, booking or enquiry reference, travel dates and a clear description of the concern so that we can review it.",
      "We will make reasonable efforts to acknowledge and address complaints within the applicable legal requirements and communicate the next steps.",
    ],
  },
  {
    id: "intellectual-property",
    title: "17. Intellectual Property",
    content: [
      "Website text, branding, logos, design elements and other original content belonging to GoRoamingo may not be copied, reproduced, distributed or commercially used without prior written permission.",
      "Photographs and other materials may belong to their respective owners or licensors and remain subject to their applicable rights.",
    ],
  },
  {
    id: "privacy",
    title: "18. Privacy and Personal Information",
    content: [
      "Information submitted through our website or during travel arrangements may be used to respond to enquiries, prepare itineraries, coordinate services, process bookings and provide customer support.",
      "Personal information will be handled in accordance with our Privacy Policy and applicable data protection laws.",
      "Please review our Privacy Policy to understand how information is collected, used, stored and shared where necessary to provide requested services.",
    ],
  },
  {
    id: "liability",
    title: "19. Responsibility and Liability",
    content: [
      "GoRoamingo will exercise reasonable care in communicating travel arrangements and coordinating the services it undertakes to provide.",
      "Responsibility for a particular service will depend on whether it is provided directly by GoRoamingo or by an independent provider and on the applicable agreement.",
      "Nothing in these Terms excludes or limits liability, consumer rights or remedies where such exclusion or limitation is prohibited by applicable law.",
      "Customers should raise concerns promptly so that appropriate assistance can be considered.",
    ],
  },
  {
    id: "law",
    title: "20. Governing Law and Disputes",
    content: [
      "These Terms are governed by the laws applicable in India, including applicable laws and regulations in the Union Territory of Jammu and Kashmir.",
      "Any dispute will be addressed through the remedies and dispute-resolution procedures available under applicable law.",
      "Nothing in these Terms restricts a customer's right to approach a competent consumer authority, commission or court.",
    ],
  },
  {
    id: "updates",
    title: "21. Changes to These Terms",
    content: [
      "GoRoamingo may update these Terms to reflect changes in its services, business operations or applicable legal requirements.",
      "The updated version will be published on this page with a revised date. Customers should review the Terms applicable to their use of the website or booking.",
    ],
  },
  {
    id: "contact",
    title: "22. Contact Information",
    content: [
      "For questions about these Terms, travel enquiries, bookings or complaints, please contact GoRoamingo using the official contact details published on our website.",
      "Business legal name, registered address, customer support email and grievance contact details should be added here before the website is launched commercially.",
    ],
  },
];

function TermsAndConditions() {
  return (
    <main className="legal-page">
  <SEO
    title="Terms & Conditions"
    description="Read GoRoamingo's Terms & Conditions covering website use, travel enquiries, customised itineraries, quotations and the services offered through our Kashmir travel platform."
    path="/terms-and-conditions"
  />
      <section className="legal-hero">
        <div className="legal-container">
          <Link to="/" className="legal-back-link">
            <ArrowLeft size={17} />
            Back to GoRoamingo
          </Link>

          <div className="legal-hero-content">
            <div className="legal-icon">
              <FileText size={25} />
            </div>

            <span className="legal-eyebrow">LEGAL & POLICIES</span>
            <h1>Terms & Conditions</h1>
            <p>
              Clear information about using GoRoamingo, planning your
              journey and arranging travel experiences across Kashmir.
            </p>

            <div className="legal-updated">
              <CalendarDays size={16} />
              <span>Last updated: 10 December 2026</span>
            </div>
          </div>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="legal-container legal-layout">
          <aside className="legal-sidebar">
            <div className="legal-sidebar-heading">
              <FileText size={17} />
              <span>ON THIS PAGE</span>
            </div>

            <nav aria-label="Terms and conditions sections">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="legal-document">
            <div className="legal-notice">
              <ShieldCheck size={20} />
              <p>
                Please read these terms before submitting an enquiry or
                proceeding with a travel arrangement through GoRoamingo.
              </p>
            </div>

            <div className="legal-introduction">
              <h2>Our commitment to transparent travel planning</h2>
              <p>
                We want every traveller to understand how our services
                work, what to expect from a quotation and when a travel
                arrangement becomes confirmed.
              </p>
            </div>

            {sections.map((section) => (
              <section
                className="legal-article-section"
                id={section.id}
                key={section.id}
              >
                <h2>{section.title}</h2>

                {section.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </section>
            ))}

            <div className="legal-footer-note">
              <Scale size={20} />
              <div>
                <h3>Need clarification?</h3>
                <p>
                  If you have questions about a travel proposal or these
                  terms, contact our team before proceeding with your
                  arrangements.
                </p>
                <Link to="/#contact">Contact GoRoamingo</Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default TermsAndConditions;
