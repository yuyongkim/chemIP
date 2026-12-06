// Ask screen (?view=assistant) labels in English (same shape as ASSISTANT_LABELS_KO) and the ASSISTANT_LABELS the screen reads.

const ASSISTANT_LABELS_EN = {
  title: "Ask",
  titleEn: "Ask",
  intro: "Ask about chemical safety and regulation; answers use public sources only: the ChemIP glossary, KOSHA technical guides and MSDS, Korean occupational safety law, US OSHA (eCFR), and incident records from the US CSB, EU eMARS, Korea's National Institute of Chemical Safety and KOSHA, and the US EPA RMP. Every answer lists the original documents it relies on.",
  questionLabel: "Question",
  placeholder: "e.g. What are the storage precautions for toluene?",
  counter: (n, max) => `${n} / ${max} characters`,
  submit: "Ask",
  submitting: "Finding an answer…",
  examplesTitle: "Example questions",
  examples: ["What are the storage precautions for toluene?", "What is LOPA?", "What does OSHA require for process hazard analysis?"],
  substance: (name, cas) => `Substance: ${name || cas}${name && cas ? ` (CAS ${cas})` : ""}`,
  clearSubstance: "Remove substance",
  askAbout: "Ask about this substance",
  askAboutHint: "Open the Ask screen with this substance filled in",
  loading: "Searching the sources and writing an answer. This takes about 10 seconds to a minute.",
  answerTitle: "Answer",
  notFoundNote: "The retrieved documents did not answer this question. Try other words or a substance name.",
  citationsTitle: "Sources",
  searchedTitle: "Retrieved documents",
  cited: "Cited",
  openSource: "Original ↗",
  openSourceTitle: "Open the original in a new tab",
  citeAria: (n) => `Source ${n}`,
  cached: "Recent answer to the same question",
  elapsed: (s) => `${s} s`,
  limitsNote: (h, d) => `Each person can ask up to ${h} questions per hour and ${d} per day. Answers are made on the home server, so the feature pauses when that server is off.`,
  errors: {
    empty: "Please enter a question.",
    tooLong: (max) => `Questions can be up to ${max} characters.`,
    offline: "The home server is off, so questions cannot be answered right now. Please try again later.",
    timeout: "The answer took too long. Please try again shortly.",
    rateLimited: (h, d, min) => `You have reached the question limit (${h} per hour, ${d} per day).${min ? ` Please try again in about ${min} min.` : ""}`,
    busy: "Another question is being answered. Please try again shortly.",
    invalid: "This question cannot be processed. Remove any web addresses and try again.",
    error: "Could not get an answer. Please try again shortly.",
  },
};

const ASSISTANT_LABELS = langPick(ASSISTANT_LABELS_KO, ASSISTANT_LABELS_EN);

Object.assign(window, { ASSISTANT_LABELS_EN, ASSISTANT_LABELS });
