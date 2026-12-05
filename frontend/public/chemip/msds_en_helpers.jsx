// MSDS 탭 · 영어 화면에서 KOSHA MSDS 의 고정 낱말을 영어로 바꾸는 순수 함수. 한국어 화면에서는 자료를 그대로 돌려준다.
//   항목 이름: msdsItemCode → MSDS_ITEM_LABELS_EN.names (msds_item_labels_en.jsx)
//   2항 분류(B02): SAFETY_RULES.ghs 의 KOSHA 분류 이름 정규식(safety_rules_data.jsx) → 영어 이름 + Category N
//   2항 신호어(B0404)·H/P 문구(B0406·B0408xx): 신호어 표, GHS 문구표(assets/ghs/phrases.json, useGhsPhrases)
//   15항 값: MSDS_EN_REG_TERMS 낱말 바꾸기(표에 없는 부분은 원문 그대로), 그 밖의 값: MSDS_EN_VALUE_TERMS(출처 표시 등)
//   서술 문장(응급조치·취급 요령 등): "|" 로 나눈 한 줄씩 문장 영어표(assets/msds/sentences_en.json, api_msds_en.jsx)에서 찾는다.
//   표에 없는 줄은 같은 파일의 낱말표(terms)로 바꿔 보고, 한글이 하나도 안 남을 때만 쓴다(반쯤 섞인 줄은 원문 그대로).
//   1항 제품명·3항 물질명(A02·C02)은 물질의 영어 이름(ref.nameEn)으로.

function msdsIsEn() {
  return typeof CHEMIP_LANG !== "undefined" && CHEMIP_LANG === "en";
}

// lang 을 주면 화면 언어 대신 그 언어로(MSDS 내려받기: msds_export_doc.jsx).
function msdsWantEn(lang) {
  return lang ? lang === "en" : msdsIsEn();
}

function msdsItemName(row, lang) {
  if (!row) return "";
  return (msdsWantEn(lang) && MSDS_ITEM_LABELS_EN.names[row.code]) || row.k;
}

function msdsTidy(text) {
  return String(text).replace(/(\w)\(/g, "$1 (").replace(/\s+,/g, ",").replace(/,\s*\)/g, ")").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/\s+([.;])/g, "$1").replace(/\s{2,}/g, " ").trim();
}

// 문장 영어표에서 한 줄을 통째로 찾는다(앞뒤 공백 무시). 없으면 "".
function msdsSentence(line, sentences) {
  return (sentences && sentences[String(line).trim()]) || "";
}

// §15 값 하나(또는 "|" 로 이은 여러 개)
function msdsRegTerm(text, sentences, en = msdsIsEn()) {
  if (!en || !text) return text;
  const whole = msdsSentence(text, sentences);
  if (whole) return whole;
  let out = String(text);
  for (const [re, en] of MSDS_EN_REG_TERMS) out = out.replace(new RegExp(re, "g"), en);
  return msdsTidy(out);
}

function msdsGhsRules() {
  return typeof SAFETY_RULES !== "undefined" ? SAFETY_RULES.ghs : null;
}

// "인화성 액체 : 구분2" → "Flammable liquids : Category 2". 모르는 줄은 그대로.
function msdsClassLine(line, en = msdsIsEn()) {
  const rules = msdsGhsRules();
  if (!en) return line;
  const text = ghpNorm(line);
  if (!rules || !text) return line;
  const key = Object.keys(rules.hazards).find(k => rules.hazards[k].kosha && new RegExp(rules.hazards[k].kosha).test(text));
  if (!key) return line;
  const C = MSDS_ITEM_LABELS_EN.cls;
  const name = MSDS_ITEM_LABELS_EN.hazardNames[key] || rules.hazards[key].en;
  const m = text.match(new RegExp(rules.category_patterns.kosha));
  let cat = "";
  if (key === "lact") return name;
  if (m) {
    const [, c, type, div, unst, lact, gas] = m;
    const gasKey = gas && Object.keys(MSDS_ITEM_LABELS_KO.gasForms).find(k => MSDS_ITEM_LABELS_KO.gasForms[k] === gas);
    cat = c ? C.category(c) : type ? C.type(type) : div ? C.division(div) : unst ? C.unstable : lact ? C.lactation
      : gasKey ? MSDS_ITEM_LABELS_EN.gasForms[gasKey] : "";
    if (key === "stot_se" && c === "3") {
      const s3 = rules.stot_se3 || {};
      if (s3.kosha_narc && text.includes(s3.kosha_narc)) cat += ` (${C.narcotic})`;
      else if (s3.kosha_resp && text.includes(s3.kosha_resp)) cat += ` (${C.respiratory})`;
    }
  }
  return cat ? `${name} : ${cat}` : name;
}

function msdsSignalWord(v) {
  const t = String(v || "").trim();
  const k = Object.keys(MSDS_ITEM_LABELS_KO.signal).find(x => MSDS_ITEM_LABELS_KO.signal[x] === t);
  return k ? MSDS_ITEM_LABELS_EN.signal[k] : v;
}

const MSDS_STATEMENT_RE = /^\s*([HP]\d{3}[A-Za-z]{0,2}(?:\s*\+\s*[HP]\d{3}[A-Za-z]{0,2})*)\s*:\s*([\s\S]*)$/;

// "H225 : …|P301+P310 : …" → 같은 코드의 영어 문구. 문구표에 없는 줄은 그대로.
function msdsStatementLine(line, phrases) {
  const m = MSDS_STATEMENT_RE.exec(line);
  const en = phrases && phrases.en;
  if (!m || !en) return line;
  const code = m[1].replace(/\s+/g, "");
  let text = en[code];
  if (!text) {
    const parts = code.split("+").map(p => en[p]);
    if (parts.every(Boolean)) text = parts.join(" ");
  }
  return text ? `${code} : ${text}` : line;
}

function msdsSplitMap(v, fn) {
  return String(v).split("|").map(fn).join("|");
}

const MSDS_HANGUL_RE = /[가-힣]/;
const MSDS_NAME_CODES = ["A02", "C02"];

// 낱말표로 한 줄을 바꾼다. 한글이 남으면 "" (원문을 쓰게).
function msdsTermLine(line, terms) {
  if (!terms || !terms.length) return "";
  let out = String(line);
  for (const [ko, en] of terms) if (out.includes(ko)) out = out.split(ko).join(` ${en} `);
  return MSDS_HANGUL_RE.test(out) ? "" : msdsTidy(out);
}

// 표시할 값. code 로 종류를 고른다. ref = { phrases: GHS 문구표, sentences: MSDS 문장 영어표, terms: 낱말표, nameEn: 물질 영어 이름,
//   lang: "ko"|"en"(없으면 화면 언어) }.
function msdsValueLine(line, code, ref) {
  if (MSDS_NAME_CODES.includes(code) && ref.nameEn) return ref.nameEn;
  if (code === "B02") return msdsClassLine(line, true);
  if (code === "B0406" || code.startsWith("B0408")) {
    const st = msdsStatementLine(line, ref.phrases);
    if (st !== line) return st;
  }
  if (code.startsWith("O")) return msdsRegTerm(line, ref.sentences, true);
  const whole = msdsSentence(line, ref.sentences);
  if (whole) return whole;
  let out = String(line);
  for (const [re, en] of MSDS_EN_VALUE_TERMS) out = out.replace(new RegExp(re, "g"), en);
  return MSDS_HANGUL_RE.test(out) ? (msdsTermLine(out, ref.terms) || out) : out;
}

function msdsItemValue(row, ref = {}) {
  if (!row || !msdsWantEn(ref.lang) || !row.v) return row ? row.v : "";
  const code = row.code || "";
  if (code === "B0404") return msdsSignalWord(row.v);
  return msdsSplitMap(row.v, l => msdsValueLine(l, code, ref));
}

Object.assign(window, { msdsWantEn, msdsItemName, msdsSentence, msdsTermLine, msdsRegTerm, msdsClassLine, msdsSignalWord, msdsStatementLine, msdsItemValue });
