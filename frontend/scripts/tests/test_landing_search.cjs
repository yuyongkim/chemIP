// 처음 화면 큰 검색칸·바로 가기 용어 단추(시안 04) 순수 함수 시험 — 화면 없이 index.html 순서대로 vm 에 올린다. ko·en 두 벌.
// Regression: 2026-12-05 /qa — 용어 단추를 한국어 표제어로 찾던 때 "폭발 하한"·"TWA" 가 표제어와 달라 조용히 빠졌고,
// 영어 화면에도 한국어 글이 나왔다. 지금은 용어사전 key 로 찾고 단추 글은 LANDING_DISCOVER.tools.terms 에서 읽는다.
//
//   node frontend/scripts/tests/test_landing_search.cjs
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const CHEMIP = path.join(__dirname, "..", "..", "public", "chemip");
const BABEL_OPTIONS = {
  presets: ["react", "env"],
  plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
  targets: { browsers: undefined },
  compact: false,
  comments: false,
};
const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
const CALC_PURE = /^calc_(?!view|nav|form|field|table_field|results|notes|unit_select|substance_link)[a-z0-9_]+\.jsx$/; // 용어사전이 계산기 목록을 읽는다
const GL_PURE = /^glossary_(?!view|toolbar|index_bar|entry\.|entry_meta)[a-z_]+\.jsx$/;
const EXTRA = ["lang.jsx", "data.jsx", "data_en.jsx", "app_labels.jsx", "app_labels_en.jsx", "term_glossary.jsx", "term_glossary_en.jsx",
  "usearch_core.jsx", "landing_discover_labels.jsx", "landing_discover_labels_en.jsx", "landing_search_data.jsx", "landing_search_core.jsx"];
const HANGUL = /[ㄱ-ㆎ가-힣]/;

function load(lang) {
  const html = fs.readFileSync(path.join(CHEMIP, "index.html"), "utf8");
  const files = [...html.matchAll(/<script type="text\/babel" src="([^"?]+)/g)].map(m => m[1])
    .filter(f => CALC_PURE.test(f) || GL_PURE.test(f) || EXTRA.includes(f));
  const store = {};
  const sandbox = {
    console, URLSearchParams, URL, location: { search: `?lang=${lang}`, href: `http://t/chemip?lang=${lang}` },
    localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = String(v); } },
  };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of files) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return { W: sandbox, files };
}

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}

function main() {
  for (const lang of ["ko", "en"]) {
    const { W, files } = load(lang);
    check(`[${lang}] 모듈 읽기`, EXTRA.filter(f => f.startsWith("landing_")).every(f => files.includes(f)));
    const picks = W.landingGlossaryPicks(W.GLOSSARY_ENTRIES, W.LANDING_GLOSSARY_PICKS, W.LANDING_DISCOVER.tools.terms, W.CHEMIP_LANG);
    check(`[${lang}] 용어 단추가 목록 수만큼(빠짐 없음)`, picks.length === W.LANDING_GLOSSARY_PICKS.length,
      `${picks.length}/${W.LANDING_GLOSSARY_PICKS.length}: ${picks.map(p => p.key).join(",")}`);
    check(`[${lang}] 폭발 하한(lfl)·TWA 가 들어 있음`, ["lfl", "twa"].every(k => picks.some(p => p.key === k)));
    check(`[${lang}] 단추 글은 문구 파일 그대로`, picks.every(p => p.term === W.LANDING_DISCOVER.tools.terms[p.key]));
    check(`[${lang}] 주소 = 용어사전 key`, picks.every(p => /[?&]term=[a-z0-9_]+/.test(p.href) && p.href.includes(`term=${p.key}`)));
    if (lang === "en") check("[en] 영어 화면 단추에 한글 없음", picks.every(p => !HANGUL.test(p.term)), picks.map(p => p.term).join(" | "));
    // 없는 key 는 빠지고, 문구가 없으면 화면 언어 표제어
    const odd = W.landingGlossaryPicks(W.GLOSSARY_ENTRIES, ["no_such_key", "flash_point", "flash_point"], {}, W.CHEMIP_LANG);
    const fp = W.GLOSSARY_ENTRIES.find(e => e.key === "flash_point");
    check(`[${lang}] 없는 key·중복은 빠짐, 문구 없으면 표제어`, odd.length === 1 && odd[0].term === (lang === "en" ? fp.en.term : fp.ko.term), JSON.stringify(odd));
  }
  const failed = results.filter(x => !x).length;
  console.log(`${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
}

main();
