// 용어사전 자세한 화면 · "관련 항목"(요약 목록: 관련 용어·관련 계산기·관련 화면, 값은 글자 링크 줄)과 "같은 분류의 다른 용어"(글자 링크 줄).
// 용어 링크는 지금 목록 거르기를 남긴 채 그 용어로 간다(toTerm). 빈 줄·빈 절은 그리지 않는다.

function GlossaryDetailLinks({ entry, see, calcs, same, toTerm, go }) {
  const L = GLOSSARY_LABELS;
  const view = entry.view && L.screens[entry.view] ? entry.view : "";
  const terms = (list) => list.map(e => ({ key: e.key, name: e.shown.term, to: toTerm(e.key) }));
  const rows = [
    ["see", L.field.see, see.length > 0 && <GlossaryLinkRow items={terms(see)} go={go} />],
    ["calc", L.field.calc, calcs.length > 0 && <GlossaryLinkRow items={calcs.map(d => ({ key: d.key, name: d.title, href: calcHref(d.key) }))} />],
    ["view", L.field.view, view && <a className="gls-link" href={`?view=${view}`}>{L.screens[view]}</a>],
  ];
  return (
    <>
      {rows.some(r => r[2]) && (
        <GlossarySection id="related" title={L.sec.related}>
          <GlossarySummaryList rows={rows} />
        </GlossarySection>
      )}
      {same.length > 0 && (
        <GlossarySection id="same" title={L.sec.sameCat(L.cats[entry.cat])}>
          <GlossaryLinkRow items={terms(same)} go={go} />
        </GlossarySection>
      )}
    </>
  );
}

Object.assign(window, { GlossaryDetailLinks });
