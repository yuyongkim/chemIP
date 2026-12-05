// 화면 언어(ko | en). 페이지를 열 때 한 번 정하고, 모든 *_labels.jsx 가 불러올 때 그 언어로 고정한다.
// 정하는 순서(chemipLangFromEnv): 주소 ?lang= → 방문자가 직접 고른 값 → 자동(접속 나라, geo_lang_core.jsx geoAutoLang) → ko.
//   직접 고른 값 = localStorage "chemip-lang-choice", 없으면 같은 이름의 쿠키(정적 페이지 언어 링크도 같은 곳에 적는다).
//   ?lang= 과 상단 "한 / EN" 은 직접 고른 것으로 저장한다. 자동으로 정한 영어는 저장하지 않는다(다음에 한국에서 열면 한국어).
//   자동: 로봇이 아니고, 브라우저 언어 목록에 한국어가 없고, 쿠키 chemip-geo(Worker geo_lang.js 가 HTML 답에 붙임)의 나라가
//   KR 이 아니면 en — 쿠키는 첫 그림 전에 동기로 읽히므로 한국어가 먼저 보였다 바뀌는 일이 없다.
//   쿠키가 없을 때만 lang_geo_trace.jsx 가 /cdn-cgi/trace 를 한 번 묻는다(CHEMIP_LANG_INFO.traceWanted).
//   2026-12-06 전의 "chemip-lang" 은 자동으로 정한 값까지 저장했으므로 직접 고른 것으로 보지 않고 지운다.
// 바꿀 때는 setChemipLang(l) — 저장하고 ?lang= 을 붙여 다시 연다(화면 코드는 언어 상태를 들고 있지 않는다).
// geo_lang_core.jsx 가 없으면(lang.jsx 만 읽는 노드 시험) 자동 판단 없이 위 순서대로 정한다.
//
// 문구 파일 규칙(LANG.md):
//   <이름>_labels.jsx      const <NAME>_KO = { ... }                       한국어(기준 모양)
//   <이름>_labels_en.jsx   const <NAME>_EN = { ... }                       같은 모양의 영어(빠진 키는 한국어로 남는다)
//                          const <NAME> = langPick(<NAME>_KO, <NAME>_EN);  화면이 읽는 이름은 그대로
//   한 줄짜리 문구는 tr("한국어", "English").

const CHEMIP_LANGS = ["ko", "en"];
const CHEMIP_LANG_CORE = typeof GEO_LANG !== "undefined" && typeof geoAutoLang === "function";
const CHEMIP_LANG_KEY = CHEMIP_LANG_CORE ? GEO_LANG.choiceKey : "chemip-lang-choice";

// 순수: 주소의 ?lang= · 직접 고른 값 · 자동 판단("en" | null) → 화면 언어
function chemipLangFromEnv(search, explicit, auto) {
  const q = new URLSearchParams(search || "").get("lang");
  if (CHEMIP_LANGS.includes(q)) return q;
  if (CHEMIP_LANGS.includes(explicit)) return explicit;
  return auto === "en" ? "en" : "ko";
}

function chemipLangStore(fn) {
  try { return fn(); } catch { return null; }
}

// 직접 고른 언어를 저장: localStorage + 쿠키(정적 페이지와 같은 이름, 경로 /)
function chemipSaveLangChoice(lang) {
  chemipLangStore(() => localStorage.setItem(CHEMIP_LANG_KEY, lang));
  if (CHEMIP_LANG_CORE && typeof document !== "undefined") {
    chemipLangStore(() => { document.cookie = geoLangChoiceCookie(lang, location.protocol === "https:"); });
  }
}

const CHEMIP_LANG_INFO = (() => {
  const hasDoc = typeof document !== "undefined";
  const cookie = hasDoc ? chemipLangStore(() => String(document.cookie || "")) || "" : "";
  const search = typeof location !== "undefined" ? location.search : "";
  const stored = chemipLangStore(() => localStorage.getItem(CHEMIP_LANG_KEY));
  const explicit = CHEMIP_LANG_CORE ? geoLangExplicit(stored, cookie) : (CHEMIP_LANGS.includes(stored) ? stored : "");
  const nav = typeof navigator !== "undefined" ? navigator : {};
  const browserLangs = nav.languages && nav.languages.length ? nav.languages : [nav.language];
  const country = CHEMIP_LANG_CORE ? geoLangCountryFromCookie(cookie) : "";
  const env = { country, uaIsBot: CHEMIP_LANG_CORE ? geoLangIsBot(nav.userAgent) : true, browserLangs, explicitChoice: explicit };
  const auto = CHEMIP_LANG_CORE ? geoAutoLang(env) : null;
  const q = new URLSearchParams(search || "").get("lang");
  const lang = chemipLangFromEnv(search, explicit, auto);
  if (CHEMIP_LANGS.includes(q) && q !== explicit) chemipSaveLangChoice(q);
  if (CHEMIP_LANG_CORE) chemipLangStore(() => localStorage.removeItem(GEO_LANG.legacyKey));
  if (hasDoc && document.documentElement) document.documentElement.lang = lang;
  // 나라 쿠키가 없고 나머지 조건은 자동 영어가 될 수 있을 때만 trace 를 묻는다(lang_geo_trace.jsx)
  const traceWanted = CHEMIP_LANG_CORE && lang === "ko" && !CHEMIP_LANGS.includes(q) && !country
    && geoAutoLang({ ...env, country: "US" }) === "en";
  return { lang, source: CHEMIP_LANGS.includes(q) ? "url" : explicit ? "choice" : auto ? "auto" : "default", traceWanted };
})();
const CHEMIP_LANG = CHEMIP_LANG_INFO.lang;

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

// 영어 값이 있으면 영어, 없으면 한국어. 객체는 키마다 내려가며 합치고, 배열·함수·글자는 통째로 바꾼다.
function langMerge(ko, en) {
  if (en === undefined || en === null) return ko;
  if (isPlainObject(ko) && isPlainObject(en)) {
    const out = { ...ko };
    for (const k of Object.keys(en)) out[k] = langMerge(ko[k], en[k]);
    return out;
  }
  return en;
}

function langPick(ko, en, lang = CHEMIP_LANG) {
  return lang === "en" ? langMerge(ko, en) : ko;
}

function tr(ko, en) {
  return CHEMIP_LANG === "en" && en != null ? en : ko;
}

function setChemipLang(lang) {
  if (!CHEMIP_LANGS.includes(lang)) return;
  chemipSaveLangChoice(lang);
  if (lang === CHEMIP_LANG) return;
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  location.assign(url.toString());
}

Object.assign(window, { CHEMIP_LANGS, CHEMIP_LANG, CHEMIP_LANG_INFO, chemipLangFromEnv, langMerge, langPick, tr, setChemipLang });
