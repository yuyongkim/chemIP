// 용어사전 자세한 화면(?view=glossary&term=<key>) — 맨 위 "목록으로"(거르기가 있으면 그 목록, 없으면 처음 화면) 다음에
// 머리 → 정의 → 계산식 → 실무 활용 → 자주 묻는 질문 → 관련 항목 → 같은 분류의 다른 용어 순서. 내용 없는 칸은 빠진다.
// 자료 고르기는 glossary_screen_core.jsx(gl*), 실무 안내는 glossaryGuide(glossary_guide_registry.jsx), 계산기는 CALC_REGISTRY.

function GlossaryDetail({ st, entry, go, onBack, headRef }) {
  const L = GLOSSARY_LABELS;
  const S = GLOSSARY_SCREEN;
  const data = React.useMemo(() => {
    const see = glSeeEntries(GLOSSARY_ENTRIES, entry);
    return {
      see,
      formulas: glCalcsForTerm(entry, CALC_REGISTRY, S.calcMax),
      calcs: glCalcsForTerm(entry, CALC_REGISTRY, S.calcLinksMax),
      guide: glGuideParts(glossaryGuide(entry.key, CHEMIP_LANG)),
      same: glSameCat(GLOSSARY_ENTRIES, entry, S.sameCatMax, see.map(e => e.key)),
    };
  }, [entry]);
  const back = glBackState(st);
  const toTerm = (key) => ({ ...st, term: key });
  return (
    <article className="gls-detail">
      <GlossaryNavLink to={back} go={onBack} className="gls-back">
        <Icon name="chev" size={13} className="gls-back-icon" /> {glScreenMode(back, false) === "list" ? L.back.list : L.back.home}
      </GlossaryNavLink>
      <GlossaryDetailHead entry={entry} headRef={headRef} />
      <GlossaryDetailDef entry={entry} />
      <GlossaryDetailFormulas calcs={data.formulas} />
      <GlossaryDetailGuide parts={data.guide} />
      <GlossaryDetailLinks entry={entry} see={data.see} calcs={data.calcs} same={data.same} toTerm={toTerm} go={go} />
      <p className="muted gls-note">{L.note}</p>
    </article>
  );
}

Object.assign(window, { GlossaryDetail });
