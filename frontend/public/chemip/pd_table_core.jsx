// 물질 상세 표 규칙(2026-12-06 디자인 표준 4.6) 순수 함수 — React·문구 없음.
// - PD_TABLE_RULES: 긴 표 접기 기준 한 곳(foldOver 줄을 넘으면 처음 preview 줄만, 나머지는 "나머지 N개 보기")
// - pdTableFold: 줄 목록 + 펼침 여부 → { shown, hidden, foldable }
// - pdCell: 빈 값(null·undefined·빈 글자) → "—"(빈 칸을 비워 두지 않는다)
// 모양(숫자 열 오른쪽·tabular-nums, 머리 행 붙임, 출처 꼬리표 마지막 열)은 product_sheet.css 의 공용 클래스
// (.pd-table-scroll · th/td.num · .pd-table-tag), 펼침 단추는 pd_table_more.jsx.

const PD_TABLE_RULES = { foldOver: 12, preview: 10 };
const PD_TABLE_EMPTY = "—";

function pdTableFold(rows, open, rules = PD_TABLE_RULES) {
  const all = Array.isArray(rows) ? rows : [];
  const foldable = all.length > rules.foldOver;
  if (!foldable || open) return { shown: all, hidden: 0, foldable };
  return { shown: all.slice(0, rules.preview), hidden: all.length - rules.preview, foldable };
}

function pdCell(v) {
  return v == null || String(v).trim() === "" ? PD_TABLE_EMPTY : v;
}

Object.assign(window, { PD_TABLE_RULES, PD_TABLE_EMPTY, pdTableFold, pdCell });
