// 물질 머리 사실문(chem_header_fact.jsx · chemHdrFactText, 디자인 표준 4.7 #1) 시험 — 정적 물질 페이지 요약(render.py _summary)과 같은 문장인가.
// 1) 문구 틀: PRODUCT_LABELS.chem.hdr.fact(ko/en) = scripts/seo_pages/labels.py KO/EN "summary"·"summary_none"·"cl_*"·"cl_join"·"summary_ctl"·"summary_msds"
// 2) 순수 함수: 0 인 항목 빼기, 하나도 없으면 "확인되지 않았습니다", 통제 목록·신호어 문장 덧붙이기
// 3) 같은 숫자(자료가 있을 때만): 정적 내보내기(E:/dev-cache/chemip-static/out)를 브라우저와 같은 모듈로 조립(staticTradeControls 수입·수출)
//    → regCounts → chemHdrFactText 가 정적 생성기의 facts.jsonl(E:/dev-cache/chemip-seo/reports) 숫자·_summary 문장과 같은지.
//    두 자료의 내보낸 날이 다르면 숫자가 다를 수 있다 — 그때는 SKIP 이 아니라 FAIL 로 알리고 어느 숫자인지 적는다.
//
//   node frontend/scripts/tests/test_chem_fact.cjs [--data DIR] [--cas 71-43-2,64-19-7]
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const { loadStaticModules } = require("./static_vm_loader.cjs");

const ROOT = path.join(__dirname, "..", "..", "..");
const CHEMIP = path.join(ROOT, "frontend", "public", "chemip");
const SEO = path.join(ROOT, "scripts", "seo_pages");
const BABEL_OPTIONS = { presets: ["react", "env"], plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"], targets: { browsers: undefined }, compact: false, comments: false };
const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
const FACT_FILES = ["reg_counts.jsx", "ghs_labels.jsx", "ghs_labels_en.jsx", "ghs_helpers.jsx", "product_labels.jsx", "product_labels_en.jsx", "chem_header_core.jsx"];

function arg(name, dflt) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : dflt;
}
const DATA = arg("--data", "E:/dev-cache/chemip-static/out");
const FACTS = "E:/dev-cache/chemip-seo/reports/facts.jsonl";
const SAMPLES = arg("--cas", "71-43-2,64-19-7,96-33-3,100-02-7,10026-11-6,107-06-2").split(",");

function run(win, files) {
  for (const rel of files) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, win, { filename: rel });
  }
  return win;
}

function load(lang) {
  const sandbox = { console, URLSearchParams, URL, location: { search: `?lang=${lang}`, href: `http://t/?lang=${lang}` } };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  return run(sandbox, ["lang.jsx", ...FACT_FILES]);
}

function python(code, input = "") {
  return JSON.parse(execFileSync("python", ["-I", "-B", "-X", "utf8", "-c", code], { input, cwd: SEO, maxBuffer: 64 << 20 }).toString("utf8"));
}

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}

async function main() {
  const KO = load("ko");
  const EN = load("en");

  // 1) 문구 틀이 정적 쪽과 글자까지 같은가
  const py = python([
    "import sys, json", `sys.path.insert(0, ${JSON.stringify(SEO)})`, "import labels",
    "keys = ['summary', 'summary_none', 'cl_kr', 'cl_permits', 'cl_oblig', 'cl_foreign', 'cl_join', 'summary_ctl', 'summary_msds']",
    "print(json.dumps({l: {k: getattr(labels, l)[k] for k in keys} for l in ('KO', 'EN')}, ensure_ascii=False))",
  ].join("\n"));
  for (const [lang, W] of [["KO", KO], ["EN", EN]]) {
    const T = W.PRODUCT_LABELS.chem.hdr.fact;
    const S = py[lang];
    const pairs = [["summary", T.summary, S.summary], ["none", T.none, S.summary_none], ["cl.kr", T.cl.kr, S.cl_kr],
      ["cl.permits", T.cl.permits, S.cl_permits], ["cl.oblig", T.cl.oblig, S.cl_oblig], ["cl.foreign", T.cl.foreign, S.cl_foreign],
      ["join", T.join, S.cl_join], ["ctl", T.ctl, S.summary_ctl], ["msds", T.msds, S.summary_msds]];
    const diff = pairs.filter(([, a, b]) => a !== b).map(([k]) => k);
    check(`${lang} fact templates = labels.py`, !diff.length, diff.join(","));
  }

  // 2) 순수 함수
  const T = KO.PRODUCT_LABELS.chem.hdr.fact;
  const zero = { laws: 0, lists: 0, permits: 0, obligations: 0, foreign: 0, juris: 0, controlled: 0 };
  const f = (c, hz) => KO.chemHdrFactText("벤젠", "71-43-2", { ...zero, ...c }, hz, T);
  check("all zero -> none sentence", f({}, null) === "벤젠(CAS 71-43-2)에 대해 ChemIP가 수집한 국내외 규제 목록 등재는 확인되지 않았습니다.");
  check("zero clauses dropped, order kr/permits/oblig/foreign",
    f({ laws: 13, lists: 28, obligations: 5, foreign: 14, juris: 8 }, null)
      === "벤젠(CAS 71-43-2)에 대해 확인된 규제: 국내 13개 법령 28개 목록, 수입·수출 의무 5건, 해외 8개국 14개 규제 목록.");
  check("controlled + signal sentences appended",
    f({ permits: 2, controlled: 1 }, { signal: "위험", h: 8 })
      === "벤젠(CAS 71-43-2)에 대해 확인된 규제: 인허가·신고 2건. 수출입 통제 목록 1건에도 등재되어 있습니다. 안전보건공단 MSDS 기준 신호어는 '위험'이며 유해·위험 문구 8개가 기재되어 있습니다.");
  check("no signal word -> no MSDS sentence", !f({ permits: 1 }, { signal: "", h: 3 }).includes("MSDS"));
  const TE = EN.PRODUCT_LABELS.chem.hdr.fact;
  check("EN sentence", EN.chemHdrFactText("Benzene", "71-43-2", { ...zero, laws: 2, lists: 3 }, { signal: "Danger", h: 4 }, TE)
    === "Regulatory coverage of Benzene (CAS 71-43-2): 3 lists under 2 Korean laws. The KOSHA MSDS signal word is 'Danger' with 4 hazard statements.");
  check("regCounts.controlled counts unique list ids",
    KO.regCounts({ controlled_lists_any: [{ list_id: "CWC_2" }, { list_id: "CWC_2" }, { list_id: "AG" }] }, null).controlled === 2);

  // 3) 같은 숫자 — 정적 내보내기 조립(앱) vs 정적 생성기 facts.jsonl
  if (!fs.existsSync(path.join(DATA, "v1")) || !fs.existsSync(FACTS)) {
    console.log(`SKIP same numbers: no static export (${DATA}) or facts (${FACTS})`);
  } else {
    const ref = python([
      "import sys, json, re, html", `sys.path.insert(0, ${JSON.stringify(SEO)})`, "import labels, render",
      "want = set(json.loads(sys.stdin.read()))", "out = {}",
      `for line in open(${JSON.stringify(FACTS)}, encoding='utf-8'):`,
      "    f = json.loads(line)",
      "    if f['cas'] in want:",
      "        text = html.unescape(re.sub(r'<[^>]+>', '', render._summary(f, labels.KO, f['name_ko'])))",
      "        out[f['cas']] = {'name': f['name_ko'], 'counts': f['counts'], 'summary': text,",
      "                         'signal': f['hazards']['signal_word'], 'h': len(f['hazards']['h_statements'])}",
      "print(json.dumps(out, ensure_ascii=False))",
    ].join("\n"), JSON.stringify(SAMPLES));
    const { win } = loadStaticModules({ diskRoot: DATA, layout: "contract" });
    run(win, FACT_FILES);
    for (const cas of SAMPLES) {
      const r = ref[cas];
      if (!r) { console.log(`SKIP ${cas}: not in facts.jsonl`); continue; }
      const imp = await win.staticTradeControls(cas, "import", "");
      const exp = await win.staticTradeControls(cas, "export", "");
      const c = win.regCounts(imp, exp);
      const s = r.counts;
      const pairs = [["laws", c.laws, s.kr_laws], ["lists", c.lists, s.kr_lists], ["permits", c.permits, s.permits],
        ["obligations", c.obligations, s.obligations], ["foreign", c.foreign, s.foreign_lists], ["juris", c.juris, s.foreign_juris],
        ["controlled", c.controlled, s.controlled]];
      const bad = pairs.filter(([, a, b]) => a !== b).map(([k, a, b]) => `${k} app ${a} / static ${b}`);
      check(`${cas} regCounts = facts.py counts`, !bad.length, bad.join("; "));
      const sig = win.ghsParseSignal(r.signal);
      const hz = { signal: sig ? win.GHS_LABELS.signal[sig] : "", h: r.h };
      const text = win.chemHdrFactText(r.name, cas, c, hz, win.PRODUCT_LABELS.chem.hdr.fact);
      check(`${cas} fact sentence = static summary`, text === r.summary, text === r.summary ? "" : `\n   app    ${text}\n   static ${r.summary}`);
    }
  }

  const failed = results.filter(x => !x).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
