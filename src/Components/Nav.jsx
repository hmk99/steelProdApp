import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../Styles/Nav.css";

function Nav({ language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const german = language === "de";

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <div
        className={`menu-backdrop ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      />
      <nav>
        <div className="nav-container">
          <Link to="/" className="nav-brand">
            <span className="wordmark"><span>IRON</span>RIDGE</span>
          </Link>
          <button
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>
              <Link
                to="/"
                className={`nav-link ${isActive("/") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Startseite" : "Home"}
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className={`nav-link ${isActive("/services") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Leistungen" : "Services"}
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className={`nav-link ${isActive("/products") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Produkte" : "Products"}
              </Link>
            </li>
            <li>
              <Link
                to="/case-studies"
                className={`nav-link ${isActive("/case-studies") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Anwendungen" : "Applications"}
              </Link>
            </li>
            <li>
              <Link
                to="/pricing"
                className={`nav-link ${isActive("/pricing") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Lieferoptionen" : "Supply"}
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-link ${isActive("/about") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Unternehmen" : "About"}
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`nav-link ${isActive("/contact") ? "active" : ""}`}
                onClick={closeMenu}
              >
                {german ? "Kontakt" : "Contact"}
              </Link>
            </li>
          </ul>
          <label className="language-picker">
            <span className="language-label">{german ? "Sprache" : "Language"}</span>
            <select
              aria-label={german ? "Sprache auswählen" : "Select language"}
              value={language}
              onChange={(event) => onLanguageChange(event.target.value)}
            >
              <option value="en">EN</option>
              <option value="de">DE</option>
            </select>
          </label>
        </div>
      </nav>
    </>
  );
}

export default Nav;
