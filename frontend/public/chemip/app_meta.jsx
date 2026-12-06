// 문서 제목·설명 — index.html 의 한국어 메타가 검색 노출 기본값이다. 영어 화면에서만 APP_LABELS.meta 로 바꾼다.
// 대표 주소(canonical·og:url): index.html 은 https://chemip.org/ 하나다(2026-11-29 /chemip → /). 서버가 보내는 HTML 은
// 언어와 관계없이 한국어이므로 ?lang=en 은 대표 주소로 삼지 않는다(영어 짝은 정적 영어 허브 /en/cas/, index.html 의
// hreflang). 용어사전 용어(?view=glossary&term=)에서만 그 주소 자신으로 바꾸고, 그때는 처음 화면용 hreflang 짝을 뗀다.
// 나머지 화면은 그대로 /.

// 대표 주소에 남기는 칸: 화면 key → 함께 남길 칸. lang 은 남기지 않는다.
const APP_INDEXABLE_VIEWS = { glossary: ["term"] };
const APP_OG_LOCALES = { ko: "ko_KR", en: "en_US" };

// 주소의 ?… → 대표 주소의 ?…(없으면 ""). 순수 함수.
function appCanonicalSearch(search) {
  const p = new URLSearchParams(search || "");
  const out = new URLSearchParams();
  const view = (p.get("view") || "").trim();
  const keep = APP_INDEXABLE_VIEWS[view];
  if (keep) {
    out.set("view", view);
    for (const k of keep) if ((p.get(k) || "").trim()) out.set(k, p.get(k).trim());
  }
  const s = out.toString();
  return s ? `?${s}` : "";
}

function appApplyCanonical(search, lang) {
  const link = document.querySelector('link[rel="canonical"]');
  if (!link) return;
  const base = link.getAttribute("href").split("?")[0];
  const href = base + appCanonicalSearch(search);
  link.setAttribute("href", href);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", href);
  // 처음 화면이 아닌 대표 주소(용어사전 용어)에는 처음 화면의 hreflang 짝이 맞지 않으므로 뗀다.
  if (href !== base) for (const alt of document.querySelectorAll('link[rel="alternate"][hreflang]')) alt.remove();
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale && APP_OG_LOCALES[lang]) ogLocale.setAttribute("content", APP_OG_LOCALES[lang]);
}

function appApplyDocumentMeta(meta) {
  try { appApplyCanonical(location.search, CHEMIP_LANG); } catch (e) {}
  if (!meta) return;
  if (meta.title) document.title = meta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc && meta.description) desc.setAttribute("content", meta.description);
}

Object.assign(window, { appApplyDocumentMeta, appCanonicalSearch, APP_INDEXABLE_VIEWS });
