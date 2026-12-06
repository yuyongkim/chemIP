// 용어사전 목록 · 줄 하나 — 이름(찾는 말 강조)·다른 언어 이름·분류 라벨(바탕·테두리 없는 글자, 디자인 표준 4.5 ③)·정의 두 줄.
// 찾는 말이 이름·정의가 아니라 자주 묻는 질문에서 맞았으면 그 질문 한 줄(glFaqHit)을 정의 아래에 보인다.
// 줄 전체가 그 용어의 자세한 화면 링크. 줄 사이는 1px 선(헤어라인 목록).

function GlossaryListRow({ entry, to, go, query }) {
  const L = GLOSSARY_LABELS;
  const other = glOtherName(entry, CHEMIP_LANG);
  const hit = glFaqHit(entry, query);
  return (
    <li className="gls-row-item">
      <GlossaryNavLink to={to} go={go} className="gls-row" id={`gls-row-${entry.key}`}>
        <span className="gls-row-head">
          <span className="gls-row-term"><UsMark text={entry.shown.term} query={query} /></span>
          {other && <span className="gl-other" lang={CHEMIP_LANG === "en" ? "ko" : "en"}>{other}</span>}
          <span className="gls-row-cat">{L.cats[entry.cat]}</span>
        </span>
        <span className="gls-row-def">{entry.shown.def}</span>
        {hit && <span className="gls-row-faq"><span className="gls-row-faq-k">{L.faqHit}</span><UsMark text={hit.q} query={query} /></span>}
      </GlossaryNavLink>
    </li>
  );
}

Object.assign(window, { GlossaryListRow });
