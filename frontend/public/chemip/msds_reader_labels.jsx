// MSDS 16항목 보기 화면(?view=msds, msds_reader_*.jsx) 문구 — 한국어. 영어는 msds_reader_labels_en.jsx(같은 모양).
// 항목 이름은 MSDS_SECTIONS + msdsSectionName(data.jsx·data_en.jsx), 출처 줄·빈 항목 문구는 PRODUCT_LABELS.msds 를 같이 쓴다.

const MSDS_READER_LABELS_KO = {
  title: "MSDS 16개 항목",
  titleSub: "Material Safety Data Sheet",
  back: "물질 화면으로",
  cas: "CAS",
  print: "인쇄",
  printHint: "이 쪽(16개 항목 전체)을 인쇄하거나 PDF 로 저장합니다. 항목을 골라 PDF·Word 로 받으려면 '내려받기'를 쓰세요.",
  filled: (n) => `자료 있는 항목 ${n}/16`,
  toc: "항목",
  tocMobile: "항목 목차",
  toTop: "맨 위로",
  loading: "MSDS 불러오는 중…",
  noChem: "물질이 정해지지 않았습니다. 물질 화면에서 'MSDS 16항목 보기'를 눌러 열어 주세요.",
  notFound: (c) => `물질을 찾지 못했습니다: ${c}`,
  failed: (e) => `MSDS 를 불러오지 못했습니다: ${e}`,
};

Object.assign(window, { MSDS_READER_LABELS_KO });
