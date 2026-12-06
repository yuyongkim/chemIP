// 처음 화면 · 둘러보기 순수 함수(React·fetch 없음) — 날짜로 고르는 오늘의 물질, 물질 화면 주소, 기능 안내 4묶음,
// 사고 소식 최신 몇 건. 시험: frontend/scripts/tests/test_discovery.cjs

const LANDING_DAY_MS = 86400000;

// 그 날짜(보는 사람의 달력 날짜)가 1970-01-01 부터 며칠째인지. 시각·시간대와 무관하게 날짜만 본다.
function landingDayNumber(date) {
  const d = date instanceof Date ? date : new Date(date);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / LANDING_DAY_MS);
}

// 날짜 → 목록의 한 CAS. 같은 날은 같은 물질, 다음 날은 다음 물질(목록 끝에서 처음으로).
function landingTodayCas(list, date) {
  if (!list || !list.length) return "";
  const n = landingDayNumber(date);
  return list[((n % list.length) + list.length) % list.length];
}

function landingSubstanceHref(cas) {
  return `?${new URLSearchParams({ view: "product", pv: "chemical", chem: cas }).toString()}`;
}

function landingViewHref(view) {
  return `?${new URLSearchParams({ view }).toString()}`;
}

// 기능 안내 4묶음: 메뉴 데이터(NAV_DATA) → [{ k, label, items: [{ k, href, label, desc, count }] }]. 이름·주소 규칙은 메뉴와 같은
// navText·navAppHref(nav_core.jsx)를 쓴다. 앱 화면(view) 항목은 그 화면이 등록됐을 때만(views), 정적 경로만 있는 항목(물질별 규제 요약 등)은
// 늘 넣는다. 빈 묶음은 뺀다. counts: { 항목 k: 전역 등록 목록 이름 }(LANDING_TOOL_COUNTS), globals: 그 목록이 있는 곳. lang: 화면 언어.
function landingNavGroups(navData, views, globals, counts, lang) {
  const have = new Set(views || []);
  return ((navData && navData.groups) || []).map(g => ({
    k: g.k,
    label: navText(g.label, lang),
    items: (g.items || [])
      .filter(it => (it.view ? have.has(it.view) : Boolean(navText(it.static, lang))))
      .map(it => {
        const reg = counts && counts[it.k] && globals ? globals[counts[it.k]] : null;
        return { k: it.k, href: navAppHref(it, lang), label: navText(it.label, lang), desc: navText(it.desc, lang), count: Array.isArray(reg) ? reg.length : null };
      }),
  })).filter(g => g.items.length);
}

// feed/latest.json → 날짜순 최신 n 건 { id, date, title, url, source(이름) }. 모양이 다르거나 비면 [].
function landingFeedItems(body, n) {
  const items = body && Array.isArray(body.items) ? body.items : [];
  const sources = (body && body.sources) || {};
  return items
    .filter(it => it && it.title)
    .slice()
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
    .slice(0, n)
    .map(it => ({
      id: String(it.id || it.url || it.title),
      date: String(it.date || ""),
      title: String(it.title),
      url: /^https?:\/\//.test(it.url || "") ? it.url : "",
      source: (sources[it.source] && sources[it.source].name) || it.source || "",
    }));
}

Object.assign(window, {
  landingDayNumber, landingTodayCas, landingSubstanceHref, landingViewHref, landingNavGroups, landingFeedItems,
});
