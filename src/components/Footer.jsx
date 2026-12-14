
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  MessageCircle,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaXTwitter,
  FaPinterestP,
  FaWhatsapp,
} from "react-icons/fa6";

import { Link } from "react-router-dom";
import "./Footer.css";

const contactDetails = {
  email: "",
  phone: "",
  whatsapp: "",
  location: "Kashmir, Jammu & Kashmir, India",
};

const socialLinks = [
  { name: "Instagram", icon: FaInstagram, url: "https://instagram.com/" },
  { name: "Facebook", icon: FaFacebookF, url: "https://facebook.com/" },
  { name: "YouTube", icon: FaYoutube, url: "https://youtube.com/" },
  { name: "X", icon: FaXTwitter, url: "https://x.com/" },
  { name: "LinkedIn", icon: FaLinkedinIn, url: "https://linkedin.com/" },
  { name: "Pinterest", icon: FaPinterestP, url: "https://pinterest.com/" },
];

const experienceLinks = [
  { name: "Travel", path: "/experiences/travel" },
  { name: "Stays", path: "/experiences/stays" },
  { name: "Adventure", path: "/experiences/adventure" },
  { name: "Food", path: "/experiences/food" },
  { name: "Culture", path: "/experiences/culture" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Main Footer */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              GoRoamingo<span>.</span>
            </Link>

            <p className="footer-description">
              Kashmir, the way you want to experience it.
              Discover unique experiences, explore at your
              own pace, and let us help you plan a journey
              around what you love.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Explore</h3>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/#experiences">Experiences</Link></li>
              <li><Link to="/#build-your-trip">Build Your Trip</Link></li>
              <li><Link to="/#about">About Us</Link></li>
              <li><Link to="/#contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Experience Categories */}
          <div className="footer-column">
            <h3>Experiences</h3>

            <ul>
              {experienceLinks.map((experience) => (
                <li key={experience.path}>
                  <Link to={experience.path}>
                    {experience.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            {contactDetails.email && (
              <a
                href={`mailto:${contactDetails.email}`}
                className="footer-contact-item"
              >
                <Mail size={17} />
                <span>{contactDetails.email}</span>
              </a>
            )}

            {contactDetails.phone && (
              <a
                href={`tel:${contactDetails.phone}`}
                className="footer-contact-item"
              >
                <Phone size={17} />
                <span>{contactDetails.phone}</span>
              </a>
            )}

            {contactDetails.whatsapp && (
              <a
                href={`https://wa.me/${contactDetails.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-item"
              >
                <MessageCircle size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            )}

            <div className="footer-contact-item">
              <MapPin size={17} />
              <span>{contactDetails.location}</span>
            </div>

            <a href="https://wa.me/91YOURNUMBER"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-item"
            >
              <FaWhatsapp size={19} />
              <span>Chat with us on WhatsApp</span>
            </a>

            <Link to="/#contact" className="footer-contact-cta">
              Plan your experience
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        {/* Newsletter / CTA */}
        <div className="footer-cta">
          <div>
            <h3>Ready to experience Kashmir differently?</h3>
            <p>
              Tell us what you love. We'll help you plan the journey.
            </p>
          </div>

          <Link to="/#contact" className="footer-cta-button">
            Start Planning
            <Send size={16} />
          </Link>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {currentYear} GoRoamingo. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <Link to="/privacy-policy">
  Privacy Policy
</Link>
            <Link to="/terms-and-conditions">
  Terms & Conditions
</Link>
          </div>

          <Link to="/" className="footer-back-top">
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
