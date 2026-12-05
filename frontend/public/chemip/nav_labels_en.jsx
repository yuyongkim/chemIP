// English for the header, menu sheet and footer (same shape as NAV_LABELS_KO in nav_labels.jsx) and NAV_LABELS for the screen.

const NAV_LABELS_EN = {
  mainAria: "Main menu",
  related: "Related",
  menuButton: "Menu",
  menuTitle: "Menu",
  closeMenu: "Close",
  skip: "Skip to content",
  footer: {
    aria: "Site information",
    about: "A free chemical regulation guide for people who handle chemicals at work. The source code is published under the GNU AGPL-3.0.",
    sourcesTitle: "Data sources",
    sources: [["kosha_msds", "KOSHA MSDS"], ["ncis", "NCIS chemical data"], ["law_go_kr", "Korea Law Information Center"], ["customs_226", "Korea Customs checks"], ["echa", "ECHA (EU)"], ["epa_lol", "US EPA"]],
    utilAria: "Secondary links",
    bottom: "© 2026 ChemIP contributors · AGPL-3.0",
    cite: "Cite: Kim, ACS Chemical Health & Safety (2026), DOI",
    notAdvice: "Not legal advice · Check the original sources",
  },
};

const NAV_LABELS = langPick(NAV_LABELS_KO, NAV_LABELS_EN);

Object.assign(window, { NAV_LABELS_EN, NAV_LABELS });
