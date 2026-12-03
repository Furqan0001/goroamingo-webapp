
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

import "./Footer.css";

// Add your actual contact details and social URLs here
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

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Main Footer */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              GoRoamingo<span>.</span>
            </a>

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
              <li><a href="#home">Home</a></li>
              <li><a href="#experiences">Experiences</a></li>
              <li><a href="#build-your-trip">Build Your Trip</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Experience Categories */}
          <div className="footer-column">
            <h3>Experiences</h3>

            <ul>
              <li><a href="#experiences">Travel</a></li>
              <li><a href="#experiences">Stays</a></li>
              <li><a href="#experiences">Adventure</a></li>
              <li><a href="#experiences">Food</a></li>
              <li><a href="#experiences">Culture</a></li>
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

            <a href="#contact" className="footer-contact-cta">
              Plan your experience
              <ArrowUpRight size={16} />
            </a>
          </div>
          <a
  href="https://wa.me/91YOURNUMBER"
  target="_blank"
  rel="noopener noreferrer"
  className="footer-contact-item"
>
  <FaWhatsapp size={19} />
  <span>Chat with us on WhatsApp</span>
</a>
        </div>

        {/* Newsletter / CTA */}
        <div className="footer-cta">
          <div>
            <h3>Ready to experience Kashmir differently?</h3>
            <p>Tell us what you love. We'll help you plan the journey.</p>
          </div>

          <a href="#build-your-trip" className="footer-cta-button">
            Start Planning
            <Send size={16} />
          </a>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {currentYear} GoRoamingo. All rights reserved.
          </p>

          <div className="footer-legal-links">
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms & Conditions</a>
          </div>

          <a href="#home" className="footer-back-top">
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
