// 용어사전 처음 화면 · 분류 타일 — 분류 이름·용어 수·예시 용어 몇 개(glCatTiles). 타일을 누르면 그 분류 목록, 예시 용어는 그 용어로.
// 타일 전체가 눌리도록 이름 링크를 타일 위로 펼치고(::after), 예시 용어 링크만 그 위에 둔다(링크 안에 링크를 넣지 않는다).

function GlossaryCatTiles({ go }) {
  const L = GLOSSARY_LABELS;
  const tiles = React.useMemo(() => glCatTiles(GLOSSARY_ENTRIES, GLOSSARY_CAT_ORDER, GLOSSARY_SCREEN.catSamples), []);
  return (
    <section className="gls-block" aria-labelledby="gls-h-cats">
      <h2 id="gls-h-cats" className="gls-h2">{L.home.cats}</h2>
      <ul className="gls-tiles">
        {tiles.map(t => (
          <li key={t.k} className="gls-tile">
            <GlossaryNavLink to={{ ...glHomeState(), cat: t.k }} go={go} className="gls-tile-main" label={L.catOpen(L.cats[t.k], t.count)}>
              <span className="gls-tile-name">{L.cats[t.k]}</span>
              <span className="gls-tile-count">{L.catTerms(t.count)}</span>
            </GlossaryNavLink>
            <ul className="gls-tile-samples">
              {t.samples.map(e => (
                <li key={e.key}>
                  <GlossaryNavLink to={{ ...glHomeState(), term: e.key }} go={go} className="gls-tile-sample">{e.shown.term}</GlossaryNavLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

Object.assign(window, { GlossaryCatTiles });
