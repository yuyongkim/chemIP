// 용어사전 목록 · 줄 하나 — 이름(찾는 말 강조)·다른 언어 이름·분류 라벨(바탕·테두리 없는 글자, 디자인 표준 4.5 ③)·정의 두 줄.
// 줄 전체가 그 용어의 자세한 화면 링크. 줄 사이는 1px 선(헤어라인 목록).

function GlossaryListRow({ entry, to, go, query }) {
  const L = GLOSSARY_LABELS;
  const other = glOtherName(entry, CHEMIP_LANG);
  return (
    <li className="gls-row-item">
      <GlossaryNavLink to={to} go={go} className="gls-row" id={`gls-row-${entry.key}`}>
        <span className="gls-row-head">
          <span className="gls-row-term"><UsMark text={entry.shown.term} query={query} /></span>
          {other && <span className="gl-other" lang={CHEMIP_LANG === "en" ? "ko" : "en"}>{other}</span>}
          <span className="gls-row-cat">{L.cats[entry.cat]}</span>
        </span>
        <span className="gls-row-def">{entry.shown.def}</span>
      </GlossaryNavLink>
    </li>
  );
}

Object.assign(window, { GlossaryListRow });
