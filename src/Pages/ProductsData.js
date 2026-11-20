const families = {
  flat: {
    image: "/products/flat-steel.svg",
    category: { en: "Flat steel", de: "Flachstahl" },
    alt: { en: "Rolled steel products", de: "Gewalzte Stahlprodukte" },
    badge: { en: "HOT & COLD ROLLED", de: "WARM- & KALTGEWALZT" },
    applications: {
      en: ["Automotive and transport", "Fabrication and machinery", "Construction and infrastructure"],
      de: ["Automobil- und Transportwesen", "Fertigung und Maschinenbau", "Bau und Infrastruktur"],
    },
  },
  long: {
    image: "/products/long-steel.svg",
    category: { en: "Long steel", de: "Langstahl" },
    alt: { en: "Structural steel sections", de: "Stahlbauprofile" },
    badge: { en: "BEAMS & SECTIONS", de: "TRÄGER & PROFILE" },
    applications: {
      en: ["Building frames and structures", "Industrial equipment", "Infrastructure projects"],
      de: ["Gebäuderahmen und Tragwerke", "Industrieanlagen", "Infrastrukturprojekte"],
    },
  },
  special: {
    image: "/products/specialty-grades.svg",
    category: { en: "Specialty grades", de: "Spezialgüten" },
    alt: { en: "Specialty steel ingots", de: "Spezialstahlblöcke" },
    badge: { en: "ENGINEERED GRADES", de: "SPEZIALGÜTEN" },
    applications: {
      en: ["Power generation", "Heavy equipment", "Precision engineering"],
      de: ["Energieerzeugung", "Schwermaschinenbau", "Präzisionsmaschinenbau"],
    },
  },
  stainless: {
    image: "/products/stainless-steel.svg",
    category: { en: "Stainless steel", de: "Edelstahl" },
    alt: { en: "Brushed stainless steel sheets", de: "Gebürstete Edelstahlbleche" },
    badge: { en: "CORROSION RESISTANT", de: "KORROSIONSBESTÄNDIG" },
    applications: {
      en: ["Food and process equipment", "Architecture and interiors", "Chemical environments"],
      de: ["Lebensmittel- und Prozessanlagen", "Architektur und Innenausbau", "Chemische Umgebungen"],
    },
  },
  semi: {
    image: "/products/semi-finished-steel.svg",
    category: { en: "Semi-finished", de: "Halbzeuge" },
    alt: { en: "Semi-finished steel for further processing", de: "Halbzeugstahl zur Weiterverarbeitung" },
    badge: { en: "READY FOR PROCESSING", de: "FÜR DIE WEITERVERARBEITUNG" },
    applications: {
      en: ["Rolling and forging operations", "Foundries and steelworks", "Industrial manufacturing"],
      de: ["Walz- und Schmiedebetriebe", "Gießereien und Stahlwerke", "Industrielle Fertigung"],
    },
  },
  processed: {
    image: "/products/cut-to-size.svg",
    category: { en: "Processed steel", de: "Bearbeiteter Stahl" },
    alt: { en: "Precision-cut steel plate", de: "Präzisionsgeschnittenes Stahlblech" },
    badge: { en: "CUT TO YOUR SIZE", de: "MASSGENAUER ZUSCHNITT" },
    applications: {
      en: ["Fabrication and welding", "Machine bases and frames", "Made-to-measure assemblies"],
      de: ["Fertigung und Schweißen", "Maschinenfundamente und Rahmen", "Maßgefertigte Baugruppen"],
    },
  },
};

const productEntries = [
  ["hot-rolled-coil", "Hot-rolled coil", "Warmbreitband", "Versatile hot-rolled steel for forming, fabrication, and further processing.", "Vielseitiger warmgewalzter Stahl zum Umformen, Fertigen und Weiterverarbeiten.", ["Pickled or unpickled supply", "Multiple strength grades", "Coil slit-to-width on request"], ["Gebeizte oder ungebeizte Ausführung", "Verschiedene Festigkeitsgüten", "Coils auf Anfrage längsgeteilt"], "flat"],
  ["cold-rolled-coil", "Cold-rolled coil", "Kaltband", "Close-tolerance flat steel with a smooth finish for precision applications.", "Maßhaltiger Flachstahl mit glatter Oberfläche für präzise Anwendungen.", ["Consistent thickness", "Smooth surface finish", "Slit coil and sheet formats"], ["Gleichmäßige Dicke", "Glatte Oberflächenqualität", "Spaltband und Tafelformate"], "flat"],
  ["pickled-oiled-sheet", "Pickled & oiled sheet", "Gebeiztes und geöltes Blech", "Clean, scale-free sheet prepared for reliable downstream processing.", "Zunderfreies Blech, vorbereitet für eine zuverlässige Weiterverarbeitung.", ["Descaled surface", "Temporary protective oil", "Sheet or coil supply"], ["Entzunderte Oberfläche", "Temporärer Schutzölfilm", "Lieferung als Tafel oder Coil"], "flat"],
  ["galvanized-sheet", "Galvanized sheet", "Verzinktes Blech", "Zinc-coated flat steel for applications that need added corrosion protection.", "Verzinkter Flachstahl für Anwendungen mit erhöhtem Korrosionsschutzbedarf.", ["Coating options by specification", "Formable sheet grades", "Coil and sheet formats"], ["Beschichtungen nach Spezifikation", "Umformbare Blechgüten", "Coil- und Tafelformate"], "flat"],
  ["heavy-plate", "Heavy plate", "Grobblech", "Robust plate products for structural fabrication and demanding service conditions.", "Robuste Blechprodukte für den Stahlbau und anspruchsvolle Einsatzbedingungen.", ["Structural and pressure grades", "Cut-to-size available", "Mill certificates on request"], ["Bau- und Druckbehältergüten", "Zuschnitt verfügbar", "Werkszeugnisse auf Anfrage"], "flat"],
  ["universal-beam", "Universal beams", "Doppel-T-Träger", "Load-bearing steel beams for structural frames and engineered projects.", "Tragende Stahlträger für Gebäuderahmen und anspruchsvolle Bauprojekte.", ["Multiple section sizes", "Structural steel grades", "Cut lengths on request"], ["Verschiedene Profilabmessungen", "Baustahlgüten", "Fixlängen auf Anfrage"], "long"],
  ["universal-column", "Universal columns", "H-Profile", "Wide-flange sections designed for efficient structural support.", "Breitflanschprofile für eine effiziente Tragwerksplanung.", ["Wide-flange profiles", "Standard and project grades", "Length options to suit fabrication"], ["Breitflanschprofile", "Standard- und Projektgüten", "Längen passend zur Fertigung"], "long"],
  ["equal-angle", "Equal angles", "Gleichschenklige Winkel", "Symmetrical angle sections for bracing, frames, and general fabrication.", "Symmetrische Winkelprofile für Aussteifungen, Rahmen und allgemeine Fertigung.", ["Range of leg dimensions", "Hot-rolled sections", "Suitable for welded assemblies"], ["Verschiedene Schenkellängen", "Warmgewalzte Profile", "Für geschweißte Baugruppen geeignet"], "long"],
  ["steel-channel", "Steel channels", "Stahl-U-Profile", "Channel sections for structural supports, rails, and equipment frames.", "U-Profile für Tragkonstruktionen, Schienen und Anlagenrahmen.", ["Multiple profile dimensions", "Structural grades", "Cut-to-length supply"], ["Verschiedene Profilabmessungen", "Baustahlgüten", "Lieferung auf Länge"], "long"],
  ["round-bar", "Engineering round bar", "Rundstahl für den Maschinenbau", "Solid round bar stock for machining, shafts, and mechanical components.", "Voller Rundstahl für Zerspanung, Wellen und Maschinenbauteile.", ["Machining grades available", "Multiple diameters", "Saw-cut lengths on request"], ["Zerspanungsgüten verfügbar", "Verschiedene Durchmesser", "Sägezuschnitt auf Anfrage"], "long"],
  ["alloy-engineering-steel", "Alloy engineering steel", "Legierter Vergütungsstahl", "Alloy steel options for components requiring defined mechanical performance.", "Legierte Stähle für Bauteile mit definierten mechanischen Anforderungen.", ["Heat-treatment routes by grade", "Bar and billet forms", "Test documentation on request"], ["Wärmebehandlung je Güte", "Stab- und Knüppelformate", "Prüfdokumentation auf Anfrage"], "special"],
  ["tool-steel", "Tool steel", "Werkzeugstahl", "Specialty grades selected for tooling, dies, and wear-critical components.", "Spezialgüten für Werkzeuge, Formen und verschleißbeanspruchte Bauteile.", ["Hot-work and cold-work options", "Bars and blocks", "Machining allowance by agreement"], ["Warm- und Kaltarbeitsgüten", "Stäbe und Blöcke", "Bearbeitungszugabe nach Vereinbarung"], "special"],
  ["high-strength-steel", "High-strength steel", "Hochfester Stahl", "Strength-focused steel grades for weight-conscious structural design.", "Festigkeitsoptimierte Stähle für gewichtsreduzierte Konstruktionen.", ["Weldable grades available", "Plate and strip forms", "Documentation to specification"], ["Schweißgeeignete Güten verfügbar", "Blech- und Bandformate", "Dokumentation nach Spezifikation"], "special"],
  ["weathering-steel", "Weathering steel", "Wetterfester Baustahl", "Atmospheric-corrosion-resistant steel for exposed architectural structures.", "Witterungsbeständiger Stahl für frei bewitterte Architektur und Konstruktionen.", ["Plate and structural forms", "Architectural applications", "Grade confirmation on request"], ["Blech- und Profilformate", "Für architektonische Anwendungen", "Gütenbestätigung auf Anfrage"], "special"],
  ["pressure-vessel-steel", "Pressure vessel steel", "Druckbehälterstahl", "Plate grades intended for equipment operating under pressure and elevated temperatures.", "Blechgüten für Anlagen unter Druck und erhöhten Temperaturen.", ["Specified delivery condition", "Inspection documents available", "Cut plate formats on request"], ["Definierter Lieferzustand", "Prüfunterlagen verfügbar", "Zuschnitt auf Anfrage"], "special"],
  ["stainless-304", "304 stainless steel", "Edelstahl 304", "Versatile austenitic stainless steel for general fabrication and hygienic equipment.", "Vielseitiger austenitischer Edelstahl für allgemeine Fertigung und hygienische Anlagen.", ["Sheet, coil, and bar", "Multiple surface finishes", "Common fabrication grade"], ["Blech, Coil und Stab", "Verschiedene Oberflächen", "Gängige Fertigungsgüte"], "stainless"],
  ["stainless-316", "316 stainless steel", "Edelstahl 316", "Molybdenum-bearing stainless steel for more demanding corrosive environments.", "Molybdänhaltiger Edelstahl für anspruchsvollere korrosive Umgebungen.", ["Sheet, coil, and bar", "Marine and process use", "Finish options by format"], ["Blech, Coil und Stab", "Für maritime und Prozessanwendungen", "Oberflächen je Format"], "stainless"],
  ["duplex-stainless", "Duplex stainless steel", "Duplex-Edelstahl", "Duplex grades combining high strength with corrosion resistance for specialized service.", "Duplexgüten verbinden hohe Festigkeit und Korrosionsbeständigkeit für spezielle Einsätze.", ["Plate and bar forms", "Grade-specific documentation", "Confirm service conditions with our team"], ["Blech- und Stabformate", "Gütenspezifische Dokumentation", "Einsatzbedingungen mit unserem Team abstimmen"], "stainless"],
  ["ferritic-stainless", "Ferritic stainless steel", "Ferritischer Edelstahl", "Ferritic stainless options for applications balancing corrosion resistance and formability.", "Ferritische Edelstähle für Anwendungen mit Anforderungen an Korrosionsschutz und Umformbarkeit.", ["Sheet and coil formats", "Formable grade options", "Surface finishes by request"], ["Blech- und Coilformate", "Umformbare Güten", "Oberflächen auf Anfrage"], "stainless"],
  ["stainless-coil", "Stainless steel coil", "Edelstahl-Coil", "Stainless coil supply for continuous production and precision slitting operations.", "Edelstahl-Coils für kontinuierliche Fertigung und präzise Spaltprozesse.", ["Slit widths on request", "Multiple grades available", "Protective finishing options"], ["Spaltbreiten auf Anfrage", "Verschiedene Güten verfügbar", "Schutzoberflächen möglich"], "stainless"],
  ["steel-slabs", "Steel slabs", "Stahlbrammen", "Semi-finished slabs for rolling into plate and flat steel products.", "Halbzeugbrammen zum Walzen von Grob- und Flachprodukten.", ["Dimensions by mill availability", "Grade and chemistry by agreement", "Inspection records on request"], ["Abmessungen nach Werksverfügbarkeit", "Güte und Analyse nach Vereinbarung", "Prüfunterlagen auf Anfrage"], "semi"],
  ["steel-billets", "Steel billets", "Stahlknüppel", "Billets prepared as feedstock for long-product rolling and forging.", "Knüppel als Vormaterial für Langproduktwalzung und Schmiedung.", ["Square cross-sections", "Multiple steel families", "Supply plans by agreement"], ["Quadratische Querschnitte", "Verschiedene Stahlgruppen", "Lieferpläne nach Vereinbarung"], "semi"],
  ["steel-blooms", "Steel blooms", "Stahlvorblöcke", "Semi-finished blooms for producing structural sections and heavy bars.", "Halbzeugvorblöcke für die Herstellung von Profilen und schweren Stäben.", ["Section-rolling feedstock", "Dimensions by specification", "Traceability options available"], ["Vormaterial für Profilwalzung", "Abmessungen nach Spezifikation", "Rückverfolgbarkeit verfügbar"], "semi"],
  ["cast-rounds", "Cast steel rounds", "Gegossene Rundstränge", "Round semi-finished stock for downstream rolling, forging, and machining routes.", "Rundes Halbzeug für nachgelagerte Walz-, Schmiede- und Bearbeitungsprozesse.", ["Diameter range by availability", "Steel chemistry by agreement", "Mill documentation on request"], ["Durchmesser nach Verfügbarkeit", "Stahlanalyse nach Vereinbarung", "Werksdokumentation auf Anfrage"], "semi"],
  ["forging-blanks", "Forging blanks", "Schmiederohlinge", "Prepared steel blanks supplied for forming into heavy-duty engineered components.", "Vorbereitete Stahlrohlinge zur Umformung in hochbelastbare Maschinenbauteile.", ["Cut weight and dimensions by request", "Grade matched to application", "Delivery condition agreed per order"], ["Zuschnittgewicht und Maße auf Anfrage", "Güte passend zur Anwendung", "Lieferzustand je Auftrag vereinbart"], "semi"],
  ["plasma-cut-plate", "Plasma-cut plate", "Plasma-geschnittenes Blech", "Profiled plate parts cut to drawing for efficient structural fabrication.", "Nach Zeichnung geschnittene Blechprofile für eine effiziente Stahlbaufertigung.", ["Drawing-based nesting", "Multiple plate grades", "Edge quality agreed to application"], ["Verschachtelung nach Zeichnung", "Verschiedene Blechgüten", "Kantenqualität passend zur Anwendung"], "processed"],
  ["laser-cut-parts", "Laser-cut parts", "Laserzuschnitte", "Precision-cut components for repeatable assemblies and detailed contours.", "Präzisionszuschnitte für wiederholgenaue Baugruppen und feine Konturen.", ["Complex profiles and openings", "Material options by request", "Part marking available"], ["Komplexe Profile und Ausschnitte", "Werkstoffe auf Anfrage", "Bauteilkennzeichnung verfügbar"], "processed"],
  ["sheared-blanks", "Sheared blanks", "Tafelzuschnitte", "Straight-cut blanks prepared to simplify forming and production-line handling.", "Geradgeschnittene Platinen zur Vereinfachung von Umformung und Fertigung.", ["Set dimensions to order", "Burr control by agreement", "Batch supply available"], ["Maße passend zum Auftrag", "Gratkontrolle nach Vereinbarung", "Serienlieferung möglich"], "processed"],
  ["edge-milled-plate", "Edge-milled plate", "Gefrästes Blech", "Machined plate edges prepared for fit-up, joining, or precision assembly.", "Bearbeitete Blechkanten für Fügearbeiten und präzise Montage.", ["Bevels to drawing", "Preparation for welding", "Dimensional checks by request"], ["Fasen nach Zeichnung", "Schweißkantenvorbereitung", "Maßkontrolle auf Anfrage"], "processed"],
  ["drilled-plate", "Drilled plate", "Gebohrtes Blech", "Plate components with hole patterns produced to support fast, accurate installation.", "Blechbauteile mit Bohrbildern für eine schnelle und präzise Montage.", ["Hole patterns from drawing", "Countersinking on request", "Part identification available"], ["Bohrbilder nach Zeichnung", "Senkungen auf Anfrage", "Bauteilkennzeichnung verfügbar"], "processed"],
];

export const products = productEntries.map(([id, enTitle, deTitle, enDescription, deDescription, enDetails, deDetails, familyId]) => {
  const family = families[familyId];
  return {
    id,
    familyId,
    image: family.image,
    alt: family.alt,
    badge: family.badge,
    title: { en: enTitle, de: deTitle },
    description: { en: enDescription, de: deDescription },
    category: family.category,
    details: { en: enDetails, de: deDetails },
    applications: family.applications,
  };
});

export const productCategories = [
  { id: "flat", label: { en: "Flat steel", de: "Flachstahl" } },
  { id: "long", label: { en: "Long steel", de: "Langstahl" } },
  { id: "special", label: { en: "Specialty grades", de: "Spezialgüten" } },
  { id: "stainless", label: { en: "Stainless", de: "Edelstahl" } },
  { id: "semi", label: { en: "Semi-finished", de: "Halbzeuge" } },
  { id: "processed", label: { en: "Processed", de: "Bearbeitet" } },
];
