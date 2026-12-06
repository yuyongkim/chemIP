// 물질 상세 · 탭별 아래 패널 목록 — 한 곳. 탭 하나 = 그 탭 아래에 그릴 패널(컴포넌트 이름) + 그 패널로 가는 ?anchor= 키.
// 화면(product_detail.jsx)은 고른 탭의 패널만 그리고, 주소에 ?anchor= 가 오면 그 키가 든 탭을 먼저 연다(product.jsx).
// 키 → 섹션 id 는 section_anchor.jsx SECTION_ANCHORS. 패널은 이 파일보다 뒤에 읽히므로 이름(문자열)으로 두고 그릴 때 찾는다.

const PRODUCT_TAB_PANELS = {
  // 2026-12-06 디자인 표준 4.7 #8·#9: 물리·화학 성질(머리에서 내림)·구조·식별자(큰 구조식) → 노출기준·온도별 물성
  msds: { panels: ["KeyFactsPanel", "StructurePanel", "OelPanel", "TpPanel"], anchors: ["oel", "tp"] },
  trade: { panels: ["KrLawBasisPanel", "CategoryRulesPanel", "ElPanel"], anchors: ["kr-law", "catrules", "el"] }, // 국내 근거조문·분류 규제·배출기준
  // 국가별(해외) 규제 — 2026-12-05: 탭 본문(REACH·ECHA·NIOSH·CompTox 실시간) 위로 올렸다(lead). 아래에 두면 실시간 칸이 비었을 때
  // 탭에 아무것도 없는 것처럼 보였다(사장님 지적). 가장 내용이 많은 목록(나라별 등재)이 먼저 보이게.
  regulation: { lead: ["IntlRegulationPanel"], panels: [], anchors: ["intl-regulation", "provisions"] },
  market: {
    panels: ["IncidentPanel", "EnforcementPanel", "TceqEventsPanel", "HandlersPanel", "RelatedSubstancesPanel"], // 사고·집행·시설·관련물질
    anchors: ["incidents", "enforcement", "tceq-events", "handlers", "related"],
  },
};

// 탭 key → 패널 컴포넌트들(없는 이름은 건너뛴다). where: "panels"(탭 본문 아래, 기본) | "lead"(탭 본문 위)
function productTabPanels(tab, where = "panels") {
  return ((PRODUCT_TAB_PANELS[tab] || {})[where] || []).map(n => window[n]).filter(Boolean);
}

// ?anchor= 키 → 그 패널이 있는 탭 key("" = 모름)
function productTabForAnchor(anchor) {
  const hit = Object.keys(PRODUCT_TAB_PANELS).find(k => (PRODUCT_TAB_PANELS[k].anchors || []).includes(anchor));
  return hit || "";
}

// ?tab=<탭 key> → 그 탭(목록 PRODUCT_DETAIL_TABS 에 있는 key 만, 없으면 ""). 처음 화면 범위 단추·예시 판이 쓴다(2026-11-29).
function productTabFromLink(tab) {
  const k = String(tab || "").trim();
  const tabs = typeof PRODUCT_DETAIL_TABS !== "undefined" ? PRODUCT_DETAIL_TABS : [];
  return k && tabs.some(t => t.k === k) ? k : "";
}

Object.assign(window, { PRODUCT_TAB_PANELS, productTabPanels, productTabForAnchor, productTabFromLink });
