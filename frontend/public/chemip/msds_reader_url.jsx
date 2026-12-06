// MSDS 16항목 보기 화면 주소(순수 함수)와 쪽 안 이동(msdsReaderJump — 목차·"맨 위로" 링크).
//   ?view=msds&chem=<chem_id 또는 CAS>        16항 전부를 한 쪽에(msds_reader_view.jsx, 등록은 app.jsx APP_SCREENS 한 줄)
//   …#msds-s05                                그 항목으로(항목 목차 링크, 처음 열 때도 자료가 그려지면 그 칸으로)

const MSDS_READER_VIEW = "msds";

function msdsReaderReadLink(search) {
  try {
    const p = new URLSearchParams(search || "");
    return { chem: (p.get("chem") || "").trim() };
  } catch (e) {
    return { chem: "" };
  }
}

function msdsReaderHref({ chem = "" } = {}) {
  const p = new URLSearchParams({ view: MSDS_READER_VIEW });
  if (chem) p.set("chem", chem);
  return `?${p.toString()}`;
}

// 돌아갈 물질 화면(MSDS 탭)
function msdsReaderSubstanceHref(chem) {
  const p = new URLSearchParams({ view: "product", pv: "chemical", chem: chem || "", tab: "msds" });
  return `?${p.toString()}`;
}

// 항목 칸 id(목차 링크의 #id) — 1 → "msds-s01"
function msdsReaderSectionId(n) {
  return `msds-s${String(n).padStart(2, "0")}`;
}

// 쪽 안 링크 주소. index.html 의 <base href> 때문에 "#id" 만 쓰면 /chemip/#id(다른 쪽)로 가므로 지금 주소의 ?… 를 붙인다(새 탭으로 열어도 같은 곳).
function msdsReaderAnchorHref(id, search = window.location.search) {
  return `${search}#${id}`;
}

// 쪽 안 링크를 누르면 다시 읽지 않고 그 칸으로 옮긴 뒤 주소의 #id 만 바꾼다(뒤로 가기 기록은 늘리지 않는다).
function msdsReaderJump(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ block: "start" });
  try { window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`); } catch (err) {}
}

Object.assign(window, { MSDS_READER_VIEW, msdsReaderReadLink, msdsReaderHref, msdsReaderSubstanceHref, msdsReaderSectionId, msdsReaderAnchorHref, msdsReaderJump });
