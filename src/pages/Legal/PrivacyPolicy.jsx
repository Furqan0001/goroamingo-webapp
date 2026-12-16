
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  CalendarDays,
  Database,
  Mail,
  Users,
  LockKeyhole,
  UserRound,
  FileText,
} from "lucide-react";

import "./TermsAndConditions.css";
import SEO from "../../components/SEO";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: [
      "GoRoamingo respects your privacy and is committed to handling your personal information responsibly. This Privacy Policy explains how information is collected, used, stored and shared when you visit our website, submit a travel enquiry or communicate with our team.",
      "This policy applies to information processed through the GoRoamingo website and in connection with travel planning and related services offered by GoRoamingo.",
      "By using our website or submitting information to us, you acknowledge that you have been provided access to this Privacy Policy. Where consent is required, we will seek it through an appropriate affirmative action.",
    ],
  },
  {
    id: "information",
    title: "2. Information We Collect",
    content: [
      "The information we collect depends on how you interact with GoRoamingo and the services you request.",
      "Contact information may include your name, email address and phone number so that we can respond to your enquiry.",
      "Travel information may include preferred destinations, selected experiences, travel dates, number of travellers, budget preferences, accommodation or transport requirements and other details you choose to provide.",
      "Communication information may include messages, questions, feedback and details you share with our team through email, telephone, WhatsApp or other communication channels.",
      "Technical and security information may be processed when you use our website. This can include basic device or browser information, request information and anti-spam verification data, where applicable.",
      "Please avoid submitting sensitive personal information or documents unless they are genuinely required for a specific travel arrangement and we have explained why they are needed.",
    ],
  },
  {
    id: "collection",
    title: "3. How We Collect Information",
    content: [
      "We collect information directly from you when you complete the Build Your Trip enquiry form, contact our team, request an itinerary or communicate with us about a travel arrangement.",
      "Information may also be provided during follow-up discussions when we need additional details to prepare or coordinate your requested services.",
      "Our website may use security and anti-spam tools, including Cloudflare Turnstile, to help distinguish genuine enquiries from automated or abusive submissions. These tools may process technical information needed for verification.",
      "We aim to request only information that is reasonably relevant to the enquiry or service you are requesting.",
    ],
  },
  {
    id: "purposes",
    title: "4. How We Use Your Information",
    content: [
      "We use your information to understand your travel preferences, respond to enquiries and prepare customised itineraries and quotations.",
      "We may use it to check availability, coordinate accommodation, transportation, guides and experiences, communicate booking details and provide assistance before or during a trip.",
      "We may also use relevant information to maintain enquiry records, respond to complaints, prevent spam or misuse, protect our website, comply with legal obligations and manage our business operations.",
      "We will not use your enquiry details for unrelated promotional communications unless we have an appropriate legal basis and, where required, your consent.",
    ],
  },
  {
    id: "supabase",
    title: "5. Enquiry Storage and Supabase",
    content: [
      "When you submit a travel enquiry through our website, the information provided may be transmitted to and stored in our database infrastructure powered by Supabase.",
      "This allows GoRoamingo to receive, review and manage travel requests and follow up with customers about their requested arrangements.",
      "Access to enquiry records should be limited to authorised persons who need the information to handle customer requests and operate the service.",
      "Supabase processes information as a technology service provider supporting our website and database operations. Its handling of information is also subject to its applicable terms and privacy documentation.",
      "We do not publish customer enquiry records on the public website.",
    ],
  },
  {
    id: "email",
    title: "6. Email Notifications and Resend",
    content: [
      "GoRoamingo uses email services, including Resend, to send notifications related to travel enquiries and business operations.",
      "When you submit an enquiry, relevant details may be included in an email notification delivered to our designated business email address so that our team can review and respond to your request.",
      "We may also use email to communicate itinerary proposals, quotations, booking updates, important service information and responses to your questions.",
      "Email service providers process the information necessary to deliver these messages under their applicable service terms and privacy practices.",
      "Please remember that ordinary email communication may carry security risks. Avoid sending payment credentials, passwords or unnecessary sensitive documents by email.",
    ],
  },
  {
    id: "sharing",
    title: "7. Sharing Information with Travel Partners",
    content: [
      "To prepare or deliver the travel arrangements you request, GoRoamingo may need to share relevant information with selected third-party service providers.",
      "Depending on your itinerary, these may include hotels, homestays, drivers, transport operators, local guides, activity organisers and other travel partners.",
      "For example, we may share a traveller's name, contact details, travel dates, group size or relevant service preferences when those details are needed to check availability or coordinate an accepted arrangement.",
      "We aim to share only information reasonably necessary for the specific service. We do not authorise travel partners to use your information for unrelated purposes on our behalf.",
      "Where a provider independently determines how it uses information, its own privacy practices may also apply. We encourage customers to review relevant provider policies when dealing with them directly.",
    ],
  },
  {
    id: "service-providers",
    title: "8. Other Technology and Service Providers",
    content: [
      "In addition to Supabase and Resend, we may use trusted technology or professional service providers to support website hosting, security, spam prevention, communications, maintenance and business operations.",
      "These providers may process information only as needed to perform their services or as otherwise permitted by applicable law and their contractual arrangements.",
      "We do not claim that every provider stores information in a particular country or region. Data handling and transfer arrangements may depend on the services used and their applicable terms.",
    ],
  },
  {
    id: "no-sale",
    title: "9. Sale of Personal Information",
    content: [
      "GoRoamingo does not sell customers' personal information as a business practice.",
      "Information may be shared with service providers or technology partners where reasonably necessary to respond to an enquiry, coordinate a requested trip, operate our website or meet legal requirements, as explained in this policy.",
    ],
  },
  {
    id: "retention",
    title: "10. Data Retention",
    content: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including responding to enquiries, managing travel arrangements, maintaining business records, resolving disputes and meeting applicable legal obligations.",
      "Enquiry information that does not lead to a booking may still be retained for a reasonable period to manage follow-up communication and business records.",
      "When information is no longer required, we will take appropriate steps to erase or anonymise it, subject to applicable legal, accounting, security and record-retention requirements.",
      "The actual retention period may depend on the nature of the information, the services requested and applicable obligations.",
    ],
  },
  {
    id: "security",
    title: "11. Data Security",
    content: [
      "We take reasonable steps to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.",
      "These measures may include restricting access to enquiry records, using security features offered by our technology providers and maintaining appropriate safeguards for our website and business systems.",
      "No website, database, email system or method of electronic transmission can be guaranteed to be completely secure. We therefore cannot promise absolute security.",
      "If you believe your information has been exposed or misused in connection with GoRoamingo, please contact us promptly using the details published on our website.",
    ],
  },
  {
    id: "rights",
    title: "12. Your Privacy Rights and Choices",
    content: [
      "Subject to applicable law, you may contact us to request information about the personal data we hold about you, seek correction of inaccurate information or request erasure where the information is no longer required or may lawfully be erased.",
      "Where processing is based on consent, you may withdraw that consent. Withdrawal does not affect processing already carried out lawfully before the withdrawal, and certain information may still need to be retained or processed where permitted or required by law.",
      "You may also raise a privacy concern or grievance through our designated contact channel.",
      "We may need to verify your identity before acting on a request and may ask for additional information where reasonably necessary. We will respond in accordance with applicable legal requirements.",
      "Some requests may affect our ability to prepare or deliver a travel service. For example, we may be unable to coordinate a booking if essential traveller or contact information is unavailable.",
    ],
  },
  {
    id: "children",
    title: "13. Children's Information",
    content: [
      "Our website and travel enquiry services are intended to be used by adults arranging travel.",
      "Where information about a child is necessary for a family or group travel arrangement, it should be provided by a parent or lawful guardian and only to the extent necessary for that arrangement.",
      "We do not knowingly seek to collect children's personal information for unrelated purposes. Any processing involving children will be handled in accordance with applicable law and requirements relating to parental or guardian consent.",
    ],
  },
  {
    id: "cookies",
    title: "14. Cookies and Website Technologies",
    content: [
      "Our website and its supporting services may use cookies, local storage or similar technologies where needed for website functionality, security, preferences or performance.",
      "Third-party tools used for security or spam prevention may also process technical information when you interact with the website.",
      "The specific technologies in use may change as the website develops. Where required, we will provide appropriate information and choices about non-essential technologies.",
      "You can manage cookies through your browser settings, although disabling certain technologies may affect website functionality.",
    ],
  },
  {
    id: "external-links",
    title: "15. External Websites and Links",
    content: [
      "Our website may contain links to third-party websites, service providers or social media platforms.",
      "GoRoamingo does not control the privacy practices or content of external websites. When you follow an external link or interact directly with another provider, that provider's privacy policy and terms may apply.",
      "We recommend reviewing the relevant third-party policies before sharing personal information with them.",
    ],
  },
  {
    id: "transfers",
    title: "16. Data Processing and Transfers",
    content: [
      "Some technology providers engaged by GoRoamingo may process or store information using infrastructure located in different jurisdictions.",
      "Where personal information is processed by a provider or transferred across jurisdictions, we will take steps required by applicable law and our arrangements with that provider.",
      "The locations and safeguards applicable to a particular service may depend on the provider, account configuration and service terms.",
    ],
  },
  {
    id: "changes",
    title: "17. Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy when our services, technology providers, business practices or legal requirements change.",
      "The revised version will be published on this page with an updated revision date. Where required, we will provide additional notice or seek consent for a new or changed purpose of processing.",
      "We encourage you to review this page periodically.",
    ],
  },
  {
    id: "contact",
    title: "18. Privacy Questions and Grievances",
    content: [
      "For privacy questions, requests to access or correct information, erasure requests, consent withdrawals or complaints, please contact GoRoamingo through the official contact details published on our website.",
      "Before commercial launch, this section should identify the actual legal business name, privacy contact email, registered or principal business address and the person authorised to respond to privacy requests and grievances.",
      "Please include enough information for us to identify the relevant enquiry or travel arrangement. Do not include passwords, payment credentials or unnecessary sensitive documents in your message.",
    ],
  },
];

function PrivacyPolicy() {
  return (
    <main className="legal-page">
  <SEO
    title="Privacy Policy"
    description="Read GoRoamingo's Privacy Policy to understand how we collect, use, store and protect information submitted through our Kashmir travel website and enquiry forms."
    path="/privacy-policy"
  />
      <section className="legal-hero">
        <div className="legal-container">
          <Link to="/" className="legal-back-link">
            <ArrowLeft size={17} />
            Back to GoRoamingo
          </Link>

          <div className="legal-hero-content">
            <div className="legal-icon">
              <ShieldCheck size={25} />
            </div>

            <span className="legal-eyebrow">LEGAL & POLICIES</span>
            <h1>Privacy Policy</h1>
            <p>
              Learn how GoRoamingo collects, uses, stores and protects
              information when you plan your Kashmir journey with us.
            </p>

            <div className="legal-updated">
              <CalendarDays size={16} />
              <span>Last updated: 11 December 2026</span>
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

            <nav aria-label="Privacy policy sections">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="legal-document">
            <div className="legal-notice">
              <LockKeyhole size={20} />
              <p>
                Your travel details are used to respond to your request,
                prepare travel proposals and coordinate services you ask
                us to arrange.
              </p>
            </div>

            <div className="legal-introduction">
              <h2>Your information, handled with care</h2>
              <p>
                From your first enquiry to the coordination of your trip,
                we aim to collect only relevant information and use it
                transparently.
              </p>
            </div>

            <div className="privacy-flow">
              <div>
                <UserRound size={20} />
                <strong>Your enquiry</strong>
                <span>Travel preferences and contact details</span>
              </div>
              <div>
                <Database size={20} />
                <strong>Secure processing</strong>
                <span>Enquiry management through Supabase</span>
              </div>
              <div>
                <Mail size={20} />
                <strong>Team notification</strong>
                <span>Enquiry email notifications through Resend</span>
              </div>
              <div>
                <Users size={20} />
                <strong>Travel coordination</strong>
                <span>Relevant details shared when needed</span>
              </div>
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
              <ShieldCheck size={20} />
              <div>
                <h3>Have a privacy-related question?</h3>
                <p>
                  Contact our team if you want to understand how your
                  information is handled or need to make a privacy request.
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

export default PrivacyPolicy;
