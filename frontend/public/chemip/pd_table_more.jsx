// 물질 상세 긴 표 접기(디자인 표준 4.6) — 훅 usePdTableFold(줄 목록 → 보일 줄·펼침 상태) + 표 아래 글자 단추 PdTableMore
// ("나머지 N개 보기" / "접기"). 접는 기준·자르기: pdTableFold(pd_table_core.jsx). 문구: PRODUCT_LABELS.table. 스타일: product_sheet.css .pd-table-more
//   const fold = usePdTableFold(rows);  … fold.shown.map(…) …  <PdTableMore fold={fold} />

function usePdTableFold(rows, rules) {
  const [open, setOpen] = React.useState(false);
  const f = pdTableFold(rows, open, rules);
  return { ...f, open, toggle: () => setOpen(v => !v) };
}

function PdTableMore({ fold }) {
  if (!fold || !fold.foldable) return null;
  const T = PRODUCT_LABELS.table;
  return (
    <button type="button" className="pd-textbtn pd-table-more" aria-expanded={fold.open} onClick={fold.toggle}>
      {fold.open ? T.less : T.more(fold.hidden)}
    </button>
  );
}

Object.assign(window, { usePdTableFold, PdTableMore });
