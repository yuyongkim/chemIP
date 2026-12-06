// MSDS 내려받기(public/chemip/msds_export_*.jsx, zip_store.jsx) 시험 — 화면 없이 순수 함수만.
// (1) CRC32·ZIP 모양, (2) 실제 정적 자료(KOSHA 번호 물질)로 문서 자료 한국어·영어, (3) .docx 파일 목록·XML 짝 맞음.
// --out <폴더> 를 주면 만든 .docx 를 거기 쓴다(Word·python-docx 로 열어 보기용).
//
//   node frontend/scripts/tests/test_msds_export.cjs [--pages E:\dev-cache\chemip-static\out\v1\p] [--id 001173] [--out <dir>]
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const zlib = require("zlib");

const CHEMIP = path.join(__dirname, "..", "..", "public", "chemip");
const BABEL_OPTIONS = {
  presets: ["react", "env"],
  plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
  targets: { browsers: undefined },
  compact: false,
  comments: false,
};
const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
const MODULES = [
  "lang.jsx", "data.jsx", "data_en.jsx", "chem_name_core.jsx", "product_labels.jsx", "product_labels_en.jsx",
  "product_msds_helpers.jsx", "msds_item_labels.jsx", "msds_item_labels_en.jsx", "safety_rules_data.jsx",
  "ghs_hazard_parse.jsx", "ghs_labels.jsx", "ghs_labels_en.jsx", "ghs_helpers.jsx", "msds_en_helpers.jsx",
  "msds_export_labels.jsx", "msds_export_labels_en.jsx", "msds_export_data.jsx", "msds_export_doc.jsx",
  "zip_store.jsx", "msds_export_docx_xml.jsx",
];
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def; };
const PAGES = arg("--pages", "E:\\dev-cache\\chemip-static\\out\\v1\\p");
const ID = arg("--id", "001173");
const OUT = arg("--out", "");
const HANGUL = /[\uAC00-\uD7A3]/;

function load(lang) {
  const sandbox = { console, URLSearchParams, URL, TextEncoder, location: { search: `?lang=${lang}`, href: `http://t/chemip?lang=${lang}` } };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of MODULES) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return sandbox;
}

const results = [];
function check(name, ok, detail = "") { results.push({ name, ok: !!ok, detail }); }

function readJson(file) {
  let b = fs.readFileSync(file);
  try { b = zlib.gunzipSync(b); } catch (e) { /* plain */ }
  return JSON.parse(b.toString("utf8"));
}

function enRef(w, page) {
  const base = readJson(path.join(CHEMIP, "assets", "msds", "sentences_en.json"));
  const shard = readJson(path.join(CHEMIP, "assets", "msds", "tail", `${w.msdsTailBucketNode(page.chem_id)}.json`));
  const phrases = readJson(path.join(CHEMIP, "assets", "ghs", "phrases.json"));
  return { lang: "en", nameEn: page.detail.name_en || "", phrases, sentences: { ...base.en, ...(shard[page.chem_id] || {}) }, terms: base.terms };
}

function tagBalance(xml) {
  // 여는/닫는 태그 짝(자기 닫힘 제외) — 깨진 XML 을 잡는 가벼운 검사
  const stack = [];
  for (const m of xml.matchAll(/<(\/?)([\w:]+)[^>]*?(\/?)>/g)) {
    if (m[0].startsWith("<?")) continue;
    if (m[3] === "/") continue;
    if (m[1] === "/") { if (stack.pop() !== m[2]) return false; } else stack.push(m[2]);
  }
  return stack.length === 0;
}

function main() {
  const ko = load("ko");
  // (1) CRC32 표준값, ZIP 끝 레코드
  check("crc32('123456789') = cbf43926", ko.zipCrc32(new TextEncoder().encode("123456789")) === 0xcbf43926);
  const z = ko.zipStore([{ name: "a.txt", data: "hi" }, { name: "폴더/b.txt", data: new Uint8Array([1, 2, 3]) }]);
  const dv = new DataView(z.buffer);
  check("zip: local header PK\\3\\4", dv.getUint32(0, true) === 0x04034b50);
  check("zip: end record has 2 entries", dv.getUint32(z.length - 22, true) === 0x06054b50 && dv.getUint16(z.length - 22 + 10, true) === 2);

  // (2) 실제 자료
  const file = path.join(PAGES, `${ID}.json`);
  if (!fs.existsSync(file)) { check(`page ${ID} exists`, false, file); return finish(); }
  const page = readJson(file);
  const sections = page.detail.sections;
  const selected = { chem_id: page.chem_id, name: page.detail.name, name_en: page.detail.name_en, cas_no: page.detail.cas_no };
  const all = Array.from({ length: 16 }, (_, i) => i + 1);
  const docKo = ko.buildMsdsExportDoc({ selected, sections, picks: all, ref: { lang: "ko", nameEn: selected.name_en }, today: "2026-11-22" });
  check("ko: 16 sections", docKo.sections.length === 16);
  check("ko: meta has CAS and KOSHA id", docKo.meta.some(m => m.v === docKo.cas) && docKo.meta.some(m => m.v === ID), JSON.stringify(docKo.meta));
  const rowsKo = docKo.sections.reduce((s, x) => s + x.rows.length, 0);
  check("ko: rows > 50", rowsKo > 50, `rows ${rowsKo}`);
  const picts = docKo.sections[1].rows.find(r => r.pictos);
  check("ko: section 2 pictograms parsed", picts && picts.pictos.length > 0, picts ? picts.pictos.join(",") : "none");
  const sub = ko.buildMsdsExportDoc({ selected, sections, picks: [8, 2, 2, 99, 4], ref: { lang: "ko" }, today: "2026-11-22" });
  check("picks: sorted, unique, 1..16 only", sub.sections.map(s => s.n).join(",") === "2,4,8");

  // 한국어 화면에서 영어 문서(화면 언어와 다른 문서 언어)
  ko.msdsTailBucketNode = (id) => { let h = 0x811c9dc5; for (const ch of String(id)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return (h & 255).toString(16).padStart(2, "0"); };
  const docEn = ko.buildMsdsExportDoc({ selected, sections, picks: all, ref: enRef(ko, page), today: "2026-11-22" });
  const hangulRows = [];
  docEn.sections.forEach(s => s.rows.forEach(r => { if (HANGUL.test(r.name) || HANGUL.test(r.value)) hangulRows.push(`${r.code}: ${r.value.slice(0, 40)}`); }));
  const nonSyn = hangulRows.filter(r => !r.startsWith("C04"));
  check("en (from ko screen): no Korean value except C04 synonyms", nonSyn.length === 0, nonSyn.slice(0, 5).join(" / "));
  check("en: section titles English", docEn.sections.every(s => !HANGUL.test(s.title)));
  check("en: footer English", docEn.footer.every(f => !HANGUL.test(f)));
  check("en: Korean name kept in meta", docEn.meta.some(m => HANGUL.test(m.v)), JSON.stringify(docEn.meta));

  // (3) .docx
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const [tag, doc] of [["ko", docKo], ["en", docEn]]) {
    const pngs = {};
    (picts ? picts.pictos : []).forEach(c => { pngs[c] = png; });
    const files = ko.buildMsdsDocxFiles(doc, pngs);
    const names = files.map(f => f.name);
    check(`${tag} docx: required parts`, ["[Content_Types].xml", "_rels/.rels", "word/document.xml", "word/styles.xml", "word/footer1.xml", "word/_rels/document.xml.rels"].every(n => names.includes(n)));
    check(`${tag} docx: one media file per pictogram`, names.filter(n => n.startsWith("word/media/")).length === Object.keys(pngs).length);
    const bad = files.filter(f => typeof f.data === "string" && !tagBalance(f.data)).map(f => f.name);
    check(`${tag} docx: XML tags balanced`, bad.length === 0, bad.join(","));
    if (OUT) {
      fs.mkdirSync(OUT, { recursive: true });
      const real = {};
      (picts ? picts.pictos : []).forEach(c => { real[c] = png; });
      fs.writeFileSync(path.join(OUT, `${ko.msdsExportFileBase(doc, selected)}.docx`), ko.zipStore(ko.buildMsdsDocxFiles(doc, {})));
    }
  }
  finish();
}

function finish() {
  let fail = 0;
  for (const r of results) {
    if (!r.ok) fail++;
    console.log(`${r.ok ? "PASS" : "FAIL"} ${r.name}${r.detail && !r.ok ? ` — ${r.detail}` : ""}`);
  }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
}

main();
