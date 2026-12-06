// MSDS 내려받기 · 항목 묶음(선택 창의 묶음 단추)과 기본값. 묶음을 더하려면 여기 한 줄 + 라벨 두 곳(presets·presetHint).

const MSDS_EXPORT_PRESETS = [
  { id: "all", sections: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
  { id: "summary", sections: [1, 2, 4, 7, 8] },
  { id: "posting", sections: [2, 4, 5, 6, 8] },
  { id: "none", sections: [] },
];

const MSDS_EXPORT_FORMATS = ["pdf", "docx"];
const MSDS_EXPORT_LANGS = ["ko", "en"];
const MSDS_EXPORT_DEFAULT = { preset: "all", format: "pdf" };

Object.assign(window, { MSDS_EXPORT_PRESETS, MSDS_EXPORT_FORMATS, MSDS_EXPORT_LANGS, MSDS_EXPORT_DEFAULT });
