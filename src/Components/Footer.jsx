import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Footer.css";

function Footer({ language }) {
  const currentYear = new Date().getFullYear();
  const german = language === "de";

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-brand">IRONRIDGE STEEL</h3>
          <p className="footer-description">
            {german
              ? "Stahl mit Verantwortung. Seit Generationen gefertigt für die Infrastruktur von morgen."
              : "Steel made with purpose. Crafted for the infrastructure of tomorrow."}
          </p>
        </div>

        <div className="footer-section">
          <h4 className="footer-title">{german ? "Stahl & Service" : "Steel & service"}</h4>
          <ul className="footer-links">
            <li>
              <Link to="/products">{german ? "Produkte" : "Products"}</Link>
            </li>
            <li>
              <Link to="/services">{german ? "Leistungen" : "Services"}</Link>
            </li>
            <li>
              <Link to="/pricing">{german ? "Lieferoptionen" : "Supply options"}</Link>
            </li>
            <li>
              <Link to="/case-studies">{german ? "Anwendungen" : "Applications"}</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-title">{german ? "Unternehmen" : "Company"}</h4>
          <ul className="footer-links">
            <li>
              <Link to="/about">{german ? "Über uns" : "About us"}</Link>
            </li>
            <li>
              <Link to="/about">{german ? "Nachhaltigkeit" : "Sustainability"}</Link>
            </li>
            <li>
              <Link to="/case-studies">{german ? "Branchen" : "Industries"}</Link>
            </li>
            <li>
              <Link to="/services">{german ? "Unser Prozess" : "Our process"}</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-title">{german ? "Kontakt" : "Get in touch"}</h4>
          <ul className="footer-links">
            <li>
              <Link to="/contact">{german ? "Angebot anfordern" : "Request a quote"}</Link>
            </li>
            <li>
              <Link to="/contact">{german ? "Lieferanfrage" : "Delivery enquiry"}</Link>
            </li>
            <li>
              <Link to="/contact">{german ? "Qualitätsanfrage" : "Quality enquiry"}</Link>
            </li>
            <li>
              <Link to="/contact">{german ? "Kontakt" : "Contact"}</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © {currentYear} IRONRIDGE STEEL. {german ? "Alle Rechte vorbehalten." : "All rights reserved."}
        </p>
        <p className="footer-badge">
          {german ? "Stahl, auf den man bauen kann." : "Steel you can build on."}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
