// 물성 값 글에서 조건 괄호 떼기(factsValueText, facts_core.jsx) 시험 — 머리 "주요 물성" 칸·MSDS 물성 칸이 쓴다.
// Regression: 2026-12-05 /qa — 괄호 안에 괄호가 더 있는 원문("-196 ℃(-195.79 DEG C /LIQ/ (NLM;HSDB))")을 반만 떼어
// 질소 끓는점 칸이 "-196 ℃(-195.79 DEG C /LIQ/" 로 네 줄을 차지했다. 조건(row.c)은 칸 아래 줄에 따로 보인다.
//
//   node frontend/scripts/tests/test_facts_value_text.cjs
"use strict";

const { loadStaticModules } = require("./static_vm_loader.cjs");

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}

const { win: W } = loadStaticModules({ extraModules: ["facts_labels.jsx", "facts_labels_en.jsx", "chem_name_core.jsx", "facts_core.jsx"] });
const V = (t, c) => W.factsValueText({ t, c });
const cases = [
  ["괄호 속 괄호(질소 끓는점)", "-196 ℃(-195.79 DEG C /LIQ/ (NLM;HSDB))", "-195.79 DEG C /LIQ/ (NLM;HSDB", "-196 ℃"],
  ["겹괄호 ((물=1))", "1.32 ((물=1))", "물=1", "1.32"],
  ["조건 속 괄호 (at 25 ℃ (추정치))", "0.203 ㎜Hg (at 25 ℃ (추정치))", "at 25 ℃ (추정치", "0.203 ㎜Hg"],
  ["홑괄호 (옛 규칙 그대로)", "110.6 ℃ (760 mmHg)", "760 mmHg", "110.6 ℃"],
  ["조건 뒤에 글이 더 있으면 끝 괄호만", "80 ℃ (1 atm) ~ 90 ℃ (2 atm)", "1 atm", "80 ℃ (1 atm) ~ 90 ℃"],
  ["조건 없음 → 원문 그대로", "4.4 ℃", "", "4.4 ℃"],
  ["다 떼면 빈 글 → 원문", "(측정값 없음)", "측정값 없음", "(측정값 없음)"],
];
for (const [name, t, c, want] of cases) {
  const got = V(t, c);
  check(name, got === want, `${JSON.stringify(t)} → ${JSON.stringify(got)}`);
}
const failed = results.filter(x => !x).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
