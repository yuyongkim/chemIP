// 구조식 내보내기 — RDKit.js(브라우저와 같은 판, frontend/public/chemip/vendor/rdkit)로 물질마다 그림(SVG)·지문을 만든다.
//
//   node scripts/static_export/structures.mjs
//
// 입력: data/pubchem_cache/cas_cid_map.json(CAS→CID), data/pubchem_cache/cid_smiles.json(pubchem_smiles.py),
//       물성 파일 목록·이름 = 내보낸 f/<CAS>.json(portal_facts.py; 물질 화면 머리가 읽는 그 파일들).
// 출력:
//   data/struct_cache/structures.json  {CAS: {smiles, svg}} — portal_facts.py 가 f/<CAS>.json "structure" 로 싣는다.
//   <OUT>/g/struct_index.json (gzip)   구조식 검색 목록: rows [CAS, link, 한글 이름, 영문 이름, SMILES, InChIKey, Morgan 지문]
//   <OUT>/g/struct_pat.json   (gzip)   부분 구조 거르개(pattern 지문) — 같은 순서. 부분 구조 검색을 고를 때만 받는다.
// 지문 = 켜진 비트 번호(0..2047)를 두 글자 base64url 로 이어 붙인 글(STRUCT_FP_ALPHABET). 형식: CONTRACT.md "g/struct_index.json".
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.resolve(HERE, "..", "..");
const RDKIT_DIR = path.join(PROJECT, "frontend", "public", "chemip", "vendor", "rdkit");
const OUT = "E:/dev-cache/chemip-static/out/v1";
const FACTS_DIR = path.join(OUT, "f");
const GLOBAL_DIR = path.join(OUT, "g");
const CAS_CID = path.join(PROJECT, "data", "pubchem_cache", "cas_cid_map.json");
const CID_SMILES = path.join(PROJECT, "data", "pubchem_cache", "cid_smiles.json");
const CACHE_OUT = path.join(PROJECT, "data", "struct_cache", "structures.json");
const REPORT = path.join(PROJECT, "reports", "structures.json");

export const FP = { morgan: { radius: 2, nBits: 2048 }, pattern: { nBits: 2048 } };
export const STRUCT_FP_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const SVG_OPTS = { width: 240, height: 200, padding: 0.08, bondLineWidth: 1.6, addStereoAnnotation: false, clearBackground: false };
const SVG_MAX_SMILES = 300;   // 이보다 긴 SMILES(고분자·단백질 조각)는 그림을 싣지 않는다(검색 목록에는 남긴다)
// 작은 분자는 탄소에 글자를 단다(2026-12-06 사장님: 에틸렌 C=C 가 선 두 줄뿐이라 비어 보인다).
// 규칙: 무거운 원자(H 를 뺀 원자, 조각 전부 합쳐)가 SMALL_MOL_MAX_HEAVY 개 이하이면 탄소마다 "C"+붙은 수소(CH₃·CH₂=CH₂·HC≡CH·H₃C–OH).
// 4 = 메탄·에탄·에틸렌·아세틸렌·프로판·메탄올·에탄올·아세톤·뷰테인까지. 5개 이상(벤젠 등)은 평소의 뼈대 그림(탄소 글자 없음).
// 전하·동위원소·라디칼이 있는 탄소는 RDKit 이 이미 글자(전하 표시 포함)를 달므로 건드리지 않는다.
const SMALL_MOL_MAX_HEAVY = 4;
const CAS_RE = /^\d{2,7}-\d{2}-\d$/;

const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const readGzJson = (p) => {
  const b = fs.readFileSync(p);
  return JSON.parse((b[0] === 0x1f && b[1] === 0x8b ? zlib.gunzipSync(b) : b).toString("utf8"));
};
const writeGz = (p, body) => {
  const raw = Buffer.from(JSON.stringify(body));
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, zlib.gzipSync(raw, { level: 9 }));
  return { raw: raw.length, gz: fs.statSync(p).size };
};

// 켜진 비트 → "AbC…" (번호 하나 = 두 글자, 64×64 = 4096 > 2048)
export function encodeBits(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    if (!b) continue;
    for (let k = 0; k < 8; k++) {
      if (b & (1 << k)) {
        const n = i * 8 + k;
        s += STRUCT_FP_ALPHABET[n >> 6] + STRUCT_FP_ALPHABET[n & 63];
      }
    }
  }
  return s;
}

// RDKit SVG → 작은 SVG: XML 머리·rdkit 메타데이터·흰 바탕 사각형을 빼고, 같은 style 글은 <style> 의 짧은 class 하나로 모으고,
// 쓰지 않는 class(bond-0 atom-1…)와 숫자 끝자리를 줄인다(크기 약 절반). 화면은 <img src="data:image/svg+xml,…"> 로 그려
// 그림마다 style 이 갈라진다(여러 그림의 같은 class 이름이 서로 덮지 않고, SVG 안의 스크립트도 돌지 않는다).
export function compactSvg(svg) {
  let s = svg
    .replace(/<\?xml[^>]*\?>\s*/, "")
    .replace(/<!-- END OF HEADER -->\s*/, "")
    .replace(/<rect style='opacity:1\.0;fill:#FFFFFF;[^>]*><\/rect>\s*/, "")
    .replace(/<metadata>[\s\S]*?<\/metadata>\s*/, "")
    .replace(/\s*xmlns:rdkit='[^']*'/, "")
    .replace(/\s*xmlns:xlink='[^']*'/, "")
    .replace(/\s+version='1\.1'\s+baseProfile='full'/, "")
    .replace(/\s*xml:space='preserve'/, "")
    .replace(/ class='[^']*'/g, "");
  const styles = new Map();
  s = s.replace(/ style='([^']*)'/g, (m, st) => {
    if (!styles.has(st)) styles.set(st, `s${styles.size.toString(36)}`);
    return ` class='${styles.get(st)}'`;
  });
  s = s.replace(/(\d+\.\d)\d+/g, "$1");
  const css = [...styles].map(([st, c]) => `.${c}{${st}}`).join("");
  // 줄바꿈은 빈칸 하나로(속성 사이 "<svg\nxmlns" 가 붙지 않게), 태그 사이 빈칸은 뗀다
  return s.replace(/(<svg[^>]*>)/, `$1<style>${css}</style>`).replace(/\s*\n\s*/g, " ").replace(/>\s+</g, "><").trim();
}

// 뼈대 그림(글자 없는 RDKit SVG)의 결합 선 "bond-k atom-a atom-b" 첫 선의 양 끝 → 원자 번호별 x 좌표
export function svgAtomX(svg) {
  const xs = {};
  const re = /class='bond-\d+ atom-(\d+) atom-(\d+)' d='M ([-\d.]+),[-\d.]+ L ([-\d.]+),/g;
  for (const m of svg.matchAll(re)) {
    if (!(m[1] in xs)) xs[m[1]] = Number(m[3]);
    if (!(m[2] in xs)) xs[m[2]] = Number(m[4]);
  }
  return xs;
}

// RDKit commonchem JSON(mol.get_json()) + 뼈대 그림 → 그리기 옵션 atomLabels {원자 번호: "CH<sub>2</sub>"} 또는 null(규칙 밖).
// 결합이 하나뿐인 탄소가 오른쪽으로 이어지면 수소를 앞에 쓴다(H₂C=CH₂, H₃C–OH — RDKit 이 제 글자에 하는 것과 같게).
export function smallMolAtomLabels(molJson, plainSvg = "") {
  const m = (JSON.parse(molJson).molecules || [])[0];
  const atoms = (m && m.atoms) || [];
  if (!atoms.length || atoms.length > SMALL_MOL_MAX_HEAVY) return null;
  const nbrs = atoms.map(() => []);
  for (const b of m.bonds || []) { const [a, c] = b.atoms; nbrs[a].push(c); nbrs[c].push(a); }
  const xs = svgAtomX(plainSvg);
  const labels = {};
  atoms.forEach((a, i) => {
    if ((a.z ?? 6) !== 6 || a.chg || a.isotope || a.nRad) return;
    const h = a.impHs || 0;
    const hs = h === 0 ? "" : h === 1 ? "H" : `H<sub>${h}</sub>`;
    const j = nbrs[i].length === 1 ? nbrs[i][0] : -1;
    const hFirst = h > 0 && j >= 0 && xs[i] != null && xs[j] != null && xs[j] - xs[i] > 1;
    labels[i] = hFirst ? `${hs}C` : `C${hs}`;
  });
  return Object.keys(labels).length ? labels : null;
}

// 물질 하나의 SVG(compactSvg 전) — 작은 분자는 글자 없는 그림에서 좌우를 보고 탄소 글자를 달아 다시 그린다
export function drawSvg(mol) {
  const plain = mol.get_svg_with_highlights(JSON.stringify(SVG_OPTS));
  const atomLabels = smallMolAtomLabels(mol.get_json(), plain);
  return atomLabels ? mol.get_svg_with_highlights(JSON.stringify({ ...SVG_OPTS, atomLabels })) : plain;
}

function factsCards() {
  const out = new Map();
  for (const f of fs.readdirSync(FACTS_DIR)) {
    const cas = f.replace(/\.json$/, "");
    if (!CAS_RE.test(cas)) continue;
    const d = readGzJson(path.join(FACTS_DIR, f));
    const names = d.names || {};
    out.set(cas, { link: d.link || cas, ko: (names.ko || [])[0] || "", en: (names.en || [])[0] || "", ikey: ((d.ids || {}).inchikey || [])[0] || "" });
  }
  return out;
}

async function main() {
  const init = require(path.join(RDKIT_DIR, "RDKit_minimal.js"));
  const RD = await init({ locateFile: () => path.join(RDKIT_DIR, "RDKit_minimal.wasm") });
  const cmap = readJson(CAS_CID);
  const smiles = readJson(CID_SMILES);
  const cards = factsCards();
  const structures = {};
  const rows = [], pats = [];
  const report = { rdkit: RD.version(), facts: cards.size, withCid: 0, withSmiles: 0, parsed: 0, failed: [], svg: 0, svgSkippedLong: 0 };
  const morganJ = JSON.stringify(FP.morgan), patJ = JSON.stringify(FP.pattern);
  for (const [cas, card] of [...cards].sort((a, b) => a[0].localeCompare(b[0]))) {
    const cid = cmap[cas];
    if (!cid) continue;
    report.withCid++;
    const s = smiles[String(cid)];
    if (!s || !s.smiles) continue;
    report.withSmiles++;
    let mol = null;
    try {
      mol = RD.get_mol(s.smiles);
      if (!mol || !mol.is_valid()) { report.failed.push(cas); continue; }
      report.parsed++;
      const entry = { smiles: s.smiles };
      if (s.smiles.length <= SVG_MAX_SMILES) { entry.svg = compactSvg(drawSvg(mol)); report.svg++; }
      else report.svgSkippedLong++;
      structures[cas] = entry;
      rows.push([cas, card.link, card.ko, card.en, s.smiles, card.ikey || s.inchikey || "",
        encodeBits(mol.get_morgan_fp_as_uint8array(morganJ))]);
      pats.push(encodeBits(mol.get_pattern_fp_as_uint8array(patJ)));
    } finally {
      if (mol) mol.delete();
    }
  }
  fs.mkdirSync(path.dirname(CACHE_OUT), { recursive: true });
  fs.writeFileSync(CACHE_OUT, JSON.stringify(structures));
  const today = new Date().toISOString().slice(0, 10);
  const head = { v: 1, exported_at: today, rdkit: RD.version(), count: rows.length, fp: FP };
  report.index = writeGz(path.join(GLOBAL_DIR, "struct_index.json"),
    { ...head, fields: ["CAS", "link", "name_ko", "name_en", "smiles", "inchikey", "morgan"], rows });
  report.pattern = writeGz(path.join(GLOBAL_DIR, "struct_pat.json"), { ...head, fields: ["pattern"], rows: pats });
  report.cacheBytes = fs.statSync(CACHE_OUT).size;
  report.failed = report.failed.slice(0, 50);
  fs.mkdirSync(path.dirname(REPORT), { recursive: true });
  fs.writeFileSync(REPORT, JSON.stringify(report, null, 1));
  console.log(JSON.stringify({ ...report, failed: report.failed.length }, null, 1));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
