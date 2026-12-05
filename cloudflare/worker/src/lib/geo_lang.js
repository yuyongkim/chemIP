// 첫 방문 언어 힌트: 사이트 HTML 답에 접속 나라 쿠키(chemip-geo=<ISO 2자리>)를 붙인다. 언어는 화면이 정한다 —
// 앱 lang.jsx·정적 페이지 geo_lang_switch.js 가 같은 규칙(frontend/public/chemip/geo_lang_core.jsx geoAutoLang)으로:
// ?lang=·직접 고른 값 → 로봇·한국어 브라우저면 그대로 → 나라가 KR 이 아니면 영어(앱은 영어로 그리고, 정적 한국어 페이지는 영어 짝으로 이동).
// 검색 로봇에는 붙이지 않는다(해외에서 긁는 로봇이 한국어 화면을 영어로 색인하지 않게).
// BOT_UA 와 GEO_COOKIE 는 geo_lang_core.jsx 의 GEO_LANG_BOT_UA·GEO_LANG.geoCookie 와 같아야 한다 — frontend/scripts/tests/test_geo_lang.cjs.
export const BOT_UA = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|lighthouse|headless|google-|googleother|google favicon|feedfetcher|mediapartners|apis-google|yeti|daum\/|whatsapp|pinterest/i;
export const GEO_COOKIE = "chemip-geo";

export function geoCookie(request) {
  const cc = String((request.cf && request.cf.country) || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return null;
  if (BOT_UA.test(request.headers.get("user-agent") || "")) return null;
  return `${GEO_COOKIE}=${cc}; Path=/; Max-Age=2592000; SameSite=Lax; Secure`;
}
