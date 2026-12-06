// 용어사전 목록(찾는 말·분류·시험·첫 글자 중 하나라도 있을 때) — 머리 줄, (글자를 골랐으면) 글자 색인, 헤어라인 줄 목록을 limit 개까지,
// 남으면 "더 보기" 글자 단추. 줄을 누르면 그 용어의 자세한 화면(term=)으로 간다(거르기는 주소에 남아 "목록으로"가 여기로 돌아온다).

function GlossaryList({ st, go, results, limit, onMore }) {
  const L = GLOSSARY_LABELS;
  const letterCounts = React.useMemo(
    () => (st.letter ? glLetterCounts(glFilter(GLOSSARY_ENTRIES, { cat: st.cat, exam: st.exam })) : {}),
    [st.letter, st.cat, st.exam]);
  const shown = results.slice(0, limit);
  const left = results.length - shown.length;
  return (
    <div className="gls-list">
      <GlossaryListToolbar st={st} go={go} count={results.length} total={GLOSSARY_ENTRIES.length} />
      {st.letter && <GlossaryInitialGrid base={{ ...st, q: "" }} letter={st.letter} counts={letterCounts} go={go} />}
      {shown.length
        ? <ul className="gls-rows" aria-label={L.listAria}>
            {shown.map(e => <GlossaryListRow key={e.key} entry={e} to={{ ...st, term: e.key }} go={go} query={st.q} />)}
          </ul>
        : <p className="gls-note">{L.empty}</p>}
      {left > 0 && (
        <button type="button" className="gls-more" onClick={onMore}>{L.more(left)}</button>
      )}
    </div>
  );
}

Object.assign(window, { GlossaryList });
