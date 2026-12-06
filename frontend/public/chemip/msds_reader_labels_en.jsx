// MSDS reader screen (?view=msds, msds_reader_*.jsx) wording — English. Same shape as msds_reader_labels.jsx.
// MSDS_READER_LABELS = the set for the screen language (langPick).

const MSDS_READER_LABELS_EN = {
  title: "Safety data sheet",
  titleSub: "",
  back: "Back to substance",
  cas: "CAS",
  print: "Print",
  printHint: "Print this page (all 16 sections) or save it as PDF. To pick sections and get a PDF or Word file, use 'Download'.",
  filled: (n) => `Sections with data: ${n}/16`,
  toc: "Sections",
  tocMobile: "Sections",
  toTop: "Back to top",
  loading: "Loading MSDS…",
  noChem: "No substance was given. Open this page from a substance with 'View MSDS'.",
  notFound: (c) => `Substance not found: ${c}`,
  failed: (e) => `Could not load the MSDS: ${e}`,
};
const MSDS_READER_LABELS = langPick(MSDS_READER_LABELS_KO, MSDS_READER_LABELS_EN);

Object.assign(window, { MSDS_READER_LABELS_EN, MSDS_READER_LABELS });
