// 접속 나라로 첫 화면 언어를 정하는 규칙(순수 함수, 2026-12-06). 문서·저장소·네트워크를 건드리지 않는다.
// 쓰는 곳: 앱 lang.jsx(처음 그릴 때 동기로) · lang_geo_trace.jsx(쿠키가 없을 때 /cdn-cgi/trace)
//          · 정적 페이지 scripts/seo_pages/geo_lang_switch.js(layout.py 가 이 파일을 그대로 앞에 인라인한다).
// 정적 페이지에는 번역 없이 들어가므로 ES5 문법만 쓴다. 줄 전체 // 주석은 인라인할 때 빠진다(줄 끝 주석은 쓰지 않는다).
// 로봇 정규식·쿠키 이름은 Worker(cloudflare/worker/src/lib/geo_lang.js)에도 같은 값이 있다 — test_geo_lang.cjs 가 같은지 본다.
//
// 규칙(geoAutoLang): 직접 고른 언어가 있으면 자동 없음 → 로봇이면 없음 → 브라우저 언어 목록에 한국어가 있으면 없음
//   → 나라를 모르면 없음 → 나라가 KR 이면 없음 → 그 밖이면 "en". 결과 null = 아무것도 자동으로 하지 않는다(한국어 기본).
//   직접 고른 언어 자체를 적용하는 것은 부르는 쪽 몫이다(앱: lang.jsx, 정적 페이지: 자동 이동을 다시는 하지 않음).

var GEO_LANG = {
  home: "KR",
  geoCookie: "chemip-geo",
  choiceKey: "chemip-lang-choice",
  legacyKey: "chemip-lang",
  langs: ["ko", "en"],
  trace: "/cdn-cgi/trace",
  traceTimeoutMs: 1500,
  choiceMaxAge: 31536000,
  geoMaxAge: 2592000
};

// 검색 로봇·미리보기·측정 도구. Googlebot 은 미국 IP 로 긁으므로 여기 걸리면 한국어 그대로 둔다.
// google- 는 Google-InspectionTool·Google-PageRenderer·Google-Read-Aloud·Google-Site-Verification 등을 덮는다.
var GEO_LANG_BOT_UA = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|lighthouse|headless|google-|googleother|google favicon|feedfetcher|mediapartners|apis-google|yeti|daum\/|whatsapp|pinterest/i;

function geoLangIsBot(ua) {
  return GEO_LANG_BOT_UA.test(String(ua || ""));
}

function geoLangBrowserKo(langs) {
  var list = langs || [];
  for (var i = 0; i < list.length; i++) {
    if (/^ko(-|_|$)/i.test(String(list[i] || ""))) return true;
  }
  return false;
}

// 나라 코드가 쓸 만한가: ISO 2자리 대문자, Cloudflare 의 "모름"(XX)은 뺀다(T1 = Tor 는 숫자라 이미 빠진다).
function geoLangCountryKnown(cc) {
  return /^[A-Z]{2}$/.test(String(cc || "")) && cc !== "XX";
}

function geoLangCookieValue(cookieStr, name) {
  var parts = String(cookieStr || "").split(";");
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i].replace(/^\s+/, "");
    if (p.indexOf(name + "=") === 0) return p.slice(name.length + 1);
  }
  return "";
}

// Worker 가 붙인(또는 trace 로 알아낸 뒤 화면이 적은) 접속 나라. 없으면 "".
function geoLangCountryFromCookie(cookieStr) {
  var v = geoLangCookieValue(cookieStr, GEO_LANG.geoCookie);
  return /^[A-Z]{2}$/.test(v) ? v : "";
}

// /cdn-cgi/trace 답(줄마다 key=value)의 loc. 없으면 "".
function geoLangCountryFromTrace(text) {
  var m = /(?:^|\n)loc=([A-Z]{2})(?:\r?\n|$)/.exec(String(text || ""));
  return m ? m[1] : "";
}

function geoLangValid(lang) {
  return GEO_LANG.langs.indexOf(lang) >= 0;
}

// 방문자가 직접 고른 언어: localStorage 값 → 쿠키(정적 페이지·앱이 같은 이름으로 같이 적는다). 없으면 "".
function geoLangExplicit(stored, cookieStr) {
  if (geoLangValid(stored)) return stored;
  var c = geoLangCookieValue(cookieStr, GEO_LANG.choiceKey);
  return geoLangValid(c) ? c : "";
}

function geoLangCookieString(name, value, maxAge, secure) {
  return name + "=" + value + "; Path=/; Max-Age=" + maxAge + "; SameSite=Lax" + (secure ? "; Secure" : "");
}

function geoLangChoiceCookie(lang, secure) {
  return geoLangCookieString(GEO_LANG.choiceKey, lang, GEO_LANG.choiceMaxAge, secure);
}

function geoLangGeoCookie(cc, secure) {
  return geoLangCookieString(GEO_LANG.geoCookie, cc, GEO_LANG.geoMaxAge, secure);
}

// 입력 { country, uaIsBot, browserLangs, explicitChoice } → "en" | null
function geoAutoLang(input) {
  var o = input || {};
  if (geoLangValid(o.explicitChoice)) return null;
  if (o.uaIsBot) return null;
  if (geoLangBrowserKo(o.browserLangs)) return null;
  if (!geoLangCountryKnown(o.country)) return null;
  if (o.country === GEO_LANG.home) return null;
  return "en";
}

if (typeof window !== "undefined") {
  Object.assign(window, { GEO_LANG: GEO_LANG, GEO_LANG_BOT_UA: GEO_LANG_BOT_UA, geoAutoLang: geoAutoLang, geoLangIsBot: geoLangIsBot,
    geoLangBrowserKo: geoLangBrowserKo, geoLangCountryKnown: geoLangCountryKnown, geoLangCountryFromCookie: geoLangCountryFromCookie,
    geoLangCountryFromTrace: geoLangCountryFromTrace, geoLangExplicit: geoLangExplicit, geoLangChoiceCookie: geoLangChoiceCookie,
    geoLangGeoCookie: geoLangGeoCookie });
}
