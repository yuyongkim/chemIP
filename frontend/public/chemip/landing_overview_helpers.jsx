// 처음 화면 · 머리·숫자 띠·해외 규제 범위의 순수 함수(React·fetch 없음). 자료: landing_overview_data.jsx.
// 물질 응답 해석은 기존 함수를 그대로 쓴다: MSDS 2항 → ghsSection2(ghs_helpers.jsx), 수출입 → tcSummary(trade_controls_helpers.jsx).

// 숫자 → 화면 언어 자리 구분("117,744")
function landingNum(n) {
  return Number.isFinite(n) ? n.toLocaleString(tr("ko-KR", "en-US")) : "";
}

// 예시 물질 화면 주소. extra: 덧붙일 주소 칸({ tab } · { anchor })
function landingExampleHref(example, extra) {
  const p = new URLSearchParams({ view: "product", pv: "chemical", chem: example.chem_id });
  Object.entries(extra || {}).forEach(([k, v]) => p.set(k, v));
  return `?${p.toString()}`;
}

// 범위 단추 하나 → 주소
function landingScopeHref(scope, example) {
  if (scope.example) return landingExampleHref(example, scope.example);
  const p = new URLSearchParams({ view: scope.view });
  Object.entries(scope.query || {}).forEach(([k, v]) => p.set(k, v));
  return `?${p.toString()}`;
}

// 등록된 화면(views)으로 열 수 있는 단추만
function landingAvailableScopes(scopes, views) {
  const have = new Set(views || []);
  return (scopes || []).filter(s => have.has(s.view));
}

// 물질 상세(detail)·수출입 기본 보기(trade)·국가별 규제(intl) → 예시 판 값. 아직 없는 자료의 칸은 null.
function landingExampleSummary({ detail, trade, intl }, home = LANDING_HOME_JUR, notCountry = LANDING_JUR_NOT_COUNTRY) {
  const g = detail && Array.isArray(detail.sections) ? ghsSection2(detail.sections) : null;
  const t = trade ? tcSummary(trade) : null;
  const foreign = intl ? Object.entries(intl.jurisdictions || {}).filter(([c, xs]) => c !== home && (xs || []).length) : null;
  return {
    msdsSections: detail && Array.isArray(detail.sections) ? detail.sections.length : null,
    signal: g ? g.signal : null,
    pictograms: g ? g.pictograms : [],
    hazards: g ? g.hazards.map(h => h.code).filter(c => /^H\d/.test(c)) : [],
    krLists: t ? t.laws.lists : null,
    permits: t ? t.permits.n : null,
    hs: t ? t.hs : [],
    intlLists: foreign ? foreign.reduce((s, [, xs]) => s + xs.length, 0) : null,
    intlJur: foreign ? foreign.filter(([c]) => !notCountry.includes(c)).length : null,
  };
}

// 나라·지역 수(국제협약 묶음 빼고)
function landingJurisdictionCount(jurisdictions, notCountry = LANDING_JUR_NOT_COUNTRY) {
  return Object.keys(jurisdictions || {}).filter(c => !notCountry.includes(c)).length;
}

// 숫자 띠 칸 목록 + 자료 묶음 → [{ k, value }]. 값이 아직 없는 칸은 뺀다(빈 "—" 를 그리지 않는다).
function landingStatValues(stats, sources) {
  return (stats || [])
    .map(s => {
      const src = sources[s.from];
      const v = s.field ? (src ? src[s.field] : null) : src;
      return { k: s.k, value: Number.isFinite(v) ? v : null };
    })
    .filter(s => s.value != null);
}

// INTL_JURISDICTIONS + 규제 목록 머리(reg/lists.json lists[]) → 칸 [{ code, ko, en, lists }]. lists = 그 나라 목록 수(자료 없으면 null).
function landingJurisdictionTiles(jurisdictions, regLists) {
  const n = {};
  (regLists || []).forEach(m => { if (m && m.j) n[m.j] = (n[m.j] || 0) + 1; });
  return Object.entries(jurisdictions || {}).map(([code, j]) => ({
    code, ko: j.ko, en: j.en, lists: regLists ? (n[code] || 0) : null,
  }));
}

// 나라 하나의 규제 목록 화면 주소(reg_view.jsx 가 jur 칸을 읽는다)
function landingJurisdictionHref(code) {
  return `?${new URLSearchParams({ view: "reg", jur: code }).toString()}`;
}

Object.assign(window, {
  landingNum, landingExampleHref, landingScopeHref, landingAvailableScopes, landingExampleSummary,
  landingJurisdictionCount, landingStatValues, landingJurisdictionTiles, landingJurisdictionHref,
});
