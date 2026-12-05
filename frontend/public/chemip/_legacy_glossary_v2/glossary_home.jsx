// 용어사전 처음 화면(찾는 말·분류·시험·글자 모두 없을 때) — 자주 찾는 용어, 분류 타일, 첫 글자 색인. 전체 목록은 보이지 않는다.

function GlossaryHome({ go }) {
  const counts = React.useMemo(() => glLetterCounts(GLOSSARY_ENTRIES), []);
  return (
    <div className="gls-home">
      <GlossaryPopular go={go} />
      <GlossaryCatTiles go={go} />
      <GlossaryInitialGrid base={glHomeState()} letter="" counts={counts} go={go} titled />
    </div>
  );
}

Object.assign(window, { GlossaryHome });
