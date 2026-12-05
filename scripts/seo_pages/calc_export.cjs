// Calculator data export for the static calculator pages (calc_pages.py). Read-only on the SPA files.
// Loads the SPA's pure calculator modules (index.html order, the same file filter as frontend/scripts/tests/test_calculators.cjs)
// in a vm sandbox once per language, with the shims glossary_export.cjs uses, and writes each definition's visible data as
// JSON. Nothing is copied or invented: a calculator whose title or summary is missing in a language is left out of it.
// formula_date is the SPA's own CALC_DATES (calc_dates_data.jsx, made by frontend/scripts/gen_calc_dates.cjs — regenerate
// it before building the pages so the date is not stale).
//
//   node scripts/seo_pages/calc_export.cjs <out.json>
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
// same filter as test_calculators.cjs PURE / PURE_EXTRA (screen components left out)
const PURE = /^calc_(?!view|nav|form|field|table_field|table_out|results|notes|unit_select|substance_link|out_table|chart(?!_scale))[a-z0-9_]+\.jsx$/;
const EXTRA = ["lang.jsx", "term_glossary.jsx", "term_glossary_en.jsx", "apl_terms.jsx"];
const HANGUL = /[가-힣ㄱ-ㆎ]/;

function load(babel, lang) {
  const html = fs.readFileSync(path.join(CHEMIP, "index.html"), "utf8");
  const files = [...html.matchAll(/<script type="text\/babel" src="([^"?]+)/g)].map(m => m[1])
    .filter(f => PURE.test(f) || EXTRA.includes(f));
  const sandbox = { console, URLSearchParams, URL, location: { search: `?lang=${lang}`, href: `http://t/?lang=${lang}` } };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of files) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return sandbox;
}

const text = (v) => (typeof v === "string" ? v.trim() : "");
// a string is "in this language" when it exists and, for English, has no Hangul (tr() falls back to Korean)
const ok = (v, lang) => Boolean(text(v)) && !(lang === "en" && HANGUL.test(v));

function terms(def) {
  const out = [];
  const add = (t) => { if (t && !out.includes(t)) out.push(t); };
  def.inputs.forEach(i => { add(i.term); (i.columns || []).forEach(c => add(c.term)); });
  def.outputs.forEach(o => add(o.term));
  return out;
}

function unitLabel(W, dim, unit) {
  try { return W.calcUnitLabel(dim, unit) || ""; } catch (e) { return unit || ""; }
}

function inputs(W, def, lang, dropped) {
  const state = W.calcInitialState(def, {});
  const choices = W.calcChoices(def, state);
  const keep = (v) => { if (ok(v, lang)) return v; if (text(v)) dropped.n += 1; return ""; };
  return def.inputs.map(i => {
    const base = { key: i.key, label: keep(i.label), hint: keep(i.hint), shown: W.calcVisible(i, choices), term: i.term || "" };
    if (i.type === "choice") {
      return { ...base, type: "choice", default: i.default,
        choices: i.options.map(o => ({ v: o.v, label: keep(o.label), default: o.v === i.default })) };
    }
    if (i.type === "table") {
      return { ...base, type: "table", rows: (i.rows || []).length,
        columns: i.columns.map(c => ({ key: c.key, label: keep(c.label), unit: c.text ? "" : keep(c.unit || ""), term: c.term || "" })) };
    }
    return { ...base, type: "number", unit: keep(unitLabel(W, i.dim, i.show || i.unit)), default: i.default == null ? null : i.default,
      optional: Boolean(i.optional) };
  });
}

// deep link with the default inputs, in the app's own format (calc_link.jsx calcHref): visible non-table inputs only
function link(W, def) {
  const state = W.calcInitialState(def, {});
  const choices = W.calcChoices(def, state);
  const values = {};
  def.inputs.forEach(i => {
    if (i.type === "table" || !W.calcVisible(i, choices)) return;
    const v = i.type === "choice" ? state[i.key] : state[i.key].raw;
    if (v !== "" && v != null) values[i.key] = v;
  });
  return W.calcHref(def.key, values);
}

function definition(W, def, lang, dropped) {
  const keep = (v) => { if (ok(v, lang)) return v; if (text(v)) dropped.n += 1; return ""; };
  const list = (xs) => (xs || []).map(keep).filter(Boolean);
  const G = W.CALC_LABELS.groups[def.group] || {};
  return {
    key: def.key, group: def.group, group_name: keep(G.name || ""), title: def.title, summary: def.summary,
    inputs: inputs(W, def, lang, dropped),
    outputs: def.outputs.map(o => ({ key: o.key, label: keep(o.label), type: o.type || "number", term: o.term || "",
      unit: o.type ? "" : keep(unitLabel(W, o.dim, o.show || o.unit)) })),
    formula: list(def.formula), notes: list(def.notes), reference: list(def.reference), keywords: list(def.keywords),
    terms: terms(def), href: link(W, def),
    formula_date: (W.CALC_DATES || {})[def.key] || "",   // 식 수정일 — calc_dates_data.jsx(gen_calc_dates.cjs 가 만든 파일)
  };
}

function side(W, lang) {
  const dropped = { n: 0 };
  const calcs = [], skipped = [];
  for (const def of W.CALC_REGISTRY) {
    if (!ok(def.title, lang) || !ok(def.summary, lang)) { skipped.push(def.key); continue; }
    calcs.push(definition(W, def, lang, dropped));
  }
  const L = W.CALC_LABELS;
  return {
    calcs, skipped, dropped_strings: dropped.n,
    labels: { title: L.title, lede: L.lede, sections: L.sections,
      groups: Object.fromEntries(W.CALC_GROUPS.map(g => [g, (L.groups[g] || {}).name || g])) },
  };
}

function main() {
  const out = process.argv[2];
  if (!out) throw new Error("usage: calc_export.cjs <out.json>");
  const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
  const ko = load(babel, "ko");
  const en = load(babel, "en");
  const data = { group_order: ko.CALC_GROUPS, total: ko.CALC_REGISTRY.length, ko: side(ko, "ko"), en: side(en, "en") };
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(data), "utf8");
  console.log(JSON.stringify({ total: data.total, ko: data.ko.calcs.length, en: data.en.calcs.length,
    skipped_ko: data.ko.skipped, skipped_en: data.en.skipped, dropped_en_strings: data.en.dropped_strings }));
}

main();
