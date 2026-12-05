// 용어사전 처음 화면 · 분류 목록 — 분류 이름 + 용어 수를 2~3단 글자 목록으로(카드·설명 없음, 디자인 표준 5.5).
// 수는 그 분류의 전체 용어(정적 /glossary/ 화면의 분류 수와 같은 기준). 이름을 누르면 그 분류 목록(cat=)으로 간다.

function GlossaryHomeCats({ go }) {
  const L = GLOSSARY_LABELS;
  const cats = React.useMemo(() => glCatTiles(GLOSSARY_ENTRIES, GLOSSARY_CAT_ORDER, 0), []);
  return (
    <GlossarySection id="cats" title={L.home.cats} meta={L.homeTotal(GLOSSARY_ENTRIES.length)}>
      <ul className="gls-catlist">
        {cats.map(t => (
          <li key={t.k}>
            <GlossaryNavLink to={{ ...glHomeState(), cat: t.k }} go={go} className="gls-link" label={L.catOpen(L.cats[t.k], t.count)}>
              {L.cats[t.k]}
            </GlossaryNavLink>
            <span className="gls-link-n" aria-hidden="true">{t.count.toLocaleString(CHEMIP_LANG === "en" ? "en-US" : "ko-KR")}</span>
          </li>
        ))}
      </ul>
    </GlossarySection>
  );
}

Object.assign(window, { GlossaryHomeCats });
