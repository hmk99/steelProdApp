import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../Styles/Pages.css";

function Contact({ language }) {
  const german = language === "de";
  const location = useLocation();
  const selectedProduct = location.state && location.state.product;
  const [formData, setFormData] = useState(() => ({
    name: "",
    email: "",
    message: selectedProduct
      ? german
        ? `Ich interessiere mich für ${selectedProduct}.`
        : `I'm interested in ${selectedProduct}.`
      : "",
  }));
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return undefined;

    const timeout = window.setTimeout(() => setNotice(""), 5000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormData({ name: "", email: "", message: "" });
    setNotice(
      german
        ? "Vielen Dank für Ihre Anfrage. Wir melden uns in Kürze bei Ihnen."
        : "Thanks for getting in touch. Our team will be in touch soon.",
    );
  };

  return (
    <div className="page-container">
      <section className="hero"><div className="hero-badge">{german ? "Wir sind für Sie da" : "We’re here to help"}</div><h1>{german ? "Lassen Sie uns über Stahl sprechen." : "Let’s talk steel."}</h1><p className="subtitle">{german ? "Erzählen Sie uns, was Sie vorhaben." : "Tell us what you’re working on."}</p><p className="description">{german ? "Ob konkrete Produktspezifikation oder erste Projektidee – unser Team unterstützt Sie gerne bei den nächsten Schritten." : "Whether you have a detailed product specification or an early-stage project, our team is ready to help with next steps."}</p></section>
      <section className="content">
        <h2>{german ? "Anfrage senden" : "Send an enquiry"}</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group"><label htmlFor="name">{german ? "Name" : "Name"}</label><input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder={german ? "Vor- und Nachname" : "Your full name"} autoComplete="name" required /></div>
          <div className="form-group"><label htmlFor="email">{german ? "Geschäftliche E-Mail" : "Business email"}</label><input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder={german ? "sie@unternehmen.de" : "you@company.com"} autoComplete="email" required /></div>
          <div className="form-group"><label htmlFor="message">{german ? "Wie können wir helfen?" : "How can we help?"}</label><textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="5" placeholder={german ? "Teilen Sie Produkt, Güte, Maße, Menge und Liefertermin mit uns ..." : "Tell us about your product, grade, dimensions, quantity, and timeline ..."} required /></div>
          <button type="submit" className="submit-btn">{german ? "Anfrage absenden" : "Send enquiry"}</button>
        </form>
      </section>
      {notice && (
        <div className="contact-snackbar" role="status" aria-live="polite">
          <span className="snackbar-icon" aria-hidden="true">✓</span>
          <p>{notice}</p>
          <button
            type="button"
            className="snackbar-dismiss"
            aria-label={german ? "Meldung schließen" : "Dismiss notification"}
            onClick={() => setNotice("")}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default Contact;
