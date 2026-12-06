// 접속 나라 쿠키(chemip-geo)가 없을 때의 대비(2026-12-06). 운영(chemip.org)에서는 Worker 가 HTML 답마다 쿠키를 붙이므로
// 거의 쓰이지 않는다 — Worker 를 거치지 않은 주소(pages.dev 등)나 쿠키가 막 생긴 경우용.
// lang.jsx 가 CHEMIP_LANG_INFO.traceWanted(로봇 아님·한국어 브라우저 아님·직접 고른 값 없음·?lang= 없음·나라 모름)를 정하면
// /cdn-cgi/trace 를 한 번(GEO_LANG.traceTimeoutMs 안에) 묻고, 알아낸 나라를 chemip-geo 쿠키로 적어 다음 페이지부터는 동기로 읽힌다.
// 문구는 첫 그림 때 이미 고정되므로(langPick) 지금 화면을 영어로 바꾸려면 다시 여는 수밖에 없다 — 그래서 아래를 모두 만족할 때만
// 같은 주소로 한 번 location.replace 한다: 답이 제한 시간 안에 왔고, 그 사이 방문자가 누르거나 치거나 굴리지 않았고,
// 이번 탭에서 아직 한 적 없고(sessionStorage), 적은 쿠키가 실제로 읽힌다(쿠키가 막혔으면 다시 열어도 또 모르므로 고리 방지).
// 주소·canonical·hreflang 은 건드리지 않고, 자동 영어는 직접 고른 것으로 저장하지 않는다.

const LANG_GEO_TRACE_ONCE_KEY = "chemip-geo-trace-reload";

function langGeoTraceStart() {
  if (!CHEMIP_LANG_INFO.traceWanted || typeof fetch !== "function" || typeof document === "undefined") return;
  if (!/^https?:$/.test(location.protocol)) return;
  let tried = null;
  try { tried = sessionStorage.getItem(LANG_GEO_TRACE_ONCE_KEY); } catch { return; }
  if (tried) return;

  let touched = false;
  const onTouch = () => { touched = true; };
  const events = ["pointerdown", "keydown", "wheel", "touchstart"];
  events.forEach(e => addEventListener(e, onTouch, { capture: true, once: true, passive: true }));
  const stop = () => events.forEach(e => removeEventListener(e, onTouch, { capture: true }));
  const ctrl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, GEO_LANG.traceTimeoutMs);
  const started = Date.now();

  fetch(GEO_LANG.trace, { cache: "no-store", credentials: "omit", signal: ctrl ? ctrl.signal : undefined })
    .then(r => (r.ok ? r.text() : ""))
    .then(text => {
      const cc = geoLangCountryFromTrace(text);
      if (!cc) return;
      document.cookie = geoLangGeoCookie(cc, location.protocol === "https:");
      const late = Date.now() - started > GEO_LANG.traceTimeoutMs;
      if (late || touched || geoLangCountryFromCookie(document.cookie) !== cc) return;
      if (geoAutoLang({ country: cc, uaIsBot: false, browserLangs: [], explicitChoice: "" }) !== "en") return;
      sessionStorage.setItem(LANG_GEO_TRACE_ONCE_KEY, "1");
      location.replace(location.href);
    })
    .catch(() => {})
    .then(() => { clearTimeout(timer); stop(); });
}

try { langGeoTraceStart(); } catch (e) {}

Object.assign(window, { langGeoTraceStart });
