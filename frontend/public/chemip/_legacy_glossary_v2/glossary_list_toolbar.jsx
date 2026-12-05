// 용어사전 목록 · 머리 줄 — 보이는 수(읽어 주기), 분류 고르기, 걸린 거르기(시험·첫 글자, 눌러서 풀기), "전체 용어사전으로".

function GlossaryListToolbar({ st, go, count, total }) {
  const L = GLOSSARY_LABELS;
  const catCounts = React.useMemo(() => glCatCounts(glFilter(GLOSSARY_ENTRIES, { exam: st.exam })), [st.exam]);
  const base = { ...st, term: "" };
  const chips = [
    st.exam && { k: "exam", name: L.exams[st.exam], to: { ...base, exam: "" } },
    st.letter && { k: "letter", name: L.filterLetter(st.letter), to: { ...base, letter: "" } },
  ].filter(Boolean);
  return (
    <div className="gls-list-bar">
      <div className="gls-list-count" aria-live="polite">{L.count(count, total)}</div>
      <select className="gls-cat-select" value={st.cat} aria-label={L.catSelect}
        onChange={e => go({ ...base, cat: e.target.value })}>
        <option value="">{L.allCats}</option>
        {GLOSSARY_CAT_ORDER.map(k => <option key={k} value={k}>{`${L.cats[k]} (${catCounts[k] || 0})`}</option>)}
      </select>
      {chips.map(c => (
        <GlossaryNavLink key={c.k} to={c.to} go={go} className="chip accent gls-filter" label={L.filterRemove(c.name)}>
          {c.name} <Icon name="close" size={11} />
        </GlossaryNavLink>
      ))}
      <GlossaryNavLink to={glHomeState()} go={go} className="gls-reset">{L.reset}</GlossaryNavLink>
    </div>
  );
}

Object.assign(window, { GlossaryListToolbar });
