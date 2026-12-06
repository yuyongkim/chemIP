// Glossary data export for the static glossary pages (glossary_pages.py). Read-only on the SPA files.
// Loads the same pure glossary modules the SPA loads (index.html order, the filter of frontend/scripts/tests/test_glossary.cjs),
// runs them in a vm sandbox once per language and writes the built entries + labels as JSON. No term is copied here.
// The practice notes (glossary_guide_*.jsx, registry glossary_guide_registry.jsx) pass the same file filter; each entry gets
// guide: { ko: {use, faq: [{q, a}], src} | null, en: … | null } (glossaryGuide(key, lang), both languages read from one run).
//
//   node scripts/seo_pages/glossary_export.cjs <out.json>
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const CHEMIP = path.join(__dirname, "..", "..", "frontend", "public", "chemip");
const BABEL_OPTIONS = {
  presets: ["react", "env"],
  plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
  targets: { browsers: undefined },
  compact: false,
  comments: false,
};
const CALC_PURE = /^calc_(?!view|nav|form|field|table_field|results|notes|unit_select|substance_link)[a-z0-9_]+\.jsx$/;
const GL_PURE = /^glossary_(?!view|toolbar|index_bar|entry\.|entry_meta)[a-z_]+\.jsx$/;
const EXTRA = ["lang.jsx", "data.jsx", "data_en.jsx", "app_labels.jsx", "app_labels_en.jsx", "term_glossary.jsx", "term_glossary_en.jsx",
  "usearch_core.jsx"];

function load(babel, lang) {
  const html = fs.readFileSync(path.join(CHEMIP, "index.html"), "utf8");
  const files = [...html.matchAll(/<script type="text\/babel" src="([^"?]+)/g)].map(m => m[1])
    .filter(f => CALC_PURE.test(f) || GL_PURE.test(f) || EXTRA.includes(f));
  const sandbox = { console, URLSearchParams, URL, location: { search: `?lang=${lang}`, href: `http://t/chemip?lang=${lang}` } };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of files) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return sandbox;
}

// "실무 활용 / FAQ" notes (glossary_guide_<cat>.jsx + _en.jsx, glossaryGuide() of glossary_guide_registry.jsx).
// Normalised: trimmed non-empty strings only, FAQ items need both q and a; nothing usable -> null.
function text(v) {
  return typeof v === "string" ? v.trim() : "";
}

function guide(W, key, lang) {
  const g = typeof W.glossaryGuide === "function" ? W.glossaryGuide(key, lang) : null;
  if (!g) return null;
  const use = (Array.isArray(g.use) ? g.use : []).map(text).filter(Boolean);
  const faq = (Array.isArray(g.faq) ? g.faq : []).map(x => ({ q: text(x && x.q), a: text(x && x.a) })).filter(x => x.q && x.a);
  const src = (Array.isArray(g.src) ? g.src : []).map(text).filter(Boolean);
  return use.length || faq.length ? { use, faq, src } : null;
}

function entry(W, e) {
  return {
    key: e.key, cat: e.cat, src: e.src, abbr: e.abbr || "", ko: e.ko, en: e.en,
    exams: e.exams || [], calc: e.calc || "", view: e.view || "", see: e.see || [], lawUrl: e.lawUrl || "",
    guide: { ko: guide(W, e.key, "ko"), en: guide(W, e.key, "en") },
  };
}

function labels(L) {
  return { title: L.title, sub: L.sub, cats: L.cats, exams: L.exams, field: L.field, src: L.src, screens: L.screens,
    lawOpen: L.lawOpen, note: L.note };
}

function main() {
  const out = process.argv[2];
  if (!out) throw new Error("usage: glossary_export.cjs <out.json>");
  const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
  const ko = load(babel, "ko");
  const en = load(babel, "en");
  const data = {
    entries: ko.GLOSSARY_ENTRIES.map(e => entry(ko, e)),
    cat_order: ko.GLOSSARY_CAT_ORDER,
    labels: { ko: labels(ko.GLOSSARY_LABELS), en: labels(en.GLOSSARY_LABELS) },
    calc_names: Object.fromEntries((ko.CALC_REGISTRY || []).map(d => [d.key, { ko: d.title || d.name || d.key, en: ((en.CALC_REGISTRY || []).find(x => x.key === d.key) || {}).title || "" }])),
  };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(data), "utf8");
  const guides = lang => data.entries.filter(e => e.guide[lang]).length;
  console.log(`glossary export: ${data.entries.length} entries, ${data.cat_order.length} categories, `
    + `guides ko ${guides("ko")} / en ${guides("en")}${typeof ko.glossaryGuide === "function" ? "" : " (registry not loaded)"} -> ${out}`);
}

main();
