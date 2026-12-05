// 용어사전 처음 화면 · "자주 찾는 용어" 글자 링크 줄 — key 는 GLOSSARY_POPULAR_KEYS(glossary_screen_data.jsx), 없는 key 는 빠진다.

function GlossaryPopular({ go }) {
  const L = GLOSSARY_LABELS;
  const items = React.useMemo(() => glPicks(GLOSSARY_ENTRIES, GLOSSARY_POPULAR_KEYS)
    .map(e => ({ key: e.key, name: e.shown.term, to: { ...glHomeState(), term: e.key } })), []);
  if (!items.length) return null;
  return (
    <GlossarySection id="popular" title={L.home.popular}>
      <GlossaryLinkRow items={items} go={go} />
    </GlossarySection>
  );
}

Object.assign(window, { GlossaryPopular });
