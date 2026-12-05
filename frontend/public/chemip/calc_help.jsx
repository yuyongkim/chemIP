// 계산기 입력 칸 아래 한 줄 도움말(디자인 표준 5.7 — 칸 이름 옆 "?" 단추 대신) — 순수 함수, React 없음.
//   calcHelpText(input, terms) → 칸의 hint 가 있으면 그것, 없으면 용어 설명 terms[input.term].def 의 첫 문장, 둘 다 없으면 "".
//   calcHelpTerm(input, terms) → 용어 설명이 있으면 그 key(칸 아래 "용어 설명 →" 링크), 없으면 "".
// terms 는 TERM_GLOSSARY(term_glossary.jsx). 시험: frontend/scripts/tests/test_calculators.cjs

const CALC_HELP_SENTENCE = /^(.+?[.!?。])(?:\s|$)/;

function calcFirstSentence(text) {
  const t = String(text || "").trim();
  const m = CALC_HELP_SENTENCE.exec(t);
  return m ? m[1] : t;
}

function calcHelpTerm(input, terms) {
  const k = input && input.term;
  return k && terms && terms[k] ? k : "";
}

function calcHelpText(input, terms) {
  if (!input) return "";
  if (input.hint) return String(input.hint);
  const k = calcHelpTerm(input, terms);
  return k ? calcFirstSentence(terms[k].def) : "";
}

Object.assign(window, { CALC_HELP_SENTENCE, calcFirstSentence, calcHelpTerm, calcHelpText });
