// Structure search screen (?view=struct) and substance-header structure wording — English. Same shape as struct_labels.jsx.
// STRUCT_LABELS = the set for the screen language (langPick).

const STRUCT_LABELS_EN = {
  title: "Structure search",
  titleSub: "",
  lede: "Draw a structure or paste a SMILES string to find the same substance, similar structures, or substances containing it among ChemIP substances.",
  draw: {
    title: "Draw a structure",
    loading: "Loading the drawing tool (Ketcher)… the first time takes a few seconds.",
    failed: "The drawing tool is taking long. It is still loading; meanwhile you can paste a SMILES string below.",
    credit: "Drawing: Ketcher (EPAM, Apache-2.0)",
    fromDrawing: "Search the drawing",
    clear: "Clear",
    empty: "Nothing is drawn yet. Draw a structure first.",
  },
  input: {
    label: "SMILES",
    placeholder: "e.g. Cc1ccccc1 (toluene), CC(=O)O (acetic acid)",
    search: "Search",
    toDrawing: "Put on the canvas",
    examples: "Examples",
    exampleList: [
      { label: "Toluene", smiles: "Cc1ccccc1" },
      { label: "Phenol", smiles: "Oc1ccccc1" },
      { label: "Acrylic acid", smiles: "C=CC(=O)O" },
      { label: "Nitro group", smiles: "[N+](=O)[O-]" },
    ],
  },
  modes: {
    aria: "Search type",
    similar: "Similar",
    substructure: "Contains substructure",
    exact: "Same substance",
  },
  modeHelp: {
    similar: "Ranked by Tanimoto similarity of Morgan fingerprints (radius 2, 2048 bits). Closer to 1 is more similar.",
    substructure: "Substances that contain the whole drawn structure. Smaller fragments give more results.",
    exact: "Substances with the same InChIKey (same stereochemistry first).",
  },
  minSim: "Minimum similarity",
  status: {
    loadingIndex: "Loading the structure list…",
    loadingEngine: "Loading the chemistry toolkit (RDKit)…",
    searching: "Searching…",
    badSmiles: "The structure could not be read. Check the SMILES string.",
    indexOff: "The structure list could not be loaded. Please try again shortly.",
    none: "No substance matches.",
    count: (n, total) => `${n.toLocaleString()} of ${total.toLocaleString()} substances`,
    capped: (n) => `Only the first ${n} are shown. A more specific structure gives fewer results.`,
  },
  result: {
    sim: "Similarity",
    exact: "Same substance",
    stereoDiff: "Stereo differs",
    contains: "Contains",
    open: "Substance page",
    structureAlt: (name) => `Structure of ${name}`,
  },
  more: {
    title: "Search beyond ChemIP's list",
    pubchem: "Search PubChem for this structure",
    note: "Opens the PubChem (US NIH) structure search in a new tab.",
  },
  basis: [
    "List: KOSHA SDS and NCIS substances that have a PubChem structure (SMILES from PubChem).",
    "Computation: RDKit.js (BSD) runs in your browser. The drawn structure is not sent to a server.",
    "Substances without a defined structure, such as mixtures and UVCB substances, are not in the list.",
  ],
  asOf: (d) => `List as of ${d}`,
  hdr: {
    source: "Structure: PubChem SMILES · RDKit",
    findSimilar: "Find similar structures",
  },
};

const STRUCT_LABELS = langPick(STRUCT_LABELS_KO, STRUCT_LABELS_EN);

Object.assign(window, { STRUCT_LABELS_EN, STRUCT_LABELS });
