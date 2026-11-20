import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products, productCategories } from "./ProductsData";
import "../Styles/Pages.css";

function Products({ language }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const german = language === "de";
  const locale = german ? "de" : "en";
  const filterLabels = german
    ? { all: "Alle Produkte", flat: "Flachstahl", long: "Langstahl", special: "Spezialgüten", stainless: "Edelstahl", semi: "Halbzeuge", processed: "Bearbeitet" }
    : { all: "All products", flat: "Flat steel", long: "Long steel", special: "Specialty grades", stainless: "Stainless", semi: "Semi-finished", processed: "Processed" };
  const query = search.trim().toLocaleLowerCase(locale);
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeFilter === "all" || product.familyId === activeFilter;
    const searchableText = [
      product.title[locale],
      product.description[locale],
      product.category[locale],
      ...product.details[locale],
    ].join(" ").toLocaleLowerCase(locale);
    return matchesCategory && (!query || searchableText.includes(query));
  });
  const qualities = german
    ? [["✓", "Geprüfte Qualität", "Dokumentierte Prüfungen und Rückverfolgbarkeit auf Anfrage."], ["♻️", "Verantwortungsvolle Beschaffung", "Wir setzen auf effiziente Nutzung und verantwortungsvolle Beschaffung von Rohstoffen."], ["⚙️", "Spezifikationen nach Maß", "Güten, Abmessungen und Oberflächen passend zu Ihrem Einsatz."], ["🚚", "Zuverlässige Logistik", "Flexible Versandoptionen für Ihre Planung und Ihren Standort."]]
    : [["✓", "Quality you can verify", "Documented testing and traceability available on request."], ["♻️", "Responsible sourcing", "We focus on efficient use and responsible sourcing of materials."], ["⚙️", "Specifications that fit", "Grades, dimensions, and finishes matched to your application."], ["🚚", "Reliable logistics", "Flexible delivery options built around your schedule and location."]];
  const process = german
    ? [["01", "Anforderungen", "Wir erfassen Werkstoffgüte, Maße, Toleranzen und Einsatz."], ["02", "Fertigung", "Wir fertigen oder verarbeiten nach vereinbarten Spezifikationen."], ["03", "Prüfung", "Unsere Qualitätskontrollen begleiten den gesamten Prozess."], ["04", "Lieferung", "Wir verpacken und versenden nach Ihrem Lieferplan."]]
    : [["01", "Requirements", "We confirm grade, dimensions, tolerances, and application."], ["02", "Production", "We produce or process to the agreed specification."], ["03", "Verification", "Quality checks are built into every stage of the process."], ["04", "Delivery", "We package and ship to meet your delivery plan."]];

  return (
    <div className="page-container product-page">
      <section className="hero product-hero">
        <div className="product-hero-content">
          <div className="hero-badge">{german ? "Stahllösungen für Industrie und Infrastruktur" : "Steel solutions for industry and infrastructure"}</div>
          <h1>{german ? "Stahl für Ihre Anwendung." : "Steel for your application."}</h1>
          <p className="subtitle">{german ? "Das richtige Produkt. Die passende Spezifikation." : "The right product. The right specification."}</p>
          <p className="description">{german ? "Entdecken Sie unser Sortiment an Flachstahl, Langstahl, Spezialgüten und kundenspezifischen Zuschnitten. Unser Team unterstützt Sie bei Werkstoffauswahl und Spezifikation." : "Explore our range of flat and long steel, special grades, and made-to-measure products. Our team can help you select the right material and specification."}</p>
          <a className="product-hero-link" href="#steel-range">{german ? "Sortiment entdecken" : "Explore the range"} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="product-hero-caption">{german ? "Stahl. In seiner stärksten Form." : "Steel. In its strongest form."}</div>
      </section>

      <section id="steel-range" className="products-featured product-showcase">
        <div className="showcase-heading">
          <div>
            <span className="eyebrow">{german ? "MATERIALKATALOG" : "MATERIAL CATALOGUE"}</span>
            <h2>{german ? "Unser Produktsortiment" : "The steel collection"}</h2>
            <p>{german ? "Industrielle Werkstoffe, gefertigt und ausgewählt für zuverlässige Leistung." : "Industrial materials made and selected for dependable performance."}</p>
          </div>
          <div className="showcase-count" aria-live="polite">
            <strong>{visibleProducts.length.toString().padStart(2, "0")}</strong>
            <span>{german ? `von ${products.length} Produkten` : `of ${products.length} products`}</span>
          </div>
        </div>

        <label className="product-search">
          <span>{german ? "Produkte suchen" : "Search products"}</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={german ? "Zum Beispiel: Edelstahl, Träger ..." : "Try: stainless, beam ..."}
          />
        </label>

        <div className="product-filters" role="group" aria-label={german ? "Produkte nach Kategorie filtern" : "Filter products by category"}>
          <button
            type="button"
            className={`product-filter ${activeFilter === "all" ? "active" : ""}`}
            aria-pressed={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
          >
            {filterLabels.all}
          </button>
          {productCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`product-filter ${activeFilter === category.id ? "active" : ""}`}
              aria-pressed={activeFilter === category.id}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.label[locale]}
            </button>
          ))}
        </div>

        {visibleProducts.length ? (
          <div className="products-grid" aria-live="polite">
            {visibleProducts.map((product) => {
              const productIndex = products.indexOf(product);
              return (
                <article key={product.id} className="product-card">
                  <Link
                    className="product-card-image-link"
                    to={`/products/${product.id}`}
                    aria-label={`${german ? "Details zu" : "Details for"} ${product.title[locale]}`}
                  >
                    <div className="product-image-wrap">
                      <img
                        className="product-image"
                        src={product.image}
                        alt={product.alt[locale]}
                        loading={productIndex > 2 ? "lazy" : "eager"}
                        width="1200"
                        height="760"
                      />
                      <span className="product-image-badge">{product.badge[locale]}</span>
                      <span className="product-image-index">{String(productIndex + 1).padStart(2, "0")}</span>
                    </div>
                  </Link>
                  <div className="product-card-content">
                    <div className="product-card-category">{product.category[locale]}</div>
                    <h3 className="product-title">
                      <Link to={`/products/${product.id}`}>{product.title[locale]}</Link>
                    </h3>
                    <p className="product-description">{product.description[locale]}</p>
                    <ul className="product-capabilities">
                      {product.details[locale].slice(0, 3).map((item) => (
                        <li key={item}><span className="capability-dot">•</span>{item}</li>
                      ))}
                    </ul>
                    <Link to={`/products/${product.id}`} className="product-cta">
                      {german ? "Produktdetails ansehen" : "View product details"}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="product-empty-state" role="status">
            {german ? "Keine Produkte gefunden. Ändern Sie den Suchbegriff oder wählen Sie eine andere Kategorie." : "No products found. Try another search or choose a different category."}
          </p>
        )}
      </section>

      <section className="products-core-features">
        <div className="section-header"><h2>{german ? "Qualität, die sich bewährt" : "Quality that stands up"}</h2><p>{german ? "Vom Material bis zur Lieferung stimmen wir jeden Schritt auf Ihre Anforderungen ab." : "From material selection to delivery, every step is aligned to your requirements."}</p></div>
        <div className="core-features-grid">{qualities.map(([icon, title, description]) => <article key={title} className="feature-highlight"><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="service-process">
        <div className="section-header"><h2>{german ? "Von der Anfrage zur Lieferung" : "From enquiry to delivery"}</h2><p>{german ? "Ein klarer Ablauf – abgestimmt auf Ihren Betrieb." : "A clear process, tailored to your operation."}</p></div>
        <div className="process-steps">{process.map(([number, title, description]) => <article key={number} className="process-step"><div className="step-number">{number}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="products-cta"><div className="cta-content"><h2>{german ? "Sie suchen eine bestimmte Güte?" : "Looking for a specific grade?"}</h2><p>{german ? "Teilen Sie Ihre technischen Anforderungen mit uns. Wir helfen Ihnen bei der passenden Stahllösung." : "Share your technical requirements with us. We’ll help you find the right steel solution."}</p><div className="cta-buttons"><Link to="/contact" className="cta-btn primary">{german ? "Stahl anfragen" : "Enquire about steel"}</Link><Link to="/services" className="cta-btn secondary">{german ? "Leistungen ansehen" : "Explore services"}</Link></div></div></section>
    </div>
  );
}

export function ProductDetail({ language }) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);
  const german = language === "de";
  const locale = german ? "de" : "en";

  if (!product) {
    return (
      <main className="page-container product-detail-page">
        <section className="product-not-found">
          <h1>{german ? "Produkt nicht gefunden" : "Product not found"}</h1>
          <Link to="/products">{german ? "Zurück zum Produktsortiment" : "Back to all products"}</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-container product-detail-page">
      <Link to="/products" className="product-back-link">← {german ? "Alle Produkte" : "All products"}</Link>
      <section className="product-detail-hero">
        <div className="product-detail-image-wrap">
          <img src={product.image} alt={product.alt[locale]} />
          <span className="product-image-badge">{product.badge[locale]}</span>
        </div>
        <div className="product-detail-intro">
          <span className="product-card-category">{product.category[locale]}</span>
          <h1>{product.title[locale]}</h1>
          <p>{product.description[locale]}</p>
          <Link to="/contact" className="cta-btn primary" state={{ product: product.title[locale] }}>
            {german ? "Dieses Produkt anfragen" : "Enquire about this product"}
          </Link>
        </div>
      </section>
      <section className="product-detail-sections">
        <article className="product-detail-panel">
          <span className="eyebrow">{german ? "LIEFERFORMEN" : "SUPPLY OPTIONS"}</span>
          <h2>{german ? "Ausführungen und Möglichkeiten" : "Available forms and options"}</h2>
          <ul className="product-detail-list">
            {product.details[locale].map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </article>
        <article className="product-detail-panel">
          <span className="eyebrow">{german ? "ANWENDUNGEN" : "APPLICATIONS"}</span>
          <h2>{german ? "Für Ihre Branche" : "Where it works"}</h2>
          <ul className="product-detail-list">
            {product.applications[locale].map((application) => <li key={application}>{application}</li>)}
          </ul>
        </article>
      </section>
      <section className="product-detail-note">
        <h2>{german ? "Benötigen Sie eine bestimmte Spezifikation?" : "Need a particular specification?"}</h2>
        <p>{german ? "Güten, Abmessungen, Toleranzen und Verfügbarkeit hängen von Ihrer Anwendung ab. Senden Sie uns Ihre Anforderungen, damit wir die passenden Optionen besprechen können." : "Grades, dimensions, tolerances, and availability depend on your application. Send us your requirements and we’ll discuss suitable options."}</p>
        <Link to="/contact" className="product-cta" state={{ product: product.title[locale] }}>
          {german ? "Anfrage senden" : "Send an enquiry"} <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Products;
