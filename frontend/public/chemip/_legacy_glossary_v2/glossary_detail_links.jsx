// 용어사전 자세한 화면 · "관련 항목"(관련 용어 단추·관련 계산기·관련 화면)과 "같은 분류의 다른 용어" 칸.
// 용어 링크(GlossaryTermChips)는 지금 목록 거르기를 남긴 채 그 용어로 간다(toTerm). 빈 줄·빈 칸은 그리지 않는다.

function GlossaryDetailLinks({ entry, see, calcs, same, toTerm, go }) {
  const L = GLOSSARY_LABELS;
  const view = entry.view && L.screens[entry.view] ? entry.view : "";
  const rows = [
    see.length > 0 && ["see", <GlossaryTermChips list={see} toTerm={toTerm} go={go} />],
    calcs.length > 0 && ["calc", <ul className="gls-links">{calcs.map(d => <li key={d.key}><a href={calcHref(d.key)}>{d.title}</a></li>)}</ul>],
    view && ["view", <a href={`?view=${view}`}>{L.screens[view]}</a>],
  ].filter(Boolean);
  return (
    <>
      {rows.length > 0 && (
        <GlossarySection id="related" title={L.sec.related}>
          <dl className="gls-facts">
            {rows.map(([k, body]) => <div key={k} className="gls-fact"><dt>{L.field[k]}</dt><dd>{body}</dd></div>)}
          </dl>
        </GlossarySection>
      )}
      {same.length > 0 && (
        <GlossarySection id="same" title={L.sec.sameCat(L.cats[entry.cat])}>
          <GlossaryTermChips list={same} toTerm={toTerm} go={go} />
        </GlossarySection>
      )}
    </>
  );
}

Object.assign(window, { GlossaryDetailLinks });
