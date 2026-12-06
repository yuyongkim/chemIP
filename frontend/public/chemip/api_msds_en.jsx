// API · MSDS 문장 영어표(assets/msds/sentences_en.json, 정적 파일). 영어 화면에서만 한 번 받아 둔다.
// 형식: { v, generated, n, en: { "<KOSHA 원문 한 줄>": "<영어>" }, terms: [["<낱말>", "<영어>"], …](긴 것 먼저) } — 만든 방법은 assets/msds/README.md.
// 돌려주는 값: { sentences, terms }.
// 화면 컴포넌트는 fetch 하지 않고 useMsdsSentencesEn 만 쓴다(한국어 화면은 null).

const MSDS_SENTENCES_EN_URL = "assets/msds/sentences_en.json";
let msdsSentencesEnPromise = null;

function fetchMsdsSentencesEn() {
  if (!msdsSentencesEnPromise) {
    msdsSentencesEnPromise = fetch(chemipAsset(MSDS_SENTENCES_EN_URL))
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(j => ({ sentences: (j && j.en) || {}, terms: (j && j.terms) || [] }))
      .catch(e => { msdsSentencesEnPromise = null; throw e; });
  }
  return msdsSentencesEnPromise;
}

function useMsdsSentencesEn() {
  return useApi(() => (tr(false, true) ? fetchMsdsSentencesEn() : Promise.resolve(null)), []);
}

// 드문 줄(5종 미만) 영어표는 물질별로 나눠 둔다: assets/msds/tail/XX.json = { "<chem_id>": { "<원문 줄>": "<영어>" } }.
// XX = chem_id 의 FNV-1a 32비트 해시 하위 8비트 — scripts/msds_en/build_tail_shards.py 의 bucket() 과 같아야 한다.
const MSDS_TAIL_EN_DIR = "assets/msds/tail/";
const msdsTailEnCache = new Map();

function msdsTailBucket(chemId) {
  let h = 0x811c9dc5;
  for (const ch of String(chemId)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return (h & 255).toString(16).padStart(2, "0");
}

function fetchMsdsTailEn(chemId) {
  const key = msdsTailBucket(chemId);
  if (!msdsTailEnCache.has(key)) {
    msdsTailEnCache.set(key, fetch(chemipAsset(`${MSDS_TAIL_EN_DIR}${key}.json`))
      .then(r => (r.ok ? r.json() : {}))
      .catch(() => { msdsTailEnCache.delete(key); return {}; }));
  }
  return msdsTailEnCache.get(key).then(shard => shard[chemId] || {});
}

// 영어 화면: 공통 문장표 + 이 물질의 드문 줄 표를 합친 { sentences, terms }. 한국어 화면은 null.
function useMsdsEnTable(chemId) {
  return useApi(() => (tr(false, true)
    ? Promise.all([fetchMsdsSentencesEn(), chemId ? fetchMsdsTailEn(chemId) : Promise.resolve({})])
        .then(([base, tail]) => ({ sentences: { ...base.sentences, ...tail }, terms: base.terms }))
    : Promise.resolve(null)), [chemId]);
}

// MSDS 값 줄을 화면 언어로 옮길 때 쓰는 묶음(msdsItemValue 의 ref) — 영어 화면에서만 H/P 문구표·문장표를 받는다(한국어 화면은 자료 문구 그대로).
// MSDS 탭(product_msds.jsx)과 16항목 보기 화면(msds_reader_view.jsx)이 같이 쓴다.
function useMsdsTextRef(selected) {
  const phrases = useApi(() => (tr(false, true) ? fetchGhsPhrases() : Promise.resolve(null)), []).data;
  const enTable = useMsdsEnTable(selected ? selected.chem_id : "").data;
  return {
    phrases,
    sentences: enTable ? enTable.sentences : null,
    terms: enTable ? enTable.terms : null,
    nameEn: (selected && selected.name_en) || "",
  };
}

Object.assign(window, { MSDS_SENTENCES_EN_URL, fetchMsdsSentencesEn, useMsdsSentencesEn, msdsTailBucket, fetchMsdsTailEn, useMsdsEnTable, useMsdsTextRef });
