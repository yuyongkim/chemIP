// 용어사전 처음 화면 · "자주 찾는 용어" 단추 줄 — key 는 GLOSSARY_POPULAR_KEYS(glossary_screen_data.jsx), 없는 key 는 빠진다.

function GlossaryPopular({ go }) {
  const L = GLOSSARY_LABELS;
  const picks = React.useMemo(() => glPicks(GLOSSARY_ENTRIES, GLOSSARY_POPULAR_KEYS), []);
  if (!picks.length) return null;
  return (
    <section className="gls-block" aria-labelledby="gls-h-popular">
      <h2 id="gls-h-popular" className="gls-h2">{L.home.popular}</h2>
      <GlossaryTermChips list={picks} toTerm={k => ({ ...glHomeState(), term: k })} go={go} />
    </section>
  );
}

Object.assign(window, { GlossaryPopular });
