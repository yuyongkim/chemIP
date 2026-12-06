// 용어사전 화면 · 순수 함수(React·fetch·history 없음) — 주소 상태 → 화면 모드(처음·목록·자세히), 목록 거르기·나눠 보이기,
// 처음 화면 자료(자주 찾는 용어·분류 목록), 자세한 화면 자료(계산식·실무 안내·관련·같은 분류 용어).
// 항목 모양은 glossary_core.jsx 머리 주석, 실무 안내 모양은 glossary_guide_registry.jsx 머리 주석.
// 시험: frontend/scripts/tests/test_glossary.cjs (4) 화면 상태
//
// 화면 상태(state): { term, cat, exam, letter, q } — 모두 글자, 없으면 "". 주소와 오가는 일은 glossary_link.jsx.
//   term 이 있고 그 용어가 있으면 "detail", 아니면 q·cat·exam·letter 중 하나라도 있으면 "list", 다 없으면 "home".

const GL_STATE_KEYS = ["term", "cat", "exam", "letter", "q"];

function glHomeState() {
  return { term: "", cat: "", exam: "", letter: "", q: "" };
}

// 주소에서 읽은 값(glossaryReadLink) → 알려진 값만 남긴 상태. opts = { cats, exams, letters }
function glScreenState(raw, opts = {}) {
  const r = raw || {};
  const has = (list, v) => Boolean(v) && (list || []).includes(v);
  return {
    term: String(r.term || ""),
    cat: has(opts.cats, r.cat) ? r.cat : "",
    exam: has(opts.exams, r.exam) ? r.exam : "",
    letter: has(opts.letters, r.letter) ? r.letter : "",
    q: String(r.q || ""),
  };
}

function glHasQuery(state) {
  return Boolean(String((state && state.q) || "").trim());
}

// known = 주소의 term 이 용어사전에 있는지(없으면 목록·처음 화면에 "찾지 못했습니다" 줄)
function glScreenMode(state, known) {
  const s = state || {};
  if (s.term && known) return "detail";
  return glHasQuery(s) || s.cat || s.exam || s.letter ? "list" : "home";
}

function glSameState(a, b) {
  return GL_STATE_KEYS.every(k => String((a && a[k]) || "") === String((b && b[k]) || ""));
}

// 목록 하나를 가리키는 key(나눠 보이기·스크롤 위치를 목록마다 기억)
function glListKey(state) {
  const s = state || {};
  return [s.cat || "", s.exam || "", s.letter || "", String(s.q || "").trim()].join("|");
}

// 자세한 화면에서 "목록으로": 거르기는 그대로, 용어만 뺀다
function glBackState(state) {
  return { ...glHomeState(), ...(state || {}), term: "" };
}

// 새 기록(push)으로 남길지: 찾는 말만 바뀌고 모드(목록/처음)도 같으면 지금 기록을 바꾼다(글자마다 기록이 쌓이지 않게).
function glNavPush(prev, next) {
  const a = prev || glHomeState();
  const b = next || glHomeState();
  const same = ["term", "cat", "exam", "letter"].every(k => (a[k] || "") === (b[k] || ""));
  return !(same && glScreenMode(a, false) === glScreenMode(b, false));
}

// 화면이 바뀐 뒤 스크롤·초점 계획 — 용어로 가면 맨 위 + 제목에 초점, 용어에서 목록으로 돌아오면 그 목록의 저장 위치(saved[목록 key])
// + 보던 줄에 초점, 처음↔목록이 바뀌면 맨 위, 그 밖(찾는 말 치기·거르기 바꾸기)은 그대로(null).
function glScrollPlan(prev, next, saved) {
  const a = prev || glHomeState();
  const b = next || glHomeState();
  if (b.term && b.term !== a.term) return { y: 0, focus: "head" };
  if (!b.term && a.term) {
    const y = saved && saved[glListKey(b)];
    return { y: typeof y === "number" ? y : 0, row: a.term };
  }
  if (glScreenMode(a, false) !== glScreenMode(b, false)) return { y: 0 };
  return null;
}

// 목록: 분류·시험·첫 글자로 거른 뒤 찾는 말이 있으면 rank(q, 검색 문서) 순서(usRankDocs, usearch_core.jsx)
function glListResults(entries, state, rank) {
  const s = state || {};
  const pool = glFilter(entries, { cat: s.cat, exam: s.exam, letter: s.letter });
  const q = String(s.q || "").trim();
  return q && rank ? rank(q, glSearchDocs(pool)) : pool;
}

// 나눠 보이기: 지금 목록(key)에서 "더 보기"로 늘린 수가 있으면 그 수, 목록이 바뀌면 처음 수로
function glPageLimit(paging, key, size) {
  return paging && paging.key === key ? Math.max(size, Number(paging.n) || 0) : size;
}

function glPageNext(limit, size, total) {
  return Math.min(limit + size, Math.max(total, limit));
}

// key 목록 → 항목(없는 key 는 빠지고 같은 항목은 한 번, 순서 그대로).
// 처음 화면 단추용 landingGlossaryPicks(landing_search_core.jsx)와 비슷한 두 번째 사본 — 그쪽은 단추 글·주소까지 만들고, 이쪽은 항목만.
function glPicks(entries, keys) {
  const out = [];
  const seen = new Set();
  for (const k of keys || []) {
    const e = glFind(entries, k);
    if (e && !seen.has(e.key)) { seen.add(e.key); out.push(e); }
  }
  return out;
}

// 분류 예시 용어(처음 화면은 n = 0 으로 쓰지 않는다): 시험·관련 용어·법령이 붙은(많이 쓰는) 항목 먼저, 같으면 목록 순서
function glSampleScore(e) {
  return (e.exams || []).length * 2 + (e.see || []).length + (e.lawUrl || (e.ko && e.ko.law) ? 1 : 0);
}

function glSamples(list, n) {
  return (list || []).map((e, i) => ({ e, i, s: glSampleScore(e) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, n).map(x => x.e);
}

// 분류 목록 [{ k, count, samples }] — order 순서, 항목 없는 분류는 뺀다(처음 화면 glossary_home_cats.jsx)
function glCatTiles(entries, order, n) {
  return (order || []).map(k => {
    const list = (entries || []).filter(e => e.cat === k);
    return { k, count: list.length, samples: glSamples(list, n) };
  }).filter(t => t.count > 0);
}

// 이 용어를 쓰는 계산기 정의: 항목의 calc 먼저, 다음은 칸·결과가 이 용어를 쓰는 계산기(등록 순서). max 개까지
function glCalcsForTerm(entry, registry, max = Infinity) {
  if (!entry) return [];
  const list = registry || [];
  const first = entry.calc ? list.find(d => d.key === entry.calc) || null : null;
  const users = list.filter(d => d !== first && glCalcTermKeys(d).includes(entry.key));
  return [first, ...users].filter(Boolean).slice(0, max);
}

// 계산기 정의 → 보일 식 줄({ lines, more }: more = 잘린 줄이 있는지)
function glFormulaLines(def, max) {
  const all = ((def && def.formula) || []).map(f => String(f || "")).filter(Boolean);
  return { lines: all.slice(0, max), more: all.length > max };
}

// 실무 안내(glossaryGuide 의 값) → { use, faq, src, empty }. 빈 글·짝 없는 질문은 버린다(자료가 비어 있어도 안전).
function glGuideParts(guide) {
  const g = guide || {};
  const strs = (a) => (Array.isArray(a) ? a : []).map(s => (typeof s === "string" ? s.trim() : "")).filter(Boolean);
  const faq = (Array.isArray(g.faq) ? g.faq : [])
    .map(x => ({ q: String((x && x.q) || "").trim(), a: String((x && x.a) || "").trim() }))
    .filter(x => x.q && x.a);
  const use = strs(g.use);
  return { use, faq, src: strs(g.src), empty: !use.length && !faq.length };
}

// "더 궁금한 점은 질문하기" 주소: 질문 화면(assistant)이 등록돼 있을 때만, 질문 칸에 용어 이름을 넣어 둔다(바로 묻지는 않음). 아니면 "".
function glAskHref(entry, screens) {
  const has = (screens || []).some(v => v && v.k === "assistant");
  if (!entry || !has || typeof assistantHref !== "function") return "";
  return assistantHref({ q: `${entry.shown.term} ` });
}

// 관련 용어(see) → 항목
function glSeeEntries(entries, entry) {
  return glPicks(entries, ((entry && entry.see) || []).filter(k => k !== (entry && entry.key)));
}

// 같은 분류의 다른 용어: 목록 순서에서 이 용어 다음부터(끝이면 처음으로 돌아) max 개. skip = 이미 보인 key(관련 용어)
function glSameCat(entries, entry, max, skip = []) {
  if (!entry) return [];
  const list = (entries || []).filter(e => e.cat === entry.cat);
  const at = list.findIndex(e => e.key === entry.key);
  const out = [];
  const no = new Set([entry.key, ...skip]);
  for (let i = 1; i <= list.length && out.length < max; i++) {
    const e = list[(Math.max(at, 0) + i) % list.length];
    if (!no.has(e.key)) { no.add(e.key); out.push(e); }
  }
  return out;
}

// 다른 언어 이름(한국어 화면 = 영어 이름, 영어 화면 = 한국어 이름). 보이는 이름과 같으면 ""
function glOtherName(entry, lang) {
  if (!entry) return "";
  const other = lang === "en" ? entry.ko && entry.ko.term : entry.en && entry.en.term;
  return other && other !== entry.shown.term ? other : "";
}

// 다른 이름: 한국어 화면은 한·영 모두, 영어 화면은 영어 쪽만. 보이는 이름·다른 언어 이름과 같은 것은 뺀다
function glAliases(entry, lang) {
  if (!entry) return [];
  const all = [...(lang === "en" ? [] : (entry.ko && entry.ko.alias) || []), ...((entry.en && entry.en.alias) || [])];
  const no = new Set([entry.shown.term, glOtherName(entry, lang)].filter(Boolean));
  const out = [];
  for (const a of all) {
    const t = String(a || "").trim();
    if (t && !no.has(t)) { no.add(t); out.push(t); }
  }
  return out;
}

Object.assign(window, {
  GL_STATE_KEYS, glHomeState, glScreenState, glHasQuery, glSameState, glScreenMode, glListKey, glBackState, glNavPush, glScrollPlan, glListResults,
  glPageLimit, glPageNext, glPicks, glSampleScore, glSamples, glCatTiles, glCalcsForTerm, glFormulaLines, glGuideParts, glAskHref,
  glSeeEntries, glSameCat, glOtherName, glAliases,
});
