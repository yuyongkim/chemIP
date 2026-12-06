// 물질 머리(시안 05) 순수 함수 — React·fetch 없음. 자료: 물질 상세 sections(MSDS), 물성 파일 f/<CAS>.json(useFacts).
// - chemHdrIds: 식별번호 칸(CAS·분자량·EC·UN, 값 있는 것만)
// - chemHdrHazards: MSDS 2항 H 문구(H 코드만, 화면 언어 글, 앞 max 개 + 남은 수)
// - chemHdrStructureSrc: PubChem CID → 구조식 그림 주소(CID 없으면 "")
// - chemHdrStructure: 물성 파일의 미리 그린 구조식(structure.svg, 2026-12-05) 먼저, 없으면 PubChem 그림 → { img, smiles, own }
// - chemHdrRegFlags: MSDS 15항·2항에서 찾은 규제 표시(regChips 그대로)
// - chemHdrTally: 집계 줄(2026-12-06 디자인 표준 4.7 #2) — 수출입 통제 자료 수입·수출(regCounts, 정적 페이지와 같은 정의) → 항목 [{ k, n, j, tab, anchor }]
// - chemHdrFactText: 사실문(4.7 #1) — 정적 물질 페이지 요약 문장(render.py _summary)과 같은 틀·같은 숫자(regCounts)
// - chemAskHref: "이 물질에 대해 질문 →" 주소(질문 화면이 등록돼 있고 CHEM_ASK.enabled 일 때만, 아니면 "")

const CHEM_HDR_H_MAX = 6;
const CHEM_HDR_STRUCT_URL = "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/PNG?image_size=300x300";

function chemHdrFirst(list) {
  return Array.isArray(list) && list.length ? String(list[0]) : "";
}

// [{ k, label, value, copy }]
function chemHdrIds(selected, facts, labels) {
  const L = labels;
  const ids = (facts && facts.ids) || {};
  const mwRow = (((facts && facts.props) || {}).molar_mass || [])[0];
  const mw = mwRow ? (mwRow.n != null ? factsFmtNum(mwRow.n) : factsValueText(mwRow)) : "";
  const un = chemHdrFirst(((facts && facts.transport) || []).map(t => t.un).filter(Boolean)) || chemHdrFirst(ids.un);
  return [
    { k: "cas", label: L.cas, value: (selected && selected.cas_no) || "", copy: true },
    { k: "mw", label: L.mw, value: mw },
    { k: "ec", label: L.ec, value: chemHdrFirst(ids.ec) },
    { k: "un", label: L.un, value: un },
  ].filter(x => x.value);
}

// KOSHA 문구 틀에 남은 작성 안내 괄호를 뗀다: "장기(영향을 받는 것으로 알려진 모든 장기를 명시한다.)에 손상" → "장기에 손상"
// 괄호 안에 괄호가 한 겹 더 있어도 뗀다("(특정표적장기독성(반복노출)을 일으키는 노출 경로를 기재. 단, … 한한다.)")
const CHEM_HDR_NOTE_RE = /\s*\((?:[^()]|\([^()]*\))*?(?:명시한다|기재한다|기재\.|한한다|명시\.)(?:[^()]|\([^()]*\))*\)/g;
function chemHdrCleanText(t) {
  let s = String(t || "");
  for (let i = 0; i < 3; i += 1) {
    const next = s.replace(CHEM_HDR_NOTE_RE, "");
    if (next === s) break;
    s = next;
  }
  return s.replace(/\s{2,}/g, " ").trim();
}

// MSDS 2항의 H 문구(코드가 H 로 시작하는 것만, 같은 코드는 ghsParseStatements 가 이미 한 번씩)
function chemHdrHCodes(g) {
  return ((g && g.hazards) || []).filter(h => /^H\d/.test(h.code));
}

// ghsSection2 결과 → { shown: [{ code, text }], more }. 영어 화면은 GHS 문구표(phrases)를 먼저, 한국어 화면은 MSDS 글을 먼저.
function chemHdrHazards(g, phrases, lang, max = CHEM_HDR_H_MAX) {
  const all = chemHdrHCodes(g);
  const text = (h) => {
    const table = ghsPhraseFor(h.code, lang, phrases).text;
    return chemHdrCleanText(lang === "en" ? (table || h.text) : (h.text || table));
  };
  const shown = all.slice(0, max).map(h => ({ code: h.code, text: text(h) }));
  return { shown, more: Math.max(0, all.length - shown.length) };
}

function chemHdrStructureSrc(facts) {
  const cid = chemHdrFirst(((facts && facts.ids) || {}).pubchem_cid);
  return /^\d+$/.test(cid) ? CHEM_HDR_STRUCT_URL.replace("{cid}", cid) : "";
}

// own = ChemIP 가 RDKit 으로 그린 그림(SVG data 주소)인가. smiles 가 있으면 구조식 검색 링크를 단다.
function chemHdrStructure(facts) {
  const st = (facts && facts.structure) || {};
  const svg = st.svg ? structSvgDataUrl(st.svg) : "";
  return { img: svg || chemHdrStructureSrc(facts), smiles: st.smiles || "", own: !!svg };
}

function chemHdrRegFlags(sections) {
  const rows = (n) => parseSectionRows((sections || []).find(s => s.section_seq === n));
  return regChips([rows(15), rows(2)]);
}

// 집계 줄 항목. 숫자 정의는 regCounts(reg_counts.jsx) — 정적 물질 페이지 요약과 같은 정의다
// (의무 = 수입·수출 합에서 공통 의무 뺌, 해외 = 상대국 법령 목록 두 방향 합에서 재고 목록 뺌).
// imp·exp: 수출입 통제 응답(상대국 없음, 수입·수출). 자료원이 아직 준비되지 않은 항목(sources_status)은 뺀다(0 으로 보이면 "없음"으로 읽힌다).
// 의무·해외는 두 방향이 다 와야 그린다(한 방향만으로 세면 정적 페이지와 숫자가 달라진다).
// tab·anchor: 누르면 열 탭과 그 안의 절 id(TRADE_ANCHORS · 국가별 규제 #intl-regulation).
function chemHdrTally(imp, exp) {
  const ok = (d) => !!d && !d.error;
  if (!ok(imp) || typeof regCounts !== "function") return [];
  const both = ok(exp);
  const c = regCounts(imp, both ? exp : null);
  const A = typeof TRADE_ANCHORS !== "undefined" ? TRADE_ANCHORS : {};
  const ready = (g) => typeof tcSourceReady !== "function" || tcSourceReady(imp.sources_status, g);
  const out = [];
  if (ready("krLaw")) {
    out.push({ k: "laws", n: c.laws, tab: "trade", anchor: A.krLaw });
    out.push({ k: "lists", n: c.lists, tab: "trade", anchor: A.krLaw });
  }
  if (ready("permits")) out.push({ k: "permits", n: c.permits, tab: "trade", anchor: A.permits });
  if (both && ready("obligations")) out.push({ k: "oblig", n: c.obligations, tab: "trade", anchor: A.obligations });
  if (both && ready("intlLists")) out.push({ k: "foreign", n: c.foreign, j: c.juris, tab: "regulation", anchor: "intl-regulation" });
  out.push({ k: "hs", n: c.hs, tab: "trade", anchor: A.hs });
  return out;
}

// 틀 채우기: "{name}(CAS {cas})…" 의 {키} 를 values 값으로(없는 키는 그대로 둔다)
function chemHdrFill(tpl, values) {
  return String(tpl || "").replace(/\{(\w+)\}/g, (m, k) => (Object.prototype.hasOwnProperty.call(values, k) ? String(values[k]) : m));
}

// 사실문 한 문장(2026-12-06 디자인 표준 4.7 #1). 정적 물질 페이지 scripts/seo_pages/render.py _summary 와 같은 규칙:
// 0 이 아닌 항목만 잇고(국내 목록 → 인허가 → 의무 → 해외), 하나도 없으면 "확인되지 않았습니다" 문장, 통제 목록·MSDS 신호어 문장을 덧붙인다.
// c = regCounts(imp, exp)(두 방향 다 온 것), hz = { signal: 화면 언어 신호어("" 이면 그 문장 뺌), h: H 문구 수 },
// T = PRODUCT_LABELS.chem.hdr.fact(틀의 {키} 는 정적 labels.py 와 같은 이름).
function chemHdrFactText(name, cas, c, hz, T) {
  const n = { laws: c.laws, kr: c.lists, permits: c.permits, oblig: c.obligations, juris: c.juris, foreign: c.foreign };
  const clauses = [["kr", n.kr], ["permits", n.permits], ["oblig", n.oblig], ["foreign", n.foreign]]
    .filter(([, v]) => v).map(([k]) => chemHdrFill(T.cl[k], n)).join(T.join);
  let text = clauses ? chemHdrFill(T.summary, { name, cas, clauses }) : chemHdrFill(T.none, { name, cas });
  if (c.controlled) text += chemHdrFill(T.ctl, { n: c.controlled });
  if (hz && hz.signal) text += chemHdrFill(T.msds, { signal: hz.signal, h: hz.h });
  return text;
}

// 질문 화면 연결(2026-12-06). enabled 를 끄면 링크 자리는 남고 보이지 않는다. 화면이 등록돼 있지 않아도 보이지 않는다.
const CHEM_ASK = { enabled: true, view: "assistant" };
function chemAskHref(selected, name, screens) {
  const cas = (selected && selected.cas_no) || "";
  const has = (screens || []).some(v => v && v.k === CHEM_ASK.view);
  if (!CHEM_ASK.enabled || !has || !cas || typeof assistantHref !== "function") return "";
  return assistantHref({ cas, name });
}

Object.assign(window, {
  CHEM_HDR_H_MAX, chemHdrCleanText, chemHdrIds, chemHdrHCodes, chemHdrHazards, chemHdrStructureSrc, chemHdrStructure, chemHdrRegFlags,
  chemHdrTally, chemHdrFill, chemHdrFactText, CHEM_ASK, chemAskHref,
});
