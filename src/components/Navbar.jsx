
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
const isEventsPage = location.pathname === "/events";



  // Scroll to homepage sections when navigating from detail pages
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

  const closeMenu = () => setMenuOpen(false);


  return (
    <nav className={`navbar ${isEventsPage ? "navbar-transparent" : ""}`}>
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <img src="/logo.webp" alt="GoRoamingo" />
        </Link>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>

          <li>
            <Link to="/#experiences" onClick={closeMenu}>
              Experiences
            </Link>
          </li>

          <li>
            <Link to="/events" onClick={closeMenu}>
              Events
            </Link>
          </li>

          <li>
            <Link to="/#build-your-trip" onClick={closeMenu}>
              Build Your Trip
            </Link>
          </li>

          <li>
            <Link to="/#about" onClick={closeMenu}>
              About Us
            </Link>
          </li>

          <li>
            <Link to="/#contact" onClick={closeMenu}>
              Contact Us
            </Link>
          </li>
        </ul>

        {/* CTA */}
        <Link
          to="/explore-kashmir"
          className="nav-button"
          onClick={closeMenu}
        >
          Explore Kashmir
        </Link>

        {/* Mobile Menu */}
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
