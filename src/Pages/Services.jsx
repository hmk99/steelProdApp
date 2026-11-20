import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Pages.css";

function Services({ language }) {
  const german = language === "de";
  const services = german
    ? [
        ["⚙️", "Schneiden & Zuschnitt", "Präzise Zuschnitte nach Ihren Zeichnungen, damit Ihr Material direkt weiterverarbeitet werden kann.", ["Laser- und Plasmaschnitt", "Individuelle Längen", "Kantenbearbeitung"]],
        ["🧪", "Werkstoffberatung", "Fachkundige Unterstützung bei Güteauswahl, Normen, Toleranzen und Werkstoffanforderungen.", ["Werkstoffauswahl", "Spezifikationsprüfung", "Technische Beratung"]],
        ["🔍", "Prüfung & Rückverfolgbarkeit", "Prüfungen und Dokumentation unterstützen Ihre Qualitätssicherung in der Fertigung.", ["Prüfzeugnisse", "Chargenrückverfolgbarkeit", "Maßkontrolle"]],
        ["📦", "Lagerung & Bestandsplanung", "Koordinierte Lagerhaltung hilft, den Materialfluss planbar und effizient zu gestalten.", ["Lagerprogramme", "Abruflieferungen", "Bedarfskoordination"]],
        ["🚛", "Transport & Logistik", "Zuverlässige Versandplanung schützt Material und unterstützt Ihre Liefertermine.", ["Flexible Versandoptionen", "Sorgfältige Verpackung", "Terminabstimmung"]],
        ["🤝", "Langfristige Versorgung", "Ein fester Ansprechpartner unterstützt Ihre wiederkehrenden und projektbezogenen Bedarfe.", ["Rahmenvereinbarungen", "Projektversorgung", "Persönlicher Kontakt"]],
      ]
    : [
        ["⚙️", "Cutting & processing", "Accurate cut-to-size products made to your drawings, ready for the next step in your production.", ["Laser and plasma cutting", "Custom lengths", "Edge preparation"]],
        ["🧪", "Materials expertise", "Practical guidance on grade selection, standards, tolerances, and material requirements.", ["Grade selection", "Specification review", "Technical advice"]],
        ["🔍", "Testing & traceability", "Testing and documentation to support quality assurance in your manufacturing process.", ["Inspection certificates", "Batch traceability", "Dimensional checks"]],
        ["📦", "Stock & inventory planning", "Coordinated stockholding helps make your material flow more predictable and efficient.", ["Stock programmes", "Call-off deliveries", "Demand planning"]],
        ["🚛", "Transport & logistics", "Reliable dispatch planning protects your materials and helps meet your delivery schedule.", ["Flexible delivery options", "Careful packaging", "Schedule coordination"]],
        ["🤝", "Long-term supply", "A dedicated contact supports your ongoing and project-specific material needs.", ["Supply agreements", "Project supply", "Personal support"]],
      ];
  const steps = german
    ? [["01", "Besprechen", "Wir klären Ihren Bedarf, Ihren Zeitplan und die technischen Anforderungen."], ["02", "Abstimmen", "Gemeinsam legen wir Spezifikation, Verarbeitung und Lieferplan fest."], ["03", "Umsetzen", "Unser Team koordiniert Fertigung, Qualitätsprüfung und Logistik."], ["04", "Weiterentwickeln", "Wir werten Ihre Rückmeldung aus und verbessern die Zusammenarbeit."]]
    : [["01", "Discuss", "We understand your requirements, timing, and technical needs."], ["02", "Plan", "Together, we agree the specification, processing, and delivery plan."], ["03", "Deliver", "Our team coordinates production, quality checks, and logistics."], ["04", "Improve", "We use your feedback to make the partnership work even better."]];

  return (
    <div className="page-container">
      <section className="hero"><div className="hero-badge">{german ? "Mehr als Stahl" : "More than steel"}</div><h1>{german ? "Leistungen, die weiterbringen." : "Services that move you forward."}</h1><p className="subtitle">{german ? "Ihr Partner entlang der gesamten Lieferkette." : "Your partner across the steel supply chain."}</p><p className="description">{german ? "Von der Werkstoffberatung bis zur Lieferung – wir passen unsere Leistungen an Ihre Produktion, Ihren Zeitplan und Ihre Anforderungen an." : "From materials advice to delivery, we tailor our services to your production, schedule, and requirements."}</p></section>
      <section className="services-grid">{services.map(([icon, title, description, features]) => <article key={title} className="service-card"><div className="service-icon">{icon}</div><h3>{title}</h3><p className="service-description">{description}</p><ul className="service-features">{features.map((feature) => <li key={feature}><span className="check-mark">✓</span>{feature}</li>)}</ul></article>)}</section>
      <section className="service-process"><div className="section-header"><h2>{german ? "So arbeiten wir zusammen" : "How we work together"}</h2><p>{german ? "Ein transparenter Prozess, der auf Ihre Anforderungen ausgerichtet ist." : "A straightforward process focused on your requirements."}</p></div><div className="process-steps">{steps.map(([number, title, description]) => <article key={number} className="process-step"><div className="step-number">{number}</div><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="cta-section"><div className="cta-content"><h2>{german ? "Sie planen ein Projekt?" : "Planning a project?"}</h2><p>{german ? "Sprechen Sie mit unseren Stahlexperten über Ihre Anforderungen." : "Talk to our steel specialists about what you need."}</p><Link to="/contact" className="btn btn-primary">{german ? "Projekt besprechen" : "Discuss your project"}</Link></div></section>
    </div>
  );
}

export default Services;
