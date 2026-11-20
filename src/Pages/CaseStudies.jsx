import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Pages.css";

function CaseStudies({ language }) {
  const german = language === "de";
  const applications = german
    ? [
        ["🏗️", "Infrastruktur & Bau", "Tragende Stahlkonstruktionen", "Bei großen Bauprojekten sind gleichbleibende Werkstoffqualität, präzise Maße und verlässliche Liefertermine entscheidend.", "Wir unterstützen Bauunternehmen mit Konstruktionsstahl, passenden Zuschnitten und einer Logistik, die auf die Bauphasen abgestimmt ist.", ["Stahl für Tragwerke", "Maßgenaue Zuschnitte", "Projektbezogene Lieferung"], "Gebäude und Infrastruktur, die Bestand haben."],
        ["⚙️", "Maschinen- & Anlagenbau", "Stahl für anspruchsvolle Fertigung", "Hersteller benötigen Werkstoffe mit dokumentierter Qualität, die sich zuverlässig verarbeiten lassen.", "Wir kombinieren geeignete Stahlsorten mit Werkstoffberatung, Rückverfolgbarkeit und abgestimmter Materialbereitstellung.", ["Werkstoffberatung", "Prüfzeugnisse", "Bedarfsgerechte Formate"], "Das richtige Material für leistungsfähige Maschinen."],
        ["⚡", "Energie & Mobilität", "Werkstoffe für den Wandel", "Energie- und Mobilitätssysteme verlangen langlebige Werkstoffe und eine belastbare Lieferkette.", "Wir unterstützen Projekte mit Stahl für technische Bauteile und koordinieren Spezifikation, Verarbeitung und Lieferung.", ["Spezialgüten", "Präzisionszuschnitte", "Verlässliche Versorgung"], "Bereit für die nächste Generation der Industrie."],
      ]
    : [
        ["🏗️", "Infrastructure & construction", "Structural steel for lasting projects", "Large construction projects depend on consistent material quality, precise dimensions, and reliable delivery schedules.", "We support contractors with structural steel, cut-to-size products, and logistics aligned to project phases.", ["Steel for structural work", "Accurate cut-to-size", "Project-aligned delivery"], "Building infrastructure made to last."],
        ["⚙️", "Engineering & machinery", "Steel for demanding production", "Manufacturers need dependable, documented material that performs consistently in their processes.", "We combine suitable grades with materials advice, traceability, and coordinated stock availability.", ["Materials expertise", "Inspection certificates", "Production-ready formats"], "The right material for high-performance machinery."],
        ["⚡", "Energy & mobility", "Materials for the transition", "Energy and mobility systems call for durable materials and resilient supply chains.", "We support projects with steel for technical components, coordinating specifications, processing, and delivery.", ["Special steel grades", "Precision cutting", "Dependable supply"], "Ready for the next generation of industry."],
      ];

  return (
    <div className="page-container">
      <section className="hero"><div className="hero-badge">{german ? "Stahl in der Praxis" : "Steel in action"}</div><h1>{german ? "Für Projekte gemacht." : "Made for real-world projects."}</h1><p className="subtitle">{german ? "Stahl, der Menschen, Maschinen und Ideen verbindet." : "Steel connecting people, machines, and ideas."}</p><p className="description">{german ? "Entdecken Sie, wie unser Produktsortiment und unsere Leistungen die Anforderungen verschiedener Industrien unterstützen." : "Explore how our steel products and services support the needs of different industries."}</p></section>
      <section className="case-studies-section"><div className="case-studies-grid">{applications.map(([image, industry, title, challenge, solution, results, close]) => <article key={industry} className="case-study-card"><div className="case-header"><div className="case-image-icon">{image}</div><div className="case-meta"><div className="case-company">{industry}</div><div className="case-industry">{german ? "Anwendungsbereich" : "Application area"}</div></div></div><h3>{title}</h3><div className="case-section"><h4>{german ? "Anforderung" : "The need"}</h4><p>{challenge}</p></div><div className="case-section"><h4>{german ? "Unser Beitrag" : "Our approach"}</h4><p>{solution}</p></div><div className="case-results"><h4>{german ? "Was wir liefern" : "What we provide"}</h4><ul className="results-list">{results.map((result) => <li key={result}><span className="result-icon">✓</span>{result}</li>)}</ul></div><div className="case-testimonial"><p className="testimonial-quote">{close}</p></div></article>)}</div></section>
      <section className="case-stats"><div className="section-header"><h2>{german ? "Von der Produktion bis zum Projekt" : "From production to project"}</h2><p>{german ? "Stahlkompetenz und zuverlässige Abläufe – abgestimmt auf Ihre Anforderungen." : "Steel expertise and reliable service, aligned to your requirements."}</p></div><div className="stats-grid">{(german ? [["40+", "Jahre Branchenerfahrung"], ["4", "Schritte zur Lieferung"], ["30+", "Exportmärkte"], ["1", "Ansprechpartner für Ihr Projekt"]] : [["40+", "years in the industry"], ["4", "steps to delivery"], ["30+", "export markets"], ["1", "dedicated project contact"]]).map(([value, label]) => <div key={label} className="stat-item"><div className="stat-value">{value}</div><div className="stat-desc">{label}</div></div>)}</div></section>
      <section className="cta-section"><div className="cta-content"><h2>{german ? "Was bauen Sie?" : "What are you building?"}</h2><p>{german ? "Erzählen Sie uns von Ihrem Vorhaben – wir besprechen die passende Stahllösung." : "Tell us about your project and we’ll discuss the right steel solution."}</p><Link to="/contact" className="btn btn-primary">{german ? "Projekt besprechen" : "Talk about your project"}</Link></div></section>
    </div>
  );
}

export default CaseStudies;
