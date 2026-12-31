
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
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
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <img src="/logo.png" alt="GoRoamingo" />
        </Link>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>

          <li>
            <Link to="/events" onClick={closeMenu}>
              Events
            </Link>
          </li>

          <li>
  <Link to="/stays" onClick={closeMenu}>
    Stays
  </Link>
</li>

          <li>
            <Link to="/about-us" onClick={closeMenu}>
              About Us
            </Link>
          </li>

          <li>
            <Link to="/#contact" onClick={closeMenu}>
              Contact Us
            </Link>
          </li>
        </ul>

        <Link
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
    </nav>
  );
}

export default Navbar;
