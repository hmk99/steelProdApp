import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/Pages.css";

function Pricing({ language }) {
  const [supplyTerm, setSupplyTerm] = useState("spot");
  const german = language === "de";
  const plans = german
    ? [
        { name: "Projektbedarf", description: "Für einzelne Bestellungen und zeitlich begrenzte Vorhaben", spot: "Angebot", contract: "Angebot", popular: false, features: ["Flexible Bestellmengen", "Breite Produktauswahl", "Projektbezogene Spezifikation", "Liefertermin nach Absprache"], cta: "Anfrage senden" },
        { name: "Regelmäßiger Bedarf", description: "Planbare Versorgung für laufende Produktion", spot: "Angebot", contract: "Angebot", popular: true, features: ["Geplante Abrufe", "Abgestimmte Lagerhaltung", "Fester Ansprechpartner", "Regelmäßige Bedarfsplanung", "Lieferplanung"], cta: "Versorgung besprechen" },
        { name: "Strategische Partnerschaft", description: "Individuelle Versorgung für komplexe Bedarfe", spot: "Individuell", contract: "Individuell", popular: false, features: ["Individuelle Liefervereinbarung", "Technische Unterstützung", "Projekt- und Bestandskoordination", "Qualitätsdokumentation", "Persönliche Betreuung"], cta: "Kontakt aufnehmen" },
      ]
    : [
        { name: "Project supply", description: "For single orders and time-bound projects", spot: "Quote", contract: "Quote", popular: false, features: ["Flexible order quantities", "Wide product range", "Project-specific specification", "Delivery by arrangement"], cta: "Request a quote" },
        { name: "Ongoing supply", description: "Predictable supply for continuous production", spot: "Quote", contract: "Quote", popular: true, features: ["Planned call-offs", "Coordinated stockholding", "Dedicated point of contact", "Regular demand planning", "Delivery scheduling"], cta: "Discuss supply" },
        { name: "Strategic partnership", description: "Tailored supply for complex requirements", spot: "Custom", contract: "Custom", popular: false, features: ["Tailored supply agreement", "Technical support", "Project and inventory coordination", "Quality documentation", "Dedicated account support"], cta: "Contact our team" },
      ];
  const faqs = german
    ? [
        ["Wie erhalte ich ein Angebot?", "Senden Sie uns Produkt, Güte, Abmessungen, Menge und Lieferort. Unser Team meldet sich mit den nächsten Schritten."],
        ["Welche Angaben benötigen Sie?", "Hilfreich sind Werkstoffgüte, Norm, Maße und Toleranzen, benötigte Menge, gewünschter Termin sowie Prüf- und Dokumentationsanforderungen."],
        ["Bieten Sie regelmäßige Lieferungen an?", "Ja. Wir besprechen mit Ihnen Abrufpläne, Lagerhaltung und Lieferintervalle, die zu Ihrer Produktion passen."],
        ["Sind kundenspezifische Zuschnitte möglich?", "Wir bieten verschiedene Verarbeitungsoptionen. Teilen Sie uns Zeichnungen oder Maßangaben mit, damit wir die Möglichkeiten prüfen können."],
      ]
    : [
        ["How do I request a quote?", "Send us the product, grade, dimensions, quantity, and delivery location. Our team will get back to you with next steps."],
        ["What information should I provide?", "Grade and standard, dimensions and tolerances, quantity, required date, and any testing or documentation needs are helpful."],
        ["Can you support regular deliveries?", "Yes. We can discuss call-off schedules, stockholding, and delivery intervals to suit your production."],
        ["Can you provide custom cutting?", "We offer a range of processing options. Share a drawing or dimensions and we’ll confirm what’s possible."],
      ];

  return (
    <div className="page-container">
      <section className="hero"><div className="hero-badge">{german ? "Versorgung nach Ihrem Bedarf" : "Supply shaped around your needs"}</div><h1>{german ? "Die passende Versorgung beginnt im Gespräch." : "The right supply starts with a conversation."}</h1><p className="subtitle">{german ? "Für einzelne Projekte oder langfristige Zusammenarbeit." : "For one-off projects or long-term partnerships."}</p><p className="description">{german ? "Jeder Stahlbedarf ist anders. Teilen Sie uns Ihre Anforderungen mit – wir erstellen ein individuelles Angebot passend zu Produkt, Menge und Lieferplan." : "Every steel requirement is different. Tell us what you need and we’ll prepare a proposal around your product, volume, and delivery schedule."}</p></section>
      <div className="billing-toggle" role="group" aria-label={german ? "Liefermodell wählen" : "Choose supply model"}>
        <button className={`toggle-btn ${supplyTerm === "spot" ? "active" : ""}`} onClick={() => setSupplyTerm("spot")}>{german ? "Projektbestellung" : "Project order"}</button>
        <button className={`toggle-btn ${supplyTerm === "contract" ? "active" : ""}`} onClick={() => setSupplyTerm("contract")}>{german ? "Regelmäßige Versorgung" : "Ongoing supply"}<span className="badge">{german ? "Planbar" : "Planned"}</span></button>
      </div>
      <section className="pricing-section"><div className="pricing-grid">{plans.map((plan) => <article key={plan.name} className={`pricing-card ${plan.popular ? "popular" : ""}`}>{plan.popular && <div className="popular-badge">{german ? "Beliebte Wahl" : "Popular choice"}</div>}<h3>{plan.name}</h3><p className="plan-description">{plan.description}</p><div className="price"><span className="amount">{supplyTerm === "contract" ? plan.contract : plan.spot}</span></div><p className="pricing-subtext">{german ? "Individuell kalkuliert nach Güte, Menge und Lieferort" : "Quoted to your grade, volume, and delivery location"}</p><Link to="/contact" className={`btn ${plan.popular ? "btn-primary" : "btn-secondary"}`}>{plan.cta}</Link><div className="features-list">{plan.features.map((feature) => <div key={feature} className="feature-item"><span className="feature-check">✓</span><span>{feature}</span></div>)}</div></article>)}</div></section>
      <section className="comparison-section"><div className="section-header"><h2>{german ? "Ein Angebot, das zu Ihnen passt" : "A proposal that fits your needs"}</h2><p>{german ? "Preise richten sich nach Werkstoffgüte, Abmessungen, Menge, Verarbeitung und Lieferort." : "Pricing depends on grade, dimensions, volume, processing, and delivery location."}</p></div></section>
      <section className="faq-section"><div className="section-header"><h2>{german ? "Häufige Fragen" : "Frequently asked questions"}</h2><p>{german ? "Sie haben Fragen? Wir helfen gerne weiter." : "Need more information? We’re happy to help."}</p></div><div className="faq-grid">{faqs.map(([question, answer]) => <article key={question} className="faq-card"><h4>{question}</h4><p>{answer}</p></article>)}</div></section>
      <section className="pricing-contact"><div className="contact-box"><h2>{german ? "Sie haben besondere Anforderungen?" : "Have a specific requirement?"}</h2><p>{german ? "Sprechen Sie mit unserem Team über Ihre Werkstoffspezifikation und Ihren Lieferplan." : "Talk to our team about your material specification and delivery schedule."}</p><Link to="/contact" className="btn btn-primary">{german ? "Individuelles Angebot anfordern" : "Request a tailored quote"}</Link></div></section>
    </div>
  );
}

export default Pricing;
