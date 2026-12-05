// RDKit.js(2026.09.3, BSD-3, vendor/rdkit/) 불러오기와 구조 계산 — 구조식 검색 화면(struct_view.jsx)만 쓴다. React 없음.
// 불러오기: 그 화면을 열 때만(7.5 MB wasm). 주소는 같은 출처 /chemip/vendor/rdkit/(chemipAsset) — 운영에서 chemip.org 가
// Pages 의 vendor 를 그대로 내준다. 지문 설정은 내보내기(scripts/static_export/structures.mjs FP)와 같아야 한다.
// 그린 구조는 브라우저 안에서만 계산하고 서버로 보내지 않는다.

const STRUCT_ENGINE = { rd: null, promise: null };
const STRUCT_FP_OPTS = { morgan: JSON.stringify({ radius: 2, nBits: 2048 }), pattern: JSON.stringify({ nBits: 2048 }) };
const STRUCT_SVG_OPTS = { width: 200, height: 160, padding: 0.08, bondLineWidth: 1.5, clearBackground: false };
const STRUCT_SUB_CHUNK = 150;     // 부분 구조 확인을 이만큼씩 나눠 화면이 멈추지 않게 한다

function structLoadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => reject(new Error(`load failed: ${src}`));
    document.head.appendChild(s);
  });
}

function structEngineLoad() {
  const st = STRUCT_ENGINE;
  if (st.rd) return Promise.resolve(st.rd);
  if (!st.promise) {
    const base = chemipAsset("vendor/rdkit/");
    st.promise = (typeof window.initRDKitModule === "function" ? Promise.resolve() : structLoadScript(`${base}RDKit_minimal.js`))
      .then(() => window.initRDKitModule({ locateFile: (f) => `${base}${f}` }))
      .then((rd) => { st.rd = rd; return rd; })
      .catch((e) => { st.promise = null; throw e; });
  }
  return st.promise;
}

// SMILES 또는 Molfile → { smiles, morgan, pattern, inchikey } (읽지 못하면 null). 분자 객체는 바로 놓는다.
// Molfile 은 다듬지 않는다 — 첫 줄(제목)이 빈 줄이라 trim 하면 줄 순서가 밀려 읽지 못한다(2026-12-05 확인).
function structIsMolfile(text) {
  return /M\s+END/.test(String(text || ""));
}

function structQuery(rd, text) {
  const raw = String(text || "");
  const t = structIsMolfile(raw) ? raw : raw.trim();
  if (!rd || !t) return null;
  let mol = null;
  try {
    mol = rd.get_mol(t);
    if (!mol || !mol.is_valid() || mol.get_num_atoms() === 0) return null;
    let inchikey = "";
    try { inchikey = rd.get_inchikey_for_inchi(mol.get_inchi()); } catch (e) { inchikey = ""; }
    return {
      input: t,
      molfile: structIsMolfile(t),
      smiles: mol.get_smiles(),
      molblock: mol.get_molblock(),
      morgan: structBitsFromBytes(mol.get_morgan_fp_as_uint8array(STRUCT_FP_OPTS.morgan)),
      pattern: structBitsFromBytes(mol.get_pattern_fp_as_uint8array(STRUCT_FP_OPTS.pattern)),
      inchikey,
    };
  } catch (e) {
    return null;
  } finally {
    if (mol) mol.delete();
  }
}

// 부분 구조 질의 분자(2026-12-05 확인):
// - 넣은 SMILES 는 SMARTS 로 읽는다(get_qmol). 보통 분자로 읽으면 "[N+](=O)[O-]" 같은 조각의 N 이 라디칼이 되어 라디칼만 맞는다.
// - 그림판 Molfile 은 get_qmol 이 읽지 못하므로(SMARTS 전용) 보통 분자로 읽는다(get_mol, 수소는 따지지 않는다).
// - SMARTS 로 못 읽으면 보통 분자로.
function structSubQueryMol(rd, query) {
  if (!query.molfile) {
    try { const q = rd.get_qmol(query.input); if (q && q.is_valid()) return q; if (q) q.delete(); } catch (e) { /* 아래로 */ }
  }
  return rd.get_mol(query.molfile ? query.input : query.smiles);
}

// 부분 구조: pattern 지문으로 거른 뒤 RDKit 으로 실제 일치를 본다. onProgress(done, todo) 로 진행을 알린다.
// 돌려주는 값: { total, hits: [{ row, atoms }] } — atoms = 일치한 원자 번호(그림에서 강조).
async function structSubstructSearch(rd, query, rows, patRows, { top = STRUCT_TOP, isCancelled, onProgress } = {}) {
  let qmol = null;
  try {
    qmol = structSubQueryMol(rd, query);
    if (!qmol || !qmol.is_valid()) return { total: 0, hits: [] };
    const cands = rows.filter((r) => structContainsBits(query.pattern, structDecodeBits(patRows[r.i] || "")));
    const hits = [];
    for (let k = 0; k < cands.length; k += STRUCT_SUB_CHUNK) {
      if (isCancelled && isCancelled()) return null;
      for (const r of cands.slice(k, k + STRUCT_SUB_CHUNK)) {
        let mol = null;
        try {
          mol = rd.get_mol(r.smiles);
          const m = mol && mol.is_valid() ? JSON.parse(mol.get_substruct_match(qmol) || "{}") : {};
          if (m.atoms && m.atoms.length) hits.push({ row: r, atoms: m.atoms, bonds: m.bonds || [] });
        } catch (e) { /* 읽지 못한 행은 건너뛴다 */ } finally { if (mol) mol.delete(); }
      }
      if (onProgress) onProgress(Math.min(k + STRUCT_SUB_CHUNK, cands.length), cands.length);
      await new Promise((res) => setTimeout(res, 0));
    }
    // 작은 분자(그린 구조에 가까운 것) 먼저 — 전부 모은 뒤 줄 세워 앞 top 건
    hits.sort((x, y) => x.row.smiles.length - y.row.smiles.length || String(x.row.cas).localeCompare(String(y.row.cas)));
    return { total: hits.length, hits: hits.slice(0, top) };
  } finally {
    if (qmol) qmol.delete();
  }
}

// 결과 칸 그림(SVG 글). highlight = { atoms, bonds } 면 그 부분을 칠한다.
function structSvg(rd, smiles, highlight) {
  let mol = null;
  try {
    mol = rd.get_mol(smiles);
    if (!mol || !mol.is_valid()) return "";
    const opts = { ...STRUCT_SVG_OPTS, ...(highlight && highlight.atoms ? { atoms: highlight.atoms, bonds: highlight.bonds || [] } : {}) };
    return mol.get_svg_with_highlights(JSON.stringify(opts));
  } catch (e) {
    return "";
  } finally {
    if (mol) mol.delete();
  }
}

Object.assign(window, { structEngineLoad, structIsMolfile, structQuery, structSubstructSearch, structSvg });
