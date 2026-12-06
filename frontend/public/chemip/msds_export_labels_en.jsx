// MSDS download (PDF · Word) — English labels (same shape as MSDS_EXPORT_LABELS_KO in msds_export_labels.jsx).

const MSDS_EXPORT_LABELS_EN = {
  panel: {
    open: "Download",
    title: "Download MSDS",
    sections: "Sections to include",
    presets: { all: "All", summary: "Summary", posting: "Workplace posting", none: "Clear" },
    presetHint: { all: "Sections 1–16", summary: "Sections 1, 2, 4, 7, 8", posting: "Sections 2, 4, 5, 6, 8", none: "" },
    lang: "Document language",
    langs: { ko: "Korean (original)", en: "English (translated)" },
    format: "Format",
    formats: { pdf: "PDF (save from the print dialog)", docx: "Word (.docx)" },
    make: "Create",
    making: "Creating…",
    close: "Close",
    pickOne: "Pick at least one section.",
    noData: "No MSDS data for this substance.",
    failed: (msg) => `Could not create the file: ${msg}`,
    pdfHint: "When the print dialog opens, choose \"Save as PDF\" as the destination.",
  },
  doc: {
    title: "Material Safety Data Sheet (MSDS)",
    name: "Substance",
    nameEn: "English name",
    nameKo: "Korean name",
    cas: "CAS No.",
    koshaId: "KOSHA ID",
    revised: "Revised",
    sectionsIncluded: (list) => `Sections included: ${list}`,
    empty: "No data",
    pictograms: "Pictograms",
    source: "Source: Korea Occupational Safety and Health Agency (KOSHA) MSDS",
    generated: (date) => `Created with ChemIP · ${date}`,
    note: "Reference copy of the public KOSHA MSDS, translated from the Korean original; the Korean original prevails. The legal SDS is the one prepared and supplied by the supplier.",
    page: ["Page ", ""],
  },
};

const MSDS_EXPORT_LABELS = langPick(MSDS_EXPORT_LABELS_KO, MSDS_EXPORT_LABELS_EN);

// 문서 안의 글은 화면 언어가 아니라 고른 문서 언어로.
function msdsExportDocText(lang) {
  return langPick(MSDS_EXPORT_LABELS_KO, MSDS_EXPORT_LABELS_EN, lang === "en" ? "en" : "ko").doc;
}

Object.assign(window, { MSDS_EXPORT_LABELS_EN, MSDS_EXPORT_LABELS, msdsExportDocText });
