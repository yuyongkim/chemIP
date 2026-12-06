// MSDS 내려받기(PDF·Word) 문구 — 한국어. 영어는 msds_export_labels_en.jsx(같은 모양).
// panel = 화면의 선택 창(화면 언어), doc = 만든 문서 안의 글(문서 언어, msdsExportDocText 로 고른다).

const MSDS_EXPORT_LABELS_KO = {
  panel: {
    open: "내려받기",
    title: "MSDS 내려받기",
    sections: "넣을 항목",
    presets: { all: "전체", summary: "요약", posting: "현장 게시용", none: "모두 해제" },
    presetHint: { all: "1~16항", summary: "1·2·4·7·8항", posting: "2·4·5·6·8항", none: "" },
    lang: "문서 언어",
    langs: { ko: "한국어(원문)", en: "English(번역)" },
    format: "형식",
    formats: { pdf: "PDF(인쇄 창에서 저장)", docx: "Word(.docx)" },
    make: "만들기",
    making: "만드는 중…",
    close: "닫기",
    pickOne: "항목을 하나 이상 고르세요.",
    noData: "이 물질은 MSDS 자료가 없습니다.",
    failed: (msg) => `만들지 못했습니다: ${msg}`,
    pdfHint: "인쇄 창이 열리면 대상을 \"PDF로 저장\"으로 고르세요.",
  },
  doc: {
    title: "물질안전보건자료(MSDS)",
    name: "물질명",
    nameEn: "영문명",
    nameKo: "국문명",
    cas: "CAS 번호",
    koshaId: "KOSHA 번호",
    revised: "개정일",
    sectionsIncluded: (list) => `포함 항목: ${list}`,
    empty: "자료 없음",
    pictograms: "그림문자",
    source: "출처: 한국산업안전보건공단(KOSHA) MSDS",
    generated: (date) => `ChemIP 에서 만듦 · ${date}`,
    note: "이 문서는 KOSHA 공개 MSDS 를 옮긴 참고 자료입니다. 법정 MSDS 는 공급자가 작성·제공한 것을 따릅니다.",
    page: ["", "쪽"],  // 바닥글 쪽 번호 앞·뒤 글
  },
};

Object.assign(window, { MSDS_EXPORT_LABELS_KO });
