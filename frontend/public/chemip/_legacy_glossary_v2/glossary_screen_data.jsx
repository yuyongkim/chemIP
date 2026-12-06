// 용어사전 화면 자료(React 없음) — 처음 화면 "자주 찾는 용어" key 와 화면 수치(한 장에 보일 수 등)를 한 곳에 둔다.
// 단추 글은 그 용어의 화면 언어 이름(GLOSSARY_ENTRIES), 용어사전에 없는 key 는 화면에서 빠진다(glPicks, glossary_screen_core.jsx).

const GLOSSARY_POPULAR_KEYS = [
  "psm", "hazop", "lopa", "sif", "sil", "bleve", "flash_point", "lfl",
  "designated_quantity", "twa", "stel", "ld50", "msds", "ghs", "reach", "ppm",
];

const GLOSSARY_SCREEN = {
  pageSize: 40,        // 목록 한 번에 보일 수("더 보기" 한 번에 더할 수)
  catSamples: 3,       // 분류 타일에 보일 예시 용어 수
  calcMax: 2,          // 자세한 화면 "계산식"에 보일 계산기 수
  formulaLines: 6,     // 계산기 하나에서 보일 식 줄 수(넘으면 "계산기에서 전체 식 보기")
  calcLinksMax: 6,     // "관련 계산기" 링크 수
  sameCatMax: 8,       // "같은 분류의 다른 용어" 수
};

Object.assign(window, { GLOSSARY_POPULAR_KEYS, GLOSSARY_SCREEN });
