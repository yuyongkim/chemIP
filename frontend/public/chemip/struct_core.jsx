// 구조식 검색 순수 함수 — React·fetch·RDKit 없음. 목록 모양: CONTRACT.md "g/struct_index.json"(structures.mjs 가 만든다).
// - structDecodeBits: 지문 글("AbC…", 켜진 비트 번호 두 글자씩) → 정렬된 번호 배열
// - structBitsFromBytes: RDKit 이 준 지문(Uint8Array, 비트 0 = 첫 바이트 낮은 비트) → 같은 번호 배열
// - structTanimoto: 두 번호 배열의 Tanimoto(교집합 / 합집합)
// - structContainsBits: 질의 pattern 비트가 모두 후보에 있는가(부분 구조 거르개 — 통과해도 실제 일치는 RDKit 으로 다시 본다)
// - structRows: 목록 → [{ i, cas, link, ko, en, smiles, ikey, fp }]
// - structRankSimilar / structExactHits: 결과 고르기·순서
// - structSubstanceHref·structPubchemHref·structViewHref: 주소

const STRUCT_FP_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const STRUCT_FP_INDEX = (() => { const m = {}; for (let i = 0; i < STRUCT_FP_ALPHABET.length; i++) m[STRUCT_FP_ALPHABET[i]] = i; return m; })();
const STRUCT_TOP = 60;            // 결과 최대 건수
const STRUCT_SIM_DEFAULT = 0.35;  // 비슷한 구조 최소 유사도 기본값
const STRUCT_SIM_STEPS = [0.2, 0.35, 0.5, 0.7];
const STRUCT_MODES = ["similar", "substructure", "exact"];

function structDecodeBits(s) {
  const str = String(s || "");
  const out = new Array(str.length >> 1);
  for (let i = 0, j = 0; i + 1 < str.length; i += 2, j++) out[j] = (STRUCT_FP_INDEX[str[i]] << 6) | STRUCT_FP_INDEX[str[i + 1]];
  return out.sort((a, b) => a - b);
}

function structBitsFromBytes(bytes) {
  const out = [];
  for (let i = 0; i < (bytes ? bytes.length : 0); i++) {
    const b = bytes[i];
    if (!b) continue;
    for (let k = 0; k < 8; k++) if (b & (1 << k)) out.push(i * 8 + k);
  }
  return out;
}

// 정렬된 두 배열 — 합쳐 가며 겹친 수를 센다
function structTanimoto(a, b) {
  if (!a.length && !b.length) return 0;
  let i = 0, j = 0, both = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { both++; i++; j++; } else if (a[i] < b[j]) i++; else j++;
  }
  return both / (a.length + b.length - both);
}

function structContainsBits(query, cand) {
  let j = 0;
  for (let i = 0; i < query.length; i++) {
    while (j < cand.length && cand[j] < query[i]) j++;
    if (j >= cand.length || cand[j] !== query[i]) return false;
    j++;
  }
  return true;
}

// 목록 파일 → 행 객체(지문은 처음 쓸 때 푼다)
function structRows(index) {
  const f = (index && index.fields) || [];
  const at = (k) => f.indexOf(k);
  const c = { cas: at("CAS"), link: at("link"), ko: at("name_ko"), en: at("name_en"), smiles: at("smiles"), ikey: at("inchikey"), fp: at("morgan") };
  return ((index && index.rows) || []).map((r, i) => ({
    i, cas: r[c.cas], link: r[c.link] || r[c.cas], ko: r[c.ko] || "", en: r[c.en] || "", smiles: r[c.smiles] || "", ikey: r[c.ikey] || "", fpText: r[c.fp] || "",
  }));
}

function structRowFp(row) {
  if (!row.fp) row.fp = structDecodeBits(row.fpText);
  return row.fp;
}

// 비슷한 구조: 유사도 ≥ min 인 행을 높은 순으로, 같으면 CAS 순
function structRankSimilar(queryBits, rows, { min = STRUCT_SIM_DEFAULT, top = STRUCT_TOP } = {}) {
  const hits = [];
  for (const r of rows) {
    const sim = structTanimoto(queryBits, structRowFp(r));
    if (sim >= min) hits.push({ row: r, sim });
  }
  hits.sort((x, y) => y.sim - x.sim || String(x.row.cas).localeCompare(String(y.row.cas)));
  return { total: hits.length, hits: hits.slice(0, top) };
}

// 같은 물질: InChIKey 전체가 같으면 exact, 앞 14자(골격)만 같으면 stereo(입체·동위만 다름)
function structExactHits(inchikey, rows, top = STRUCT_TOP) {
  const key = String(inchikey || "").toUpperCase();
  if (!key) return { total: 0, hits: [] };
  const skel = key.slice(0, 14);
  const hits = [];
  for (const r of rows) {
    const k = String(r.ikey || "").toUpperCase();
    if (!k) continue;
    if (k === key) hits.push({ row: r, kind: "exact" });
    else if (k.slice(0, 14) === skel) hits.push({ row: r, kind: "stereo" });
  }
  hits.sort((x, y) => (x.kind === y.kind ? String(x.row.cas).localeCompare(String(y.row.cas)) : x.kind === "exact" ? -1 : 1));
  return { total: hits.length, hits: hits.slice(0, top) };
}

function structRowName(row, lang) {
  return (lang === "en" ? row.en || row.ko : row.ko || row.en) || row.cas;
}

function structSubstanceHref(row) {
  return `?${new URLSearchParams({ view: "product", pv: "chemical", chem: row.link || row.cas }).toString()}`;
}

function structViewHref(smiles, mode) {
  const p = { view: "struct" };
  if (smiles) p.smiles = smiles;
  if (mode && mode !== STRUCT_MODES[0]) p.mode = mode;
  return `?${new URLSearchParams(p).toString()}`;
}

function structPubchemHref(smiles) {
  return smiles ? `https://pubchem.ncbi.nlm.nih.gov/#query=${encodeURIComponent(smiles)}&input_type=smiles` : "";
}

// 주소 ?smiles=&mode= 읽기(화면을 처음 열 때)
function structReadLink(search) {
  try {
    const p = new URLSearchParams(search || "");
    const mode = STRUCT_MODES.includes(p.get("mode")) ? p.get("mode") : STRUCT_MODES[0];
    return { smiles: (p.get("smiles") || "").trim().slice(0, 2000), mode };
  } catch (e) {
    return { smiles: "", mode: STRUCT_MODES[0] };
  }
}

function structSvgDataUrl(svg) {
  return svg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` : "";
}

Object.assign(window, {
  STRUCT_FP_ALPHABET, STRUCT_TOP, STRUCT_SIM_DEFAULT, STRUCT_SIM_STEPS, STRUCT_MODES,
  structDecodeBits, structBitsFromBytes, structTanimoto, structContainsBits, structRows, structRowFp,
  structRankSimilar, structExactHits, structRowName, structSubstanceHref, structViewHref, structPubchemHref, structReadLink,
  structSvgDataUrl,
});
