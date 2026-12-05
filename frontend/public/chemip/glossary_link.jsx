// 용어사전 주소 — 링크 규약 docs/integration/LINK_CONTRACT_v6.md.
//   ?view=glossary                      처음 화면(분류 타일·첫 글자 색인)
//   &term=<key>                          용어 하나의 자세한 화면
//   &cat=<분류> &exam=<시험> &letter=<첫 글자> &q=<찾는 말>   목록 거르기(자세한 화면에서도 남겨 두어 "목록으로"가 그 목록으로 간다)
// 화면이 보이는 동안 주소를 지금 상태로 맞추고(공유·새로 고침·뒤로 가기), 다른 칸(lang 등)은 그대로 둔다.
// 칸 값이 맞는지(알려진 분류·시험·글자인지)는 glossary_screen_core.jsx glScreenState 가 본다.

const GLOSSARY_VIEW = "glossary";
// 주소 칸 순서(만드는 주소의 순서이기도 하다)
const GLOSSARY_LINK_FIELDS = ["term", "cat", "exam", "letter", "q"];
const GLOSSARY_Q_MAX = 100;

// 상태 → 주소 "?view=glossary&…"(빈 칸은 뺀다)
function glossaryStateHref(state) {
  const p = new URLSearchParams({ view: GLOSSARY_VIEW });
  for (const k of GLOSSARY_LINK_FIELDS) {
    const v = state && state[k];
    if (v) p.set(k, v);
  }
  return `?${p.toString()}`;
}

function glossaryHref(term, cat) {
  return glossaryStateHref({ term, cat });
}

// 주소 → { term, cat, exam, letter, q } (없으면 "")
function glossaryReadLink(search) {
  const p = new URLSearchParams(search || "");
  const clean = (v) => String(v || "").trim().toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 64);
  const letter = String(p.get("letter") || "").trim().charAt(0).toUpperCase();
  const q = String(p.get("q") || "").replace(/\s+/g, " ").trim().slice(0, GLOSSARY_Q_MAX);
  return { term: clean(p.get("term")), cat: clean(p.get("cat")), exam: clean(p.get("exam")), letter, q };
}

// state 가 null 이면 떠날 때: view(용어사전일 때만)·용어사전 칸을 지운다(q 는 다른 화면도 쓰므로 용어사전 주소일 때만).
function glossaryUrlWith(href, state) {
  const url = new URL(href);
  if (!state) {
    const mine = url.searchParams.get("view") === GLOSSARY_VIEW;
    if (mine) url.searchParams.delete("view");
    for (const k of GLOSSARY_LINK_FIELDS) if (k !== "q" || mine) url.searchParams.delete(k);
    return url.toString();
  }
  url.searchParams.set("view", GLOSSARY_VIEW);
  for (const k of GLOSSARY_LINK_FIELDS) {
    const v = state[k];
    if (v) url.searchParams.set(k, v); else url.searchParams.delete(k);
  }
  return url.toString();
}

function glossarySyncUrl(state) {
  try { history.replaceState(history.state, "", glossaryUrlWith(location.href, state)); } catch (e) {}
}

// 화면 안 이동: push 면 뒤로 가기로 돌아올 수 있게 새 기록, 아니면 지금 기록을 바꾼다(찾는 말을 칠 때).
const GLOSSARY_HISTORY_MARK = "chemipGlossary";
function glossaryGoUrl(state, push) {
  try {
    const url = glossaryUrlWith(location.href, state);
    if (push) history.pushState({ [GLOSSARY_HISTORY_MARK]: 1 }, "", url);
    else history.replaceState(history.state, "", url);
  } catch (e) {}
}

Object.assign(window, {
  GLOSSARY_VIEW, GLOSSARY_LINK_FIELDS, GLOSSARY_Q_MAX, GLOSSARY_HISTORY_MARK,
  glossaryStateHref, glossaryHref, glossaryReadLink, glossaryUrlWith, glossarySyncUrl, glossaryGoUrl,
});
