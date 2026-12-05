// English for the home screen (LANDING_LABELS_KO, FEATURED_CHEMICALS_KO in landing_labels.jsx). Same shape; missing keys
// fall back to Korean. "{kr_lists}" placeholders are filled by landingFill from the trade-controls catalog.

const FEATURED_CHEMICALS_EN = [
  { chem_id: "001008", name: "Benzene", cas_no: "71-43-2" },
  { chem_id: "001067", name: "Acetone", cas_no: "67-64-1" },
  { chem_id: "001032", name: "Toluene", cas_no: "108-88-3" },
  { chem_id: "000329", name: "DEHP (phthalate)", cas_no: "117-81-7" },
];

const LANDING_LABELS_EN = {
  hero: {
    kicker: "Chemical compliance assistant · Free",
    recent: "Recently viewed",
    title: "Enter one substance,",
    titleSub: "and every rule you must follow comes together on one screen.",
    lede: "Built for companies without a dedicated regulatory team. Enter a substance name or CAS number to see its SDS, whether it appears on {kr_lists} Korean statutory lists, permits and notifications, import/export obligations, partner-country regulations and HS codes, all exportable as a checklist.",
    ledeFallback: "Built for companies without a dedicated regulatory team. Enter a substance name or CAS number to see its SDS, whether it appears on Korean statutory lists, permits and notifications, import/export obligations, partner-country regulations and HS codes, all exportable as a checklist.",
    en: "",
    searchPlaceholder: "Substance, CAS number, calculator or term (e.g. acetone, 67-64-1, LMTD)",
    searchButton: "Search",
    assurance: "Free · No sign-up · Every item links to its source",
    examples: "Open an example",
    ctaBoard: "Request a feature",
    ctaHow: "How it works",
    scopesLabel: "One search covers",
    scopes: {
      msds: { label: "SDS", hint: "Open the 16 SDS sections of the example substance" },
      kr: { label: "Korean rules", hint: "Browse Korean statutory lists" },
      intl: { label: "Foreign rules", hint: "Open the example substance's regulations by country" },
      trade: { label: "Import/export", hint: "Open the example substance's regulations, permits and trade tab" },
      law: { label: "Statute text", hint: "Read Korean statutes" },
      calc: { label: "Calculators", hint: "Open the engineering calculators" },
    },
  },
  search: {
    title: "Enter a substance name or CAS number",
    sub: "SDS, Korean and foreign regulations, legal basis and patents on one screen.",
    scopeAria: "Search scope",
    scopes: { all: "All", substance: "Substances", term: "Terms", law: "Statutes" },
    placeholder: {
      all: "Substance, CAS number, term or calculator (e.g. toluene, 67-64-1, LMTD)",
      substance: "Substance name or CAS number (e.g. toluene, 108-88-3)",
      term: "Term or abbreviation (e.g. flash point, TWA, HAZOP)",
      law: "Statute name or a word in an article (Korean statutes)",
    },
    button: "Search",
    suggestAria: "Suggested results",
    groups: { substances: "Substances", terms: "Terms" },
    keys: "↑↓ choose · Enter open · Esc close",
  },
  example: {
    sectionEyebrow: "Example",
    sectionTitle: "What you get for one substance",
    sectionSub: "Values computed from the example substance's public data. Each box opens that part of its page.",
    eyebrow: "Example result",
    note: "Example substance · values computed now from public data",
    signal: { danger: "Danger", warning: "Warning", none: "No signal word" },
    signalLabel: "Signal word",
    hazards: "Hazard statements",
    more: (n) => `+${n}`,
    krLists: "Korean statutory lists",
    permits: "Permits and notifications",
    intl: "Foreign regulatory lists",
    intlSub: (n) => `${n} ${n === 1 ? "country or region" : "countries and regions"}`,
    hs: "HS code",
    open: (name) => `Open the full result for ${name}`,
    loading: "Loading",
    unavailable: "The example data could not be loaded right now. Please check the substance page.",
    pictAlt: (code) => `GHS pictogram ${code}`,
  },
  stats: {
    label: "Data coverage",
    items: {
      substances: { label: "Searchable substances", sub: "Name and CAS index" },
      krLists: { label: "Korean statutory lists", sub: "Chemicals Control Act, OSH Act and more" },
      jurisdictions: { label: "Countries and regions compared", sub: "Conventions counted separately" },
      msds: { label: "SDS sections", sub: "KOSHA safety data sheets" },
    },
  },
  jur: {
    eyebrow: "Foreign coverage",
    title: (n) => `Checked against the regulatory lists of ${n} countries and regions`,
    titleFallback: "Checked against regulatory lists by country and region",
    lede: "Select a country to open its regulatory lists. To see which lists a substance appears on, open the substance and go to 'Foreign regulations'.",
    lists: (n) => `${n} ${n === 1 ? "list" : "lists"}`,
  },
  outputs: {
    eyebrow: "What you get",
    title: "Eight things you can check for one substance",
    items: [
      { icon: "doc", title: "All 16 SDS sections", desc: "KOSHA safety data sheets: hazards, first aid, handling and storage, PPE and regulatory status." },
      { icon: "shield", title: "{kr_lists} Korean statutory lists", titleFallback: "Korean statutory lists", desc: "Checks the substance against lists designated under the Chemicals Control Act, the Occupational Safety and Health Act, and the air, water and waste laws." },
      { icon: "check", title: "Permits and notifications", desc: "Procedures this substance triggers, such as handling-facility permits, business licences or notifications, and emission-facility permits, and when they apply." },
      { icon: "globe", title: "Import/export obligations", desc: "Confirmations and declarations needed to import or export, whether customs confirmation applies, and the legal basis." },
      { icon: "map", title: "Partner-country regulations", desc: "Listings in the regulations of trading partners such as the US, EU, China, Japan and Vietnam, plus international conventions." },
      { icon: "layers", title: "HS codes", desc: "Candidate HS codes used for customs clearance, with descriptions." },
      { icon: "book", title: "Printable checklist and CSV", desc: "Items to check, laid out as a table you can print (PDF) or download as a CSV for Excel." },
      { icon: "atom", title: "Handling sites and incidents", desc: "Korean facilities that reported the same substance (PRTR) and incident cases in Korea and abroad." },
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: "Three steps",
    items: [
      { title: "Search for a substance", desc: "Search by name (Korean or English) or CAS number and pick the substance." },
      { title: "Open the 'Regulations & permits / Trade' tab", desc: "Choose import or export and a partner country to see only the obligations that apply." },
      { title: "Export a checklist", desc: "Print it or download a CSV for internal review and questions to the competent authority." },
    ],
  },
  disclaimer: {
    title: "Please read",
    items: [
      "This screen compiles public information for guidance only. It is not legal advice.",
      "Laws and notices change often. Before acting, check the original text through each item's source link and, if needed, contact the competent authority (Ministry of Environment, Ministry of Employment and Labor, Korea Customs Service, etc.).",
      "If something is wrong or missing, tell us on the request board. We will check and fix it.",
    ],
  },
  footer: {
    about: "A free chemical regulation guide for people who handle chemicals at work. The source code is published under the GNU AGPL-3.0.",
    colUse: "Use",
    colOpen: "Open source",
    colDev: "R&D",
    colSources: "Key data sources",
    sources: [["kosha_msds", "KOSHA MSDS"], ["ncis", "NCIS chemical data"], ["law_go_kr", "Korea Law Information Center"], ["customs_226", "Korea Customs checks"], ["echa", "ECHA (EU)"], ["epa_lol", "US EPA"]],
    sourcesAll: "All sources →",
    cite: "Cite: Kim, ACS Chemical Health & Safety (2026)",
    links: {
      search: "Substance search",
      board: "Request board",
      sources: "Data sources and licences",
      summaries: "Regulation summaries by substance",
      summariesHref: "/en/cas/",
      repo: "GitHub repository ↗",
      license: "Licence (AGPL-3.0) ↗",
      readme: "Installation guide (README) ↗",
      dev: "R&D screen",
    },
    bottom: "© 2026 ChemIP contributors · AGPL-3.0",
    notAdvice: "Not legal advice · Check the original sources",
  },
};

const FEATURED_CHEMICALS = langPick(FEATURED_CHEMICALS_KO, FEATURED_CHEMICALS_EN);
const LANDING_LABELS = langPick(LANDING_LABELS_KO, LANDING_LABELS_EN);

Object.assign(window, { FEATURED_CHEMICALS_EN, LANDING_LABELS_EN, FEATURED_CHEMICALS, LANDING_LABELS });
