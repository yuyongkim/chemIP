// 구조식 검색 순수 함수(struct_core.jsx) 시험 — RDKit.js(vendor/rdkit, 브라우저와 같은 판)로 node 에서 지문을 만들어
// 내보내기(scripts/static_export/structures.mjs encodeBits)와 화면 풀기(structDecodeBits)가 같은 비트를 보는지,
// 유사도·같은 물질·부분 구조 거르개가 맞는지 본다. 내보낸 목록(E:\dev-cache\chemip-static\out\v1\g\struct_index.json)이
// 있으면 실제 목록으로 톨루엔 검색도 해 본다.
//
//   node frontend/scripts/tests/test_struct_core.cjs
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const CHEMIP = path.join(__dirname, "..", "..", "public", "chemip");
const RDKIT = path.join(CHEMIP, "vendor", "rdkit");
const INDEX = "E:/dev-cache/chemip-static/out/v1/g/struct_index.json";
const PAT = "E:/dev-cache/chemip-static/out/v1/g/struct_pat.json";
const BABEL_OPTIONS = { presets: ["react", "env"], plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"], targets: { browsers: undefined }, compact: false, comments: false };
const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));

function load() {
  const sandbox = { console, URLSearchParams, URL, setTimeout, location: { search: "", href: "http://t/" } };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of ["struct_core.jsx", "struct_engine.jsx"]) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return sandbox;
}

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}

const gz = (p) => { const b = fs.readFileSync(p); return JSON.parse((b[0] === 0x1f ? zlib.gunzipSync(b) : b).toString("utf8")); };

async function main() {
  const W = load();
  const { encodeBits, STRUCT_FP_ALPHABET } = await import("file:///" + path.join(__dirname, "..", "..", "..", "scripts", "static_export", "structures.mjs").replace(/\\/g, "/"));
  check("두 파일의 알파벳이 같음", STRUCT_FP_ALPHABET === W.STRUCT_FP_ALPHABET);
  const RD = await require(path.join(RDKIT, "RDKit_minimal.js"))({ locateFile: () => path.join(RDKIT, "RDKit_minimal.wasm") });
  const fp = (smi, kind = "morgan") => {
    const m = RD.get_mol(smi);
    const b = kind === "morgan" ? m.get_morgan_fp_as_uint8array(JSON.stringify({ radius: 2, nBits: 2048 })) : m.get_pattern_fp_as_uint8array(JSON.stringify({ nBits: 2048 }));
    m.delete();
    return b;
  };
  for (const smi of ["Cc1ccccc1", "OS(=O)(=O)O", "[OH-].[Na+]", "CC(C)(C)c1ccc(O)cc1"]) {
    const bytes = fp(smi);
    const a = W.structBitsFromBytes(bytes), b = W.structDecodeBits(encodeBits(bytes));
    check(`지문 글 ↔ 비트 같음: ${smi}`, a.length > 0 && JSON.stringify(a) === JSON.stringify(b), `${a.length} bits`);
  }
  const tol = W.structBitsFromBytes(fp("Cc1ccccc1")), xyl = W.structBitsFromBytes(fp("Cc1ccccc1C")), acid = W.structBitsFromBytes(fp("OS(=O)(=O)O"));
  check("자기 자신 유사도 1", W.structTanimoto(tol, tol) === 1);
  check("톨루엔–자일렌 > 톨루엔–황산", W.structTanimoto(tol, xyl) > W.structTanimoto(tol, acid) && W.structTanimoto(tol, acid) < 0.1,
    `${W.structTanimoto(tol, xyl).toFixed(2)} / ${W.structTanimoto(tol, acid).toFixed(2)}`);
  check("빈 지문 유사도 0", W.structTanimoto([], []) === 0);
  const pBenz = W.structBitsFromBytes(fp("c1ccccc1", "pattern")), pTol = W.structBitsFromBytes(fp("Cc1ccccc1", "pattern")), pAcid = W.structBitsFromBytes(fp("OS(=O)(=O)O", "pattern"));
  check("부분 구조 거르개: 벤젠 ⊂ 톨루엔", W.structContainsBits(pBenz, pTol));
  check("부분 구조 거르개: 벤젠 ⊄ 황산", !W.structContainsBits(pBenz, pAcid));

  const rows = W.structRows({ fields: ["CAS", "link", "name_ko", "name_en", "smiles", "inchikey", "morgan"], rows: [
    ["108-88-3", "001032", "톨루엔", "Toluene", "Cc1ccccc1", "YXFVVABEGXRONW-UHFFFAOYSA-N", encodeBits(fp("Cc1ccccc1"))],
    ["1330-20-7", "1330-20-7", "", "Xylene", "Cc1ccccc1C", "CTQNGGLPUBDAKN-UHFFFAOYSA-N", encodeBits(fp("Cc1ccccc1C"))],
    ["7664-93-9", "001049", "황산", "Sulfuric acid", "OS(=O)(=O)O", "QAOWNCQODCNURD-UHFFFAOYSA-N", encodeBits(fp("OS(=O)(=O)O"))],
    ["9999-99-9", "9999-99-9", "", "Toluene-d (test)", "Cc1ccccc1", "YXFVVABEGXRONW-XXXXXXXXXX-N", encodeBits(fp("Cc1ccccc1"))],
  ] });
  const sim = W.structRankSimilar(tol, rows, { min: 0.3 });
  check("비슷한 구조: 톨루엔이 먼저, 황산 없음", sim.hits[0].row.cas === "108-88-3" && !sim.hits.some(h => h.row.cas === "7664-93-9"), sim.hits.map(h => `${h.row.cas}:${h.sim.toFixed(2)}`).join(" "));
  const ex = W.structExactHits("YXFVVABEGXRONW-UHFFFAOYSA-N", rows);
  check("같은 물질: 같은 키 먼저, 골격만 같은 것은 stereo", ex.hits[0].row.cas === "108-88-3" && ex.hits[0].kind === "exact" && ex.hits[1].kind === "stereo" && ex.total === 2);
  check("이름: 영어 화면은 영문, 없으면 한글·CAS", W.structRowName(rows[0], "en") === "Toluene" && W.structRowName(rows[1], "ko") === "Xylene");
  check("주소: 물질 화면은 link(KOSHA id)", W.structSubstanceHref(rows[0]).includes("chem=001032"));
  const href = W.structViewHref("Cc1ccccc1", "substructure");
  const back = W.structReadLink(href.slice(1));
  check("주소 왕복: ?view=struct&smiles=&mode=", back.smiles === "Cc1ccccc1" && back.mode === "substructure", href);
  check("모르는 방식은 비슷한 구조로", W.structReadLink("?mode=zzz").mode === "similar");

  if (fs.existsSync(INDEX) && fs.existsSync(PAT)) {
    const idx = gz(INDEX), pat = gz(PAT);
    const all = W.structRows(idx);
    check(`실제 목록 ${all.length}종 · 거르개 같은 수`, all.length > 5000 && pat.rows.length === all.length);
    const t0 = Date.now();
    const r = W.structRankSimilar(tol, all, { min: 0.35 });
    const ms = Date.now() - t0;
    check("실제 목록: 톨루엔 검색 1위 = 108-88-3 (유사도 1)", r.hits[0] && r.hits[0].row.cas === "108-88-3" && r.hits[0].sim === 1, `${r.total}건, ${ms} ms`);
    const e = W.structExactHits("YXFVVABEGXRONW-UHFFFAOYSA-N", all);
    check("실제 목록: InChIKey 로 톨루엔", e.hits.some(h => h.row.cas === "108-88-3" && h.kind === "exact"));
    const cands = all.filter(x => W.structContainsBits(pBenz, W.structDecodeBits(pat.rows[x.i])));
    // Regression (2026-12-05 /qa): 질의를 보통 분자로 읽어 "[N+](=O)[O-]" 의 N 이 라디칼이 되어 0건이었다 → SMILES 는 SMARTS 로.
    // 또 앞 60건만 모은 뒤 줄 세워 벤젠이 1위가 아니었다 → 전부 모은 뒤 줄 세운다. 그림판 Molfile(첫 줄 빈 줄)은 다듬지 않는다.
    const nitro = await W.structSubstructSearch(RD, W.structQuery(RD, "[N+](=O)[O-]"), all, pat.rows, {});
    check("부분 구조: 나이트로기 > 100건, 나이트로메테인 1위", nitro.total > 100 && nitro.hits[0].row.cas === "75-52-5", `${nitro.total}건`);
    const ring = await W.structSubstructSearch(RD, W.structQuery(RD, "c1ccccc1"), all, pat.rows, {});
    check("부분 구조: 벤젠 고리 1위 = 벤젠 71-43-2", ring.hits[0].row.cas === "71-43-2" && ring.total > 1000, `${ring.total}건`);
    const mb = "\n  -INDIGO-12052615442D\n\n  3  2  0  0  0  0  0  0  0  0999 V2000\n    0.0000    0.0000    0.0000 N   0  3  0  0  0  0  0  0  0  0  0  0\n    1.0000    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0\n   -1.0000    0.0000    0.0000 O   0  5  0  0  0  0  0  0  0  0  0  0\n  1  2  2  0  0  0  0\n  1  3  1  0  0  0  0\nM  CHG  2   1   1   3  -1\nM  END\n";
    const viaMol = await W.structSubstructSearch(RD, W.structQuery(RD, mb), all, pat.rows, {});
    check("그림판 Molfile(첫 줄 빈 줄) 질의도 같은 건수", W.structIsMolfile(mb) && viaMol.total === nitro.total, `${viaMol.total}`);
    check("실제 목록: 벤젠 고리 거르개 통과에 톨루엔 포함·황산 없음", cands.some(x => x.cas === "108-88-3") && !cands.some(x => x.cas === "7664-93-9"), `${cands.length}건`);
  } else {
    console.log(`(skip) ${INDEX} 없음 — node scripts/static_export/structures.mjs 먼저`);
  }
  const failed = results.filter(x => !x).length;
  console.log(`${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(2); });
