// 처음 화면 큰 검색칸(시안 04) 자료 — 찾을 범위 탭과 범위마다 보일 자동 제안 묶음(묶음 이름 → 최대 개수). 문구는 LANDING_LABELS.search.
// 범위를 고르고 Enter 를 누르면 가는 곳은 landingSearchHref(landing_search_core.jsx).
//   all       = 통합 검색(?view=search) — 물질·용어·계산기·지침을 한 번에
//   substance = 물질 검색 결과 표(?view=product&pv=search)
//   term      = 통합 검색(용어 묶음이 위에 온다)
//   law       = 국내 법령 보기 안 검색(?view=law&q=)
// 새 범위 = 한 줄 + 문구 한 줄 + landingSearchHref 한 갈래.

const LANDING_SEARCH_SCOPES = [
  { k: "all", suggest: { substances: 4, terms: 3 } },
  { k: "substance", suggest: { substances: 8 } },
  { k: "term", suggest: { terms: 8 } },
  { k: "law", suggest: {} },
];

const LANDING_SUGGEST_DELAY = 160; // ms, 입력이 멈춘 뒤 제안을 찾는다
const LANDING_SUGGEST_MIN = 1;     // 글자 수(정규화 전) 이상일 때만
const LANDING_SUGGEST_FETCH = 12;  // 물질 자동완성을 이만큼 받아 이름 맞춤 순으로 다시 세운다

// 바로 가기 칸 "용어사전"에 보일 용어 — 용어사전 key(GLOSSARY_ENTRIES). 단추 글은 LANDING_DISCOVER.tools.terms[key](없으면 표제어).
// 2026-12-05 QA: 한국어 표제어로 찾던 때 "폭발 하한"·"TWA" 가 표제어와 달라 빠졌고, 영어 화면에도 한국어 글이 나왔다.
const LANDING_GLOSSARY_PICKS = ["flash_point", "lfl", "designated_quantity", "hazop", "psm", "twa", "msds", "ghs"];

Object.assign(window, { LANDING_SEARCH_SCOPES, LANDING_SUGGEST_DELAY, LANDING_SUGGEST_MIN, LANDING_SUGGEST_FETCH, LANDING_GLOSSARY_PICKS });
