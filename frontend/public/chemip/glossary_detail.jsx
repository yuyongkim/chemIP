// 용어사전 자세한 화면(?view=glossary&term=<key>) — 맨 위 "목록으로"(거르기가 있으면 그 목록, 없으면 처음 화면) 다음에 읽는 면 한 장:
// 머리(경로·주소 복사·h1) → 정의(+ 요약 목록) → 실무 활용 → 자주 묻는 질문 → 계산식 → 관련 항목 → 같은 분류의 다른 용어 → 고지 줄
// (디자인 표준 4.7·5.6, 정적 /glossary/<용어> 화면과 같은 순서). 내용 없는 절은 빠진다.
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
      ask: glAskHref(entry, typeof APP_SCREENS !== "undefined" ? APP_SCREENS : []),
      same: glSameCat(GLOSSARY_ENTRIES, entry, S.sameCatMax, see.map(e => e.key)),
    };
  }, [entry]);
  const back = glBackState(st);
  const toTerm = (key) => ({ ...st, term: key });
  return (
    <article className="gls-detail">
      <GlossaryNavLink to={back} go={onBack} className="gls-back">
        <span aria-hidden="true">← </span>{glScreenMode(back, false) === "list" ? L.back.list : L.back.home}
      </GlossaryNavLink>
      <div className="gls-sheet">
        <GlossaryDetailHead entry={entry} headRef={headRef} go={go} />
        <GlossaryDetailDef entry={entry} />
        <GlossaryDetailGuide parts={data.guide} askHref={data.ask} />
        <GlossaryDetailFormulas calcs={data.formulas} />
        <GlossaryDetailLinks entry={entry} see={data.see} calcs={data.calcs} same={data.same} toTerm={toTerm} go={go} />
        <p className="gls-foot">{L.note}</p>
      </div>
    </article>
  );
}

Object.assign(window, { GlossaryDetail });
