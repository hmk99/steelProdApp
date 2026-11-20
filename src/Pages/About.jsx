import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Pages.css";

function About({ language }) {
  const german = language === "de";
  const values = german
    ? [
        ["Verantwortung", "Wir gehen sorgfältig mit Rohstoffen, Energie und den Menschen um, die unsere Arbeit möglich machen."],
        ["Verlässlichkeit", "Wir halten unsere Zusagen ein und stehen hinter der Qualität jedes einzelnen Produkts."],
        ["Fortschritt", "Wir verbessern unsere Prozesse kontinuierlich – für bessere Werkstoffe und eine effizientere Produktion."],
        ["Zusammenarbeit", "Langfristige Partnerschaften mit Kunden, Lieferanten und unseren Teams sind die Grundlage unseres Erfolgs."],
      ]
    : [
        ["Responsibility", "We take care with the materials, energy, and people that make our work possible."],
        ["Reliability", "We stand by our commitments and the quality of every product we make."],
        ["Progress", "We keep improving our processes for better materials and more efficient production."],
        ["Partnership", "Long-term relationships with customers, suppliers, and our people are the foundation of our work."],
      ];
  const workSteps = german
    ? [
        ["01", "Zuhören und klären", "Wir nehmen uns Zeit für Einsatz, Prioritäten und technische Anforderungen."],
        ["02", "Abstimmen und vorbereiten", "Wir koordinieren Werkstoff, Ausführung und notwendige Bearbeitung mit Ihnen."],
        ["03", "Verlässlich begleiten", "Klare Absprachen halten Anfrage, Prüfung und Lieferung miteinander verbunden."],
      ]
    : [
        ["01", "Listen and clarify", "We take time to understand the application, priorities, and technical requirements."],
        ["02", "Align and prepare", "We coordinate the material, product form, and any required processing with you."],
        ["03", "Follow through", "Clear communication connects the enquiry, quality checks, and delivery."],
      ];

  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-badge">{german ? "Ein Stahlpartner mit Weitblick" : "A steel partner with a long view"}</div>
        <h1>{german ? "Über IRONRIDGE STEEL" : "About IRONRIDGE STEEL"}</h1>
        <p className="subtitle">{german ? "Auf Erfahrung gebaut. Für die Zukunft gemacht." : "Built on experience. Made for the future."}</p>
        <p className="description">
          {german
            ? "Seit mehr als vier Jahrzehnten verwandeln wir Werkstoffkompetenz in Stahlprodukte, auf die sich unsere Kunden verlassen können. Als unabhängiger Hersteller verbinden wir Produktionserfahrung mit persönlicher Betreuung."
            : "For more than four decades, we’ve turned materials expertise into steel products our customers can count on. As an independent producer, we bring manufacturing experience and personal service together."}
        </p>
      </section>

      <section className="content">
        <h2>{german ? "Stahl mit Verantwortung" : "Steel with purpose"}</h2>
        <div className="about-content">
          <p>{german ? "Unsere Arbeit beginnt mit einem einfachen Anspruch: den passenden Stahl in der geforderten Qualität und zum vereinbarten Zeitpunkt zu liefern. Dafür verbinden wir moderne Fertigung mit sorgfältiger Werkstoffauswahl." : "Our work starts with a simple promise: deliver the right steel, to the required specification, when agreed. We bring modern production together with careful material selection to make that happen."}</p>
          <p>{german ? "Qualität wird bei uns in jeder Phase mitgedacht – von der Beschaffung der Einsatzstoffe über die Fertigung und Prüfung bis hin zu Verpackung und Versand." : "Quality is part of every stage of our process—from sourcing and production to testing, packaging, and dispatch."}</p>
          <p>{german ? "Wir investieren in effizientere Abläufe, verantwortungsvolle Beschaffung und starke Beziehungen, damit unsere Kunden heute und morgen auf uns bauen können." : "We invest in more efficient operations, responsible sourcing, and stronger relationships so our customers can build with confidence today and tomorrow."}</p>
        </div>
      </section>

      <section className="about-story-section">
        <div className="about-story-heading">
          <span className="home-partner-eyebrow">{german ? "UNSER ANSATZ" : "OUR APPROACH"}</span>
          <h2>{german ? "Erfahrung, die sich an Ihrer Aufgabe orientiert." : "Experience focused on the work you need to do."}</h2>
        </div>
        <div className="about-story-copy">
          <p>{german ? "Stahl ist selten eine Standardentscheidung. Güte, Format, Oberfläche und Lieferzustand müssen zum Bauteil und zum Fertigungsweg passen. Wir verbinden unser Werkstoffwissen mit einem praktischen Blick auf diese Zusammenhänge." : "Steel is rarely a one-size-fits-all decision. Grade, form, finish, and delivery condition need to suit both the component and the way it will be made. We bring materials knowledge together with a practical view of those details."}</p>
          <p>{german ? "Dazu gehört, Fragen früh zu stellen, Spezifikationen sorgfältig zu prüfen und Erwartungen klar abzustimmen. Wenn sich Anforderungen ändern, bleiben wir im Gespräch und helfen, mögliche Optionen einzuordnen." : "That means asking questions early, checking specifications carefully, and agreeing on expectations. When requirements change, we stay in the conversation and help evaluate the available options."}</p>
          <p>{german ? "Unser Anspruch ist eine Zusammenarbeit, die über eine einzelne Bestellung hinausgeht: verlässlich, transparent und darauf ausgerichtet, dass Material und Ablauf für Ihr Team funktionieren." : "Our aim is a relationship that goes beyond a single order: dependable, transparent, and focused on making the material and process work for your team."}</p>
        </div>
      </section>

      <section className="values-section">
        <div className="section-header">
          <h2>{german ? "Was uns antreibt" : "What drives us"}</h2>
          <p>{german ? "Unsere Werte prägen, wie wir Stahl herstellen und miteinander arbeiten." : "Our values shape how we make steel and how we work together."}</p>
        </div>
        <div className="values-grid">
          {values.map(([title, description], index) => (
            <article key={title} className="value-card"><div className="value-index">0{index + 1}</div><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>

      <section className="mission-vision">
        <article className="mission-card"><h3>{german ? "Unser Auftrag" : "Our mission"}</h3><p>{german ? "Hochwertigen Stahl mit dem Know-how, der Sorgfalt und der Verlässlichkeit zu liefern, die unsere Kunden für ihre wichtigsten Projekte brauchen." : "To deliver high-quality steel with the expertise, care, and reliability our customers need for their most important projects."}</p></article>
        <article className="vision-card"><h3>{german ? "Unser Blick nach vorn" : "Our vision"}</h3><p>{german ? "Eine widerstandsfähige, verantwortungsvolle Stahlindustrie mitzugestalten – durch kontinuierliche Verbesserung und dauerhafte Partnerschaften." : "To help shape a resilient, responsible steel industry through continuous improvement and enduring partnerships."}</p></article>
      </section>

      <section className="about-work-section">
        <div className="section-header">
          <h2>{german ? "Zusammenarbeit mit Struktur" : "A structured way to work together"}</h2>
          <p>{german ? "Ein verlässlicher Ablauf schafft Klarheit – von der ersten technischen Frage bis zur Anlieferung." : "A dependable process creates clarity, from the first technical question through to delivery."}</p>
        </div>
        <div className="about-work-grid">
          {workSteps.map(([number, title, description]) => (
            <article key={number} className="about-work-card">
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>{german ? "Lernen Sie IRONRIDGE kennen" : "Get to know IRONRIDGE"}</h2>
        <p>{german ? "Sprechen Sie mit unserem Team über Ihren Werkstoffbedarf." : "Talk to our team about your steel requirements."}</p>
        <Link to="/contact" className="btn btn-primary">{german ? "Kontakt aufnehmen" : "Get in touch"}</Link>
      </section>
    </div>
  );
}

export default About;
