import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Pages.css";

function Home({ language }) {
  const german = language === "de";
  const features = german
    ? [
        ["♻️", "Stahl im Kreislauf", "Wir fördern Recycling und verantwortungsvolle Beschaffung, um Ressourcen zu schonen."],
        ["⚙️", "Präzision in jedem Schritt", "Von der Schmelze bis zum fertigen Produkt sichern strenge Kontrollen gleichbleibende Qualität."],
        ["🚚", "Zuverlässige Lieferungen", "Flexible Logistik und verlässliche Lieferpläne halten Ihre Projekte in Bewegung."],
        ["🧪", "Werkstoffkompetenz", "Unsere Spezialisten unterstützen Sie bei Werkstoffwahl, Spezifikation und Verarbeitung."],
        ["🏗️", "Für starke Branchen", "Wir beliefern Bau, Maschinenbau, Energie und Mobilität mit Stahl für höchste Anforderungen."],
        ["🤝", "Partnerschaft, die trägt", "Persönliche Ansprechpartner begleiten Sie von der ersten Anfrage bis zur Auslieferung."],
      ]
    : [
        ["♻️", "Steel in a circular economy", "We champion recycling and responsible sourcing to make the most of every resource."],
        ["⚙️", "Precision at every step", "From melt to finished product, rigorous checks deliver consistent quality."],
        ["🚚", "Dependable delivery", "Flexible logistics and reliable schedules keep your projects moving."],
        ["🧪", "Materials expertise", "Our specialists help with grade selection, specifications, and processing."],
        ["🏗️", "Made for vital industries", "We supply construction, engineering, energy, and mobility with steel built for demanding work."],
        ["🤝", "A partnership that lasts", "A dedicated team supports you from your first enquiry through delivery."],
      ];
  const stats = german
    ? [["40+", "Jahre Werkstoffkompetenz"], ["24/7", "Qualitätskontrolle"], ["30+", "Exportmärkte"], ["100%", "Engagement für Qualität"]]
    : [["40+", "years of materials expertise"], ["24/7", "quality monitoring"], ["30+", "export markets"], ["100%", "commitment to quality"]];
  const industries = german
    ? [["01", "Bauwesen", "Tragende Lösungen für Infrastruktur und moderne Gebäude."], ["02", "Maschinenbau", "Präzisionsstahl für leistungsstarke Anlagen und Ausrüstung."], ["03", "Energie & Mobilität", "Zuverlässige Werkstoffe für die Systeme von morgen."]]
    : [["01", "Construction", "Structural solutions for infrastructure and modern buildings."], ["02", "Engineering", "Precision steel for high-performance machinery and equipment."], ["03", "Energy & mobility", "Reliable materials for the systems of tomorrow."]];
  const approach = german
    ? [
        ["01", "Ihre Anwendung verstehen", "Wir beginnen mit Ihrem Projekt: Einsatzbedingungen, Werkstoffanforderungen, Abmessungen und Zeitplan."],
        ["02", "Die passende Lösung abstimmen", "Gemeinsam wählen wir Produktform und Spezifikation aus und klären mögliche Bearbeitungsschritte."],
        ["03", "Lieferung sorgfältig planen", "Verpackung, Versand und Abstimmung richten wir an Ihren Abläufen und vereinbarten Terminen aus."],
      ]
    : [
        ["01", "Understand the application", "We start with your project: service conditions, material requirements, dimensions, and timeline."],
        ["02", "Align on the right solution", "Together, we identify a product form and specification, then confirm any processing needs."],
        ["03", "Plan delivery with care", "Packaging, shipping, and communication are coordinated around your operation and agreed schedule."],
      ];

  return (
    <div className="page-container">
      <section className="hero home-hero">
        <div className="hero-badge">{german ? "Stahlkompetenz. Seit 1984." : "Steel expertise. Since 1984."}</div>
        <h1>{german ? "Stahl, der Zukunft formt." : "Steel that shapes what’s next."}</h1>
        <p className="subtitle">{german ? "Präzision in jedem Produkt. Stärke in jeder Partnerschaft." : "Precision in every product. Strength in every partnership."}</p>
        <p className="description">
          {german
            ? "IRONRIDGE STEEL fertigt und liefert hochwertige Stahlprodukte für Bau, Industrie und Infrastruktur – verantwortungsvoll produziert und zuverlässig geliefert."
            : "IRONRIDGE STEEL makes and supplies high-quality steel for construction, industry, and infrastructure—responsibly produced and reliably delivered."}
        </p>
        <div className="hero-buttons">
          <Link to="/contact" className="btn btn-primary">{german ? "Angebot anfordern" : "Request a quote"}</Link>
          <Link to="/products" className="btn btn-secondary">{german ? "Produkte entdecken" : "Explore our steel"} →</Link>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="section-header">
          <h2>{german ? "Stärke, auf die Sie bauen können" : "Strength you can build on"}</h2>
          <p>{german ? "Verlässliche Werkstoffe und ein engagiertes Team – von der ersten Zeichnung bis zur fertigen Lieferung." : "Dependable materials and a committed team, from the first drawing to the final delivery."}</p>
        </div>
        <div className="features-grid">
          {features.map(([icon, title, description]) => (
            <article key={title} className="feature-card">
              <div className="feature-icon">{icon}</div><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-copy-section">
        <div className="section-header">
          <h2>{german ? "Ein klarer Weg vom Bedarf zum Werkstoff" : "A clear path from requirement to material"}</h2>
          <p>{german ? "Gute Versorgung beginnt mit den richtigen Fragen. Wir stimmen Werkstoff und Ablauf auf Ihr Vorhaben ab." : "Good supply starts with the right questions. We align material and process with the work you need to do."}</p>
        </div>
        <div className="home-copy-grid">
          {approach.map(([number, title, description]) => (
            <article key={number} className="home-copy-card">
              <span className="home-copy-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          {stats.map(([number, label]) => (
            <div key={label} className="stat-card"><div className="stat-number">{number}</div><div className="stat-label">{label}</div></div>
          ))}
        </div>
      </section>

      <section className="testimonials-section">
        <div className="section-header">
          <h2>{german ? "Stahl für jede Herausforderung" : "Steel for every challenge"}</h2>
          <p>{german ? "Unsere Werkstoffe sind Teil der Projekte, die Menschen und Wirtschaft verbinden." : "Our materials are part of the projects that connect people and power industry."}</p>
        </div>
        <div className="testimonials-grid">
          {industries.map(([number, title, description]) => (
            <article key={title} className="testimonial-card industry-card">
              <div className="industry-number">{number}</div><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-partner-section">
        <div>
          <span className="home-partner-eyebrow">{german ? "MEHR ALS MATERIAL" : "MORE THAN MATERIAL"}</span>
          <h2>{german ? "Ein Partner, der Ihr Projekt im Blick behält." : "A partner who keeps your project in view."}</h2>
          <p>{german ? "Werkstoffentscheidungen wirken sich auf Fertigung, Montage und Termine aus. Deshalb betrachten wir nicht nur das Produkt, sondern auch, wie es in Ihren Prozess passt." : "Material choices affect fabrication, assembly, and schedules. That’s why we look beyond the product itself to how it fits into your process."}</p>
          <p>{german ? "Ob Sie eine konkrete Güte spezifizieren oder noch Optionen vergleichen – unser Team hilft dabei, Anforderungen früh zu klären und nächste Schritte verlässlich abzustimmen." : "Whether you have a precise grade in mind or are still comparing options, our team helps clarify requirements early and coordinate practical next steps."}</p>
          <Link to="/about" className="home-partner-link">{german ? "Mehr über uns erfahren" : "Learn more about us"} <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>{german ? "Gemeinsam das Richtige formen." : "Let’s shape the right solution."}</h2>
          <p>{german ? "Teilen Sie Ihre Anforderungen mit uns – unser Team hilft Ihnen, den passenden Stahl zu finden." : "Tell us what you’re building. Our team will help you find the right steel for the job."}</p>
          <Link to="/contact" className="btn btn-large btn-primary">{german ? "Mit unserem Team sprechen" : "Talk to our team"}</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
