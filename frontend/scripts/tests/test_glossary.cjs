// 용어사전(glossary_*.jsx) 시험 — 화면 없이 자료·순수 함수·주소를 본다. ko·en 두 벌로 올린다.
//   (1) 자료: 분류별 KO·EN key 같음, 이름·정의 있음, EN 에 한글 없음, key 형식·겹침(분류 자료·계산기 용어·약어 사이),
//       관련 용어(see)·계산기(calc)·화면(view)·시험(exams)·출처(src)·법령 주소(lawUrl) 값이 맞는지, 전체 300개 이상
//   (2) 순수 함수: 첫 글자 색인·거르기·글자별 수·검색 문서·정렬   (3) 주소 ?view=glossary&term=&cat=
//   (4) 화면 상태(glossary_screen_core.jsx): 주소 → 처음·목록·자세히, 옛 딥링크, 기록·스크롤 계획, 목록·나눠 보이기,
//       자주 찾는 용어·분류 타일, 계산식(계산기 formula), 실무 안내 고르기, 같은 분류·관련 용어·다른 이름
//
//   node frontend/scripts/tests/test_glossary.cjs
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const CHEMIP = path.join(__dirname, "..", "..", "public", "chemip");
const BABEL_OPTIONS = {
  presets: ["react", "env"],
  plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
  targets: { browsers: undefined },
  compact: false,
  comments: false,
};
const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
const CALC_PURE = /^calc_(?!view|nav|form|field|table_field|results|notes|unit_select|substance_link)[a-z0-9_]+\.jsx$/;
const GL_PURE = /^glossary_(?!view|search_box|popular|cat_tiles|initial_grid|home|list|detail|nav_link|term_chips|section|copy_link)[a-z_]+\.jsx$/;
const EXTRA = ["lang.jsx", "data.jsx", "data_en.jsx", "app_labels.jsx", "app_labels_en.jsx", "term_glossary.jsx", "term_glossary_en.jsx",
  "usearch_core.jsx"];
const HANGUL = /[ㄱ-ㆎ가-힣]/;
const KEY_RE = /^[a-z0-9_]+$/;

function load(lang) {
  const html = fs.readFileSync(path.join(CHEMIP, "index.html"), "utf8");
  const files = [...html.matchAll(/<script type="text\/babel" src="([^"?]+)/g)].map(m => m[1])
    .filter(f => CALC_PURE.test(f) || GL_PURE.test(f) || EXTRA.includes(f));
  const sandbox = { console, URLSearchParams, URL, location: { search: `?lang=${lang}`, href: `http://t/chemip?lang=${lang}` } };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of files) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return { W: sandbox, files };
}

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}
const short = (list) => `${list.length}${list.length ? `: ${list.slice(0, 6).join(", ")}` : ""}`;

function main() {
  const { W, files } = load("ko");
  const { W: WE } = load("en");
  check("모듈 읽기(분류 자료 10쌍 + 등록·규칙·목록)", files.filter(f => /^glossary_[a-z]+_en\.jsx$/.test(f)).length >= 11
    && files.includes("glossary_entries.jsx"), `${files.filter(f => f.startsWith("glossary_")).length}개`);

  /* ── (1) 자료 ── */
  const cats = W.GLOSSARY_CATS;
  const catKeys = cats.flatMap(c => Object.keys(c.ko));
  const termKeys = Object.keys(W.TERM_GLOSSARY_KO);
  const abbrKeys = Object.keys(W.GLOSSARY_KO).map(W.glAbbrKey);
  const raw = [...abbrKeys, ...termKeys, ...catKeys];
  // 계산기 용어와 분류 자료가 같은 key 면 한 항목으로 합친다(glBuildEntries) — 그 밖의 겹침만 센다
  const merged = [...abbrKeys, ...new Set([...termKeys, ...catKeys])].concat(catKeys.filter((k, i) => catKeys.indexOf(k) !== i));
  const dup = merged.filter((k, i) => merged.indexOf(k) !== i);
  check("key 겹침 없음(분류 자료 사이·약어와; 계산기 용어 = 분류 자료는 합침)", dup.length === 0, short(dup));
  const both = termKeys.filter(k => catKeys.includes(k));
  check("합친 항목은 분류 자료 글 + 계산기 연결", both.every(k => { const e = W.GLOSSARY_ENTRIES.find(x => x.key === k); return e && e.src !== "calc" && (e.calc || e.view); }), short(both.filter(k => { const e = W.GLOSSARY_ENTRIES.find(x => x.key === k); return !e || !(e.calc || e.view); })));
  check("key 형식 [a-z0-9_]", raw.every(k => KEY_RE.test(k)), short(raw.filter(k => !KEY_RE.test(k))));

  const pairBad = [];
  const fieldBad = [];
  const enHangul = [];
  for (const c of cats) {
    const ko = Object.keys(c.ko).sort().join(",");
    const en = Object.keys(c.en || {}).sort().join(",");
    if (ko !== en) pairBad.push(c.k);
    for (const [k, v] of Object.entries(c.ko)) {
      const e = c.en[k] || {};
      if (!v.term || !v.def || !e.term || !e.def) fieldBad.push(`${c.k}.${k}`);
      for (const f of ["term", "def", "law", "ref", "unit"]) if (e[f] && HANGUL.test(e[f])) enHangul.push(`${c.k}.${k}.${f}`);
      for (const a of e.alias || []) if (HANGUL.test(a)) enHangul.push(`${c.k}.${k}.alias`);
      for (const f of ["law", "ref", "unit"]) if (v[f] && HANGUL.test(v[f]) && !e[f]) fieldBad.push(`${c.k}.${k}.${f}(EN 없음)`);
    }
  }
  check("분류마다 KO·EN key 같음", pairBad.length === 0, short(pairBad));
  check("이름·정의 모두 있음, 한글 든 칸은 EN 에도", fieldBad.length === 0, short(fieldBad));
  check("EN 자료에 한글 없음", enHangul.length === 0, short(enHangul));

  const E = W.GLOSSARY_ENTRIES;
  const keySet = new Set(E.map(e => e.key));
  const calcKeys = new Set(W.CALC_REGISTRY.map(d => d.key));
  const bad = { see: [], calc: [], view: [], exams: [], src: [], lawUrl: [], gold: [], cat: [] };
  for (const e of E) {
    for (const s of e.see) if (!keySet.has(s) || s === e.key) bad.see.push(`${e.key}→${s}`);
    if (e.calc && !calcKeys.has(e.calc)) bad.calc.push(`${e.key}→${e.calc}`);
    if (e.view && !W.GLOSSARY_VIEWS.includes(e.view)) bad.view.push(`${e.key}→${e.view}`);
    for (const x of e.exams) if (!W.GLOSSARY_EXAMS.includes(x)) bad.exams.push(`${e.key}→${x}`);
    if (!["own", "law", "std", "calc", "abbr"].includes(e.src)) bad.src.push(`${e.key}→${e.src}`);
    if (e.lawUrl && !/^https:\/\/(www\.)?law\.go\.kr\/[\x21-\x7e]*$/.test(e.lawUrl)) bad.lawUrl.push(e.key);
    if (e.gold && !/^[A-Z]\d{5}$/.test(e.gold)) bad.gold.push(e.key);
    if (!W.GLOSSARY_CAT_ORDER.includes(e.cat)) bad.cat.push(`${e.key}→${e.cat}`);
  }
  for (const [k, v] of Object.entries(bad)) check(`항목 값: ${k}`, v.length === 0, short(v));
  check("모든 계산기 용어에 계산기(또는 화면) 연결", E.filter(e => e.src === "calc").every(e => e.calc || e.view), short(E.filter(e => e.src === "calc" && !e.calc && !e.view).map(e => e.key)));
  check("법령 정의(src law)는 근거 조문이 있음", E.filter(e => e.src === "law").every(e => e.ko.law), short(E.filter(e => e.src === "law" && !e.ko.law).map(e => e.key)));

  const L = W.GLOSSARY_LABELS;
  const LE = WE.GLOSSARY_LABELS;
  check("분류·시험 이름(ko·en)", W.GLOSSARY_CAT_ORDER.every(k => L.cats[k] && LE.cats[k] && !HANGUL.test(LE.cats[k]))
    && W.GLOSSARY_EXAMS.every(x => L.exams[x] && LE.exams[x]));
  const byCat = W.glCatCounts(E);
  console.log(`  분류별: ${W.GLOSSARY_CAT_ORDER.map(k => `${k} ${byCat[k] || 0}`).join(" · ")}`);
  check("전체 300개 이상", E.length >= 300, `${E.length}개 (분류 자료 ${catKeys.length} · 계산기 용어 ${termKeys.length} · 약어 ${abbrKeys.length})`);
  check("모든 분류에 항목", W.GLOSSARY_CAT_ORDER.every(k => byCat[k] > 0));
  check("법령 조문이 붙은 항목", E.filter(e => e.ko.law).length >= 50, `${E.filter(e => e.ko.law).length}개`);
  const ex = Object.fromEntries(W.GLOSSARY_EXAMS.map(x => [x, E.filter(e => e.exams.includes(x)).length]));
  check("시험마다 항목", W.GLOSSARY_EXAMS.every(x => ex[x] >= 20), JSON.stringify(ex));
  check("EN 화면: 보이는 이름·정의 영어", WE.GLOSSARY_ENTRIES.every(e => !HANGUL.test(e.shown.term) && !HANGUL.test(e.shown.def)),
    short(WE.GLOSSARY_ENTRIES.filter(e => HANGUL.test(e.shown.term) || HANGUL.test(e.shown.def)).map(e => e.key)));
  check("KO 화면: 분류 자료는 한국어 이름", E.filter(e => e.src !== "abbr").every(e => e.shown.term === e.ko.term));

  /* ── (2) 순수 함수 ── */
  const K = W.GL_KO_LETTERS;
  check("한글 자모 14자", K.length === 14 && K[0] === "ㄱ" && K[13] === "ㅎ");
  check("첫 글자: 한글 초성·된소리는 예사소리", W.glInitial("인화점") === "ㅇ" && W.glInitial("까다로움") === "ㄱ" && W.glInitial("쌍") === "ㅅ");
  check("첫 글자: 라틴·기호·숫자", W.glInitial("HAZOP") === "H" && W.glInitial("ppm (부피)") === "P" && W.glInitial("(주) x") === "ㅈ"
    && W.glInitial("1,3-부타디엔") === "#" && W.glInitial("Ångström") === "A" && W.glInitial("") === "#");
  check("색인 글자: ko = ㄱ–ㅎ + A–Z + #, en = A–Z + #", W.glLetters("ko").length === 41 && WE.glLetters("en").length === 27);
  const counts = W.glLetterCounts(E);
  check("글자별 수 합 = 전체", Object.values(counts).reduce((a, b) => a + b, 0) === E.length);
  check("거르기: 분류·시험·글자", W.glFilter(E, { cat: "hazmat" }).every(e => e.cat === "hazmat")
    && W.glFilter(E, { exam: "hm" }).every(e => e.exams.includes("hm"))
    && W.glFilter(E, { letter: "ㅇ" }).length === counts["ㅇ"] && W.glFilter(E, {}).length === E.length);
  const hits = W.usRankDocs("인화점", W.glSearchDocs(E));
  check("찾기: 인화점 → flash_point 첫 결과", hits[0] && hits[0].key === "flash_point", hits.slice(0, 3).map(h => h.key).join(","));
  const hitsEn = WE.usRankDocs("designated quantity", WE.glSearchDocs(WE.GLOSSARY_ENTRIES));
  check("찾기(en): designated quantity → designated_quantity", hitsEn[0] && hitsEn[0].key === "designated_quantity", hitsEn.slice(0, 3).map(h => h.key).join(","));
  const hz = W.usRankDocs("HAZOP", W.glSearchDocs(E));
  check("찾기: 약어 HAZOP(다른 이름)", hz[0] && hz[0].key === "hazop", hz.slice(0, 3).map(h => h.key).join(","));
  // 자주 묻는 질문·실무 활용도 찾는다(2026-12-06). 이름 맞춤이 늘 앞, 질문에서만 맞은 용어는 그 질문을 돌려준다.
  const fq = W.usRankDocs("측정해야", W.glSearchDocs(E, null, "ko"));
  check("찾기: 자주 묻는 질문 글로도 찾음(측정해야 → 결과 있음)", fq.length > 0, fq.slice(0, 3).map(h => h.key).join(","));
  const cs = W.usRankDocs("어디를 측정해야", W.glSearchDocs(E, null, "ko"));
  check("찾기: '어디를 측정해야' → 밀폐공간 포함", cs.some(h => h.key === "confined_space"), cs.slice(0, 5).map(h => h.key).join(","));
  const fpNameFirst = W.usRankDocs("인화점", W.glSearchDocs(E, null, "ko"));
  check("찾기: FAQ 를 더해도 이름 맞춤이 1위(인화점)", fpNameFirst[0] && fpNameFirst[0].key === "flash_point");
  const csE = W.glFind(E, "confined_space");
  const fh = W.glFaqHit(csE, "어디를 측정해야", "ko");
  check("FAQ 맞춤: 질문에서만 맞으면 그 질문", fh && /측정/.test(fh.q) && fh.a.length > 0, fh && fh.q);
  check("FAQ 맞춤: 이름이 맞으면 null", W.glFaqHit(csE, "밀폐공간", "ko") === null && W.glFaqHit(csE, "", "ko") === null);
  check("실무 안내 칸: 없는 key 는 빈 목록, 있는 key 는 질문 무게 0.6",
    W.glGuideFields("no_such_key", "ko").length === 0 && W.glGuideFields("confined_space", "ko").some(f => f.w === W.GL_GUIDE_WEIGHT.faqQ));
  const t0 = Date.now();
  for (let i = 0; i < 5; i++) W.usRankDocs("산소 농도", W.glSearchDocs(E, null, "ko"));
  const ms = (Date.now() - t0) / 5;
  check("찾기 속도: FAQ 포함 한 번 200ms 미만", ms < 200, `${ms.toFixed(1)}ms`);
  const ab = W.glFind(E, "k_reach");
  check("약어 항목: key 소문자, 자료 출처 화면", ab && ab.abbr === "K-REACH" && ab.view === "sources" && ab.cat === "abbr");
  const sorted = W.glSort([{ key: "b", shown: { term: "나" } }, { key: "a", shown: { term: "가" } }], "ko");
  check("정렬: 화면 언어 순서", sorted[0].key === "a");

  /* ── (3) 주소 ── */
  check("주소 만들기", W.glossaryHref("flash_point") === "?view=glossary&term=flash_point" && W.glossaryHref("", "ih") === "?view=glossary&cat=ih");
  const rl = W.glossaryReadLink("?view=glossary&term=Flash_Point<x>&cat=ih");
  check("주소 읽기: 소문자·허용 글자만", rl.term === "flash_pointx" && rl.cat === "ih", JSON.stringify(rl));
  const u1 = W.glossaryUrlWith("http://t/chemip?lang=en&view=glossary&term=a", { term: "lfl", cat: "" });
  check("주소 맞추기: lang 그대로, term 바꿈, 빈 cat 지움", new URL(u1).searchParams.get("lang") === "en" && new URL(u1).searchParams.get("term") === "lfl"
    && !new URL(u1).searchParams.has("cat"), u1);
  const u2 = W.glossaryUrlWith("http://t/chemip?view=glossary&term=a&cat=ih&lang=ko", null);
  check("주소: 떠날 때 view·term·cat 지움", u2 === "http://t/chemip?lang=ko", u2);
  check("모든 항목 딥링크가 다시 그 항목으로", E.every(e => W.glFind(E, W.glossaryReadLink(W.glossaryHref(e.key)).term) === e));

  /* ── (4) 화면 상태(glossary_screen_core.jsx·glossary_link.jsx) ── */
  const OPTS = { cats: W.GLOSSARY_CAT_ORDER, exams: W.GLOSSARY_EXAMS, letters: W.glLetters("ko") };
  const OPTS_EN = { cats: WE.GLOSSARY_CAT_ORDER, exams: WE.GLOSSARY_EXAMS, letters: WE.glLetters("en") };
  const stOf = (search, lang = "ko") => (lang === "en" ? WE : W).glScreenState((lang === "en" ? WE : W).glossaryReadLink(search), lang === "en" ? OPTS_EN : OPTS);
  const modeOf = (search, lang = "ko") => {
    const s = stOf(search, lang);
    const ents = lang === "en" ? WE.GLOSSARY_ENTRIES : E;
    return W.glScreenMode(s, Boolean(s.term && W.glFind(ents, s.term)));
  };
  const rq = W.glossaryReadLink("?view=glossary&q=%20%20%EC%9D%B8%ED%99%94%EC%A0%90%20%20pt&exam=HM&letter=h");
  check("주소 읽기: q 공백 정리·exam 소문자·letter 대문자", rq.q === "인화점 pt" && rq.exam === "hm" && rq.letter === "H", JSON.stringify(rq));
  check("상태: 모르는 분류·시험·글자는 버림", JSON.stringify(stOf("?view=glossary&cat=zz&exam=zz&letter=%E2%98%85")) === JSON.stringify(W.glHomeState()));
  check("상태: 한글 글자는 한국어 화면에서만", stOf("?view=glossary&letter=%E3%84%B1").letter === "ㄱ" && stOf("?view=glossary&letter=%E3%84%B1", "en").letter === "");
  check("모드: 처음 = 칸 없음", modeOf("?view=glossary") === "home" && modeOf("") === "home" && modeOf("?view=glossary&q=%20") === "home");
  check("모드: 목록 = q·cat·exam·letter", modeOf("?view=glossary&q=lfl") === "list" && modeOf("?view=glossary&cat=ih") === "list"
    && modeOf("?view=glossary&exam=pse") === "list" && modeOf("?view=glossary&letter=A") === "list");
  check("모드: 옛 딥링크 term → 자세히(ko·en)", modeOf("?view=glossary&term=flash_point") === "detail" && modeOf("?view=glossary&term=echa", "en") === "detail"
    && E.every(e => modeOf(W.glossaryHref(e.key)) === "detail"));
  check("모드: 옛 딥링크 term+cat → 자세히, 목록으로 = 그 분류 목록", modeOf(W.glossaryHref("flash_point", "fire")) === "detail"
    && W.glScreenMode(W.glBackState(stOf(W.glossaryHref("flash_point", "fire"))), false) === "list"
    && W.glScreenMode(W.glBackState(stOf(W.glossaryHref("flash_point"))), false) === "home");
  check("모드: 없는 용어 → 처음 화면(찾지 못함 줄)", modeOf("?view=glossary&term=no_such_term") === "home" && modeOf("?view=glossary&term=no_such_term&cat=ih") === "list");
  const full = { term: "lfl", cat: "fire", exam: "pse", letter: "ㄱ", q: "하한 계" };
  check("상태 → 주소 → 상태 그대로", W.glSameState(stOf(W.glossaryStateHref(full)), full), W.glossaryStateHref(full));
  check("주소 만들기 칸 순서", W.glossaryStateHref({ q: "a", term: "lfl", cat: "fire" }) === "?view=glossary&term=lfl&cat=fire&q=a");
  const leave1 = W.glossaryUrlWith("http://t/c?view=glossary&q=x&exam=hm&letter=A&lang=en", null);
  const leave2 = W.glossaryUrlWith("http://t/c?view=search&q=x&term=y", null);
  check("떠날 때: 용어사전 칸(q 포함) 지움, 다른 화면의 q 는 둠", leave1 === "http://t/c?lang=en" && leave2 === "http://t/c?view=search&q=x", `${leave1} | ${leave2}`);
  const H = W.glHomeState();
  check("기록: 찾는 말만 바뀌면 바꾸기, 모드·거르기·용어가 바뀌면 새 기록",
    !W.glNavPush({ ...H, q: "a" }, { ...H, q: "ab" }) && W.glNavPush(H, { ...H, q: "a" }) && W.glNavPush({ ...H, q: "a" }, H)
    && W.glNavPush(H, { ...H, cat: "ih" }) && W.glNavPush({ ...H, cat: "ih" }, { ...H, cat: "ih", term: "twa" })
    && !W.glNavPush({ ...H, cat: "ih", q: "t" }, { ...H, cat: "ih", q: "" }));
  const saved = { [W.glListKey({ ...H, cat: "ih" })]: 820 };
  const sp1 = W.glScrollPlan({ ...H, cat: "ih" }, { ...H, cat: "ih", term: "twa" }, saved);
  const sp2 = W.glScrollPlan({ ...H, cat: "ih", term: "twa" }, { ...H, cat: "ih" }, saved);
  const sp3 = W.glScrollPlan({ ...H, term: "twa" }, H, saved);
  check("스크롤 계획: 용어로 = 맨 위·제목 초점, 돌아오면 저장 위치·그 줄 초점, 처음↔목록 = 맨 위, 치기 = 그대로",
    sp1.y === 0 && sp1.focus === "head" && sp2.y === 820 && sp2.row === "twa" && sp3.y === 0
    && W.glScrollPlan(H, { ...H, cat: "ih" }, saved).y === 0 && W.glScrollPlan({ ...H, q: "a" }, { ...H, q: "ab" }, saved) === null,
    JSON.stringify([sp1, sp2, sp3]));

  const rank = W.usRankDocs;
  const lr = W.glListResults(E, { ...H, q: "인화점" }, rank);
  check("목록: 찾는 말 순위(인화점 → flash_point 첫 줄)", lr[0] && lr[0].key === "flash_point");
  check("목록: 분류·시험·글자 거르기 + 찾는 말", W.glListResults(E, { ...H, cat: "hazmat", q: "지정수량" }, rank).every(e => e.cat === "hazmat")
    && W.glListResults(E, { ...H, cat: "ih" }, rank).length === byCat.ih
    && W.glListResults(E, { ...H, letter: "ㅇ" }, rank).length === counts["ㅇ"]
    && W.glListResults(E, { ...H, exam: "hm", cat: "hazmat" }, rank).every(e => e.exams.includes("hm") && e.cat === "hazmat"));
  check("나눠 보이기: 목록이 바뀌면 처음 수, 같은 목록은 늘린 수, 끝을 넘지 않음",
    W.glPageLimit(null, "a", 40) === 40 && W.glPageLimit({ key: "a", n: 80 }, "a", 40) === 80 && W.glPageLimit({ key: "a", n: 80 }, "b", 40) === 40
    && W.glPageNext(40, 40, 893) === 80 && W.glPageNext(880, 40, 893) === 893 && W.glPageNext(40, 40, 10) === 40);

  const pop = W.glPicks(E, W.GLOSSARY_POPULAR_KEYS);
  const popEn = WE.glPicks(WE.GLOSSARY_ENTRIES, WE.GLOSSARY_POPULAR_KEYS);
  check("자주 찾는 용어: 자료의 key 가 모두 용어사전에 있음(ko·en)", pop.length === W.GLOSSARY_POPULAR_KEYS.length && popEn.length === pop.length,
    short(W.GLOSSARY_POPULAR_KEYS.filter(k => !W.glFind(E, k))));
  check("고르기: 없는 key 는 빠지고 겹치면 한 번", W.glPicks(E, ["psm", "no_such", "psm", "lfl"]).map(e => e.key).join() === "psm,lfl");
  check("EN 자주 찾는 용어 이름에 한글 없음", popEn.every(e => !HANGUL.test(e.shown.term)), short(popEn.filter(e => HANGUL.test(e.shown.term)).map(e => e.key)));
  const tiles = W.glCatTiles(E, W.GLOSSARY_CAT_ORDER, 3);
  check("분류 타일: 모든 분류, 수 합 = 전체, 예시 3개는 그 분류", tiles.length === W.GLOSSARY_CAT_ORDER.length
    && tiles.reduce((a, t) => a + t.count, 0) === E.length && tiles.every(t => t.samples.length === Math.min(3, t.count) && t.samples.every(e => e.cat === t.k)));

  const calcKeyOf = (d) => d.key;
  const withCalc = E.filter(e => e.calc);
  const firstOk = withCalc.every(e => { const c = W.glCalcsForTerm(e, W.CALC_REGISTRY, 2); return c.length >= 1 && c[0].key === e.calc; });
  check("계산식: 항목의 calc 가 첫 계산기", firstOk, short(withCalc.filter(e => (W.glCalcsForTerm(e, W.CALC_REGISTRY, 2)[0] || {}).key !== e.calc).map(e => e.key)));
  const allUse = E.every(e => W.glCalcsForTerm(e, W.CALC_REGISTRY).every(d => d.key === e.calc || W.glCalcTermKeys(d).includes(e.key)));
  const multi = E.filter(e => W.glCalcsForTerm(e, W.CALC_REGISTRY).length >= 3);
  check("계산식: 나머지는 그 용어를 쓰는 계산기, 최대 수·겹침 없음", allUse && multi.length > 0
    && multi.every(e => W.glCalcsForTerm(e, W.CALC_REGISTRY, 2).length === 2)
    && E.every(e => { const ks = W.glCalcsForTerm(e, W.CALC_REGISTRY).map(calcKeyOf); return new Set(ks).size === ks.length; }), `여럿 쓰는 용어 ${multi.length}개`);
  check("계산식: 계산기 없는 용어는 빈 목록", W.glCalcsForTerm(W.glFind(E, "psm"), W.CALC_REGISTRY, 2).length === 0 && W.glCalcsForTerm(null, W.CALC_REGISTRY).length === 0);
  const lflCalcs = W.glCalcsForTerm(W.glFind(E, "lfl"), W.CALC_REGISTRY, 2);
  check("계산식: 정의의 formula 줄이 있음(lfl)", lflCalcs.length > 0 && lflCalcs.every(d => W.glFormulaLines(d, 6).lines.length > 0), lflCalcs.map(calcKeyOf).join());
  const fl = W.glFormulaLines({ formula: ["a", "", "b", "c"] }, 2);
  check("식 줄 자르기", fl.lines.join() === "a,b" && fl.more === true && W.glFormulaLines({}, 3).lines.length === 0);
  const enCalcHangul = WE.GLOSSARY_ENTRIES.flatMap(e => WE.glCalcsForTerm(e, WE.CALC_REGISTRY, 2))
    .filter(d => HANGUL.test(d.title) || (d.formula || []).some(f => HANGUL.test(f))).map(calcKeyOf);
  check("EN 계산식·계산기 이름에 한글 없음", enCalcHangul.length === 0, short([...new Set(enCalcHangul)]));

  const gp0 = W.glGuideParts(null);
  const gp1 = W.glGuideParts({ use: [" a ", "", 3, null], faq: [{ q: "q1", a: "a1" }, { q: "only q" }, null, { q: " ", a: "x" }], src: ["s", ""] });
  check("실무 안내 고르기: 없으면 비어 있음, 빈 글·짝 없는 질문 버림", gp0.empty && !gp0.use.length && !gp0.faq.length
    && gp1.use.join() === "a" && gp1.faq.length === 1 && gp1.faq[0].q === "q1" && gp1.src.join() === "s" && !gp1.empty
    && W.glGuideParts({ src: ["x"] }).empty);
  const guided = E.filter(e => !W.glGuideParts(W.glossaryGuide(e.key, "ko")).empty).length;
  const guidedEn = WE.GLOSSARY_ENTRIES.filter(e => !WE.glGuideParts(WE.glossaryGuide(e.key, "en")).empty).length;
  const strayGuide = W.GLOSSARY_GUIDE_FILES.flatMap(f => [...Object.keys(f.ko || {}), ...Object.keys(f.en || {})]).filter(k => !W.glFind(E, k));
  console.log(`  실무 안내: ko ${guided}개 · en ${guidedEn}개 용어${strayGuide.length ? ` · 용어사전에 없는 key ${short([...new Set(strayGuide)])}` : ""}`);
  check("실무 안내: 모든 용어에서 읽기 오류 없음", E.every(e => { try { W.glGuideParts(W.glossaryGuide(e.key, "ko")); W.glGuideParts(W.glossaryGuide(e.key, "en")); return true; } catch (x) { return false; } }));

  const fp = W.glFind(E, "flash_point");
  const fpSee = W.glSeeEntries(E, fp);
  const same = W.glSameCat(E, fp, 8, fpSee.map(e => e.key));
  check("같은 분류: 그 분류·자신과 관련 용어 빼고·8개·겹침 없음", same.length === 8 && same.every(e => e.cat === fp.cat && e.key !== fp.key && !fp.see.includes(e.key))
    && new Set(same.map(e => e.key)).size === 8);
  const lastHz = W.glFilter(E, { cat: "control" }).slice(-1)[0];
  check("같은 분류: 끝 항목은 처음으로 돌아감", W.glSameCat(E, lastHz, 3).length === 3 && W.glSameCat(E, null, 3).length === 0);
  check("관련 용어: 자료의 see 순서, 없는 key 빠짐", fpSee.map(e => e.key).join() === fp.see.filter(k => W.glFind(E, k)).join());
  check("다른 언어 이름: ko 화면 = 영어 이름, en 화면 = 한국어 이름, 같으면 빈칸",
    W.glOtherName(fp, "ko") === fp.en.term && WE.glOtherName(WE.glFind(WE.GLOSSARY_ENTRIES, "flash_point"), "en") === fp.ko.term
    && W.glOtherName(W.glFind(E, "echa"), "ko") === "");
  const al = W.glAliases(W.glFind(E, "psm"), "ko");
  const alEn = WE.glAliases(WE.glFind(WE.GLOSSARY_ENTRIES, "psm"), "en");
  check("다른 이름: 이름과 같은 것·겹침 빼고, en 화면은 영어 쪽만", al.length > 0 && new Set(al).size === al.length
    && !al.includes(W.glFind(E, "psm").shown.term) && alEn.every(a => !HANGUL.test(a)), `${al.join(" | ")} // ${alEn.join(" | ")}`);

  const failed = results.filter(x => !x).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
}

main();
