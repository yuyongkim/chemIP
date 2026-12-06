// 용어사전 목록 · 머리 줄 — 보이는 수(읽어 주기), 걸린 거르기(시험·첫 글자, 글자 단추 "×"로 풀기), "전체 용어사전으로",
// 그 아래 분류 글자 링크 줄(전체 + 분류 이름·수, 고른 분류는 밑줄 — 디자인 표준 5.5). 수가 0인 분류는 고른 것이 아니면 빠진다.

function GlossaryListToolbar({ st, go, count, total }) {
  const L = GLOSSARY_LABELS;
  const catCounts = React.useMemo(() => glCatCounts(glFilter(GLOSSARY_ENTRIES, { exam: st.exam })), [st.exam]);
  const base = { ...st, term: "" };
  const filters = [
    st.exam && { k: "exam", name: L.exams[st.exam], to: { ...base, exam: "" } },
    st.letter && { k: "letter", name: L.filterLetter(st.letter), to: { ...base, letter: "" } },
  ].filter(Boolean);
  const cats = [
    { key: "all", name: L.allCats, to: { ...base, cat: "" }, current: !st.cat },
    ...GLOSSARY_CAT_ORDER.filter(k => catCounts[k] || st.cat === k)
      .map(k => ({ key: k, name: L.cats[k], n: catCounts[k] || 0, to: { ...base, cat: k }, current: st.cat === k })),
  ];
  return (
    <div className="gls-list-bar">
      <div className="gls-list-head">
        <span className="gls-list-count" aria-live="polite">{L.count(count, total)}</span>
        {filters.map(c => (
          <GlossaryNavLink key={c.k} to={c.to} go={go} className="gls-filter" label={L.filterRemove(c.name)}>
            {c.name} <span aria-hidden="true">×</span>
          </GlossaryNavLink>
        ))}
        <GlossaryNavLink to={glHomeState()} go={go} className="gls-reset">{L.reset}</GlossaryNavLink>
      </div>
      <GlossaryLinkRow items={cats} go={go} label={L.catSelect} className="gls-cats-row" />
    </div>
  );
}

Object.assign(window, { GlossaryListToolbar });
