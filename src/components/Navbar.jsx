
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import {
  House,
  CalendarDays,
  BedDouble,
  Users,
  MessageCircle,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const isHome = location.pathname === "/";
  const isEventsPage = location.pathname === "/events";
  const isExplorePage = location.pathname === "/explore-kashmir";
  const isPlacePage = location.pathname.startsWith("/places/");
  const isExperiencePage = location.pathname.startsWith("/experiences/");
  const isStaysPage = location.pathname === "/stays";
  const isAboutPage = location.pathname === "/about-us";

  const hasHero =
    isHome ||
    isExplorePage ||
    isEventsPage ||
    isPlacePage ||
    isExperiencePage ||
    isStaysPage ||
    isAboutPage;

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const sectionId = decodeURIComponent(location.hash.slice(1));

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`navbar
        ${hasHero ? "navbar-home" : ""}
        ${menuOpen ? "navbar-menu-open" : ""}
        ${scrolled ? "navbar-scrolled" : ""}
      `}
    >
      <div className="nav-container">
        <Link prefetch="intent" to="/" className="nav-logo" onClick={closeMenu}>
          <img src="/logo.webp" alt="GoRoamingo" />
        </Link>

        <div className={`nav-drawer ${menuOpen ? "active" : ""}`}>
  <div className="mobile-drawer-header">
  <span className="drawer-title">MENU</span>

  <button
    className="drawer-close"
    onClick={closeMenu}
    aria-label="Close navigation"
  >
    ✕
  </button>
</div>

  <ul className="nav-links">
  <li>
    <Link prefetch="intent" to="/" onClick={closeMenu}>
      <House size={19} strokeWidth={1.7} />
      <span>Home</span>
    </Link>
  </li>

  <li>
    <Link prefetch="intent" to="/events" onClick={closeMenu}>
      <CalendarDays size={19} strokeWidth={1.7} />
      <span>Events</span>
    </Link>
  </li>

  <li>
    <Link prefetch="intent" to="/stays" onClick={closeMenu}>
      <BedDouble size={19} strokeWidth={1.7} />
      <span>Stays</span>
    </Link>
  </li>

  <li>
    <Link prefetch="intent" to="/about-us" onClick={closeMenu}>
      <Users size={19} strokeWidth={1.7} />
      <span>About Us</span>
    </Link>
  </li>

      <li>
      <Link prefetch="intent" to="/#contact-form" onClick={closeMenu}>
        <MessageCircle size={19} strokeWidth={1.7} />
        <span>Contact Us</span>
      </Link>
    </li>
</ul>

<a
  href="https://wa.me/919797168636"
  className="drawer-whatsapp"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaWhatsapp size={21} />
  <span>Chat with us on WhatsApp</span>
</a>

</div>

        <Link prefetch="intent"
          to="/explore-kashmir"
          className="nav-button"
          onClick={closeMenu}
        >
          Explore Kashmir
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      {menuOpen && (
  <button
    className="nav-overlay"
    onClick={closeMenu}
    aria-label="Close navigation"
  />
)}
{isHome && !menuOpen && (
  <a
    href="https://wa.me/919797168636"
    className="floating-whatsapp"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with GoRoamingo on WhatsApp"
  >
    <FaWhatsapp size={28} />
  </a>
)}
    </nav>
  );
}

export default Navbar;
