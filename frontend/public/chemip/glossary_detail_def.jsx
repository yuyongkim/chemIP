// 용어사전 자세한 화면 · 정의 — 정의 리드 글(--t-lg), 그 아래 요약 목록(다른 이름·단위·근거 조문·참고·시험·정의 출처).
// 근거 조문은 국가법령정보센터 외부 링크(↗). 빈 줄은 그리지 않는다(GlossarySummaryList).

function GlossaryDetailDef({ entry }) {
  const L = GLOSSARY_LABELS;
  const s = entry.shown;
  const aliases = glAliases(entry, CHEMIP_LANG);
  const exams = (entry.exams || []).filter(x => L.exams[x]).map(x => L.exams[x]);
  const law = s.law && (entry.lawUrl
    ? <a className="gls-ext" href={entry.lawUrl} target="_blank" rel="noopener" title={L.lawOpen}>{s.law}</a>
    : s.law);
  const rows = [
    ["alias", L.field.alias, aliases.join(" · ")],
    ["unit", L.field.unit, s.unit && <span className="mono">{s.unit}</span>],
    ["law", L.field.law, law],
    ["ref", L.field.ref, s.ref],
    ["exams", L.field.exams, exams.join(" · ")],
    ["src", L.field.src, L.src[entry.src] || L.src.own],
  ];
  return (
    <section className="gls-sec gls-def-sec" aria-label={L.sec.def}>
      <p className="gls-def">{s.def}</p>
      <GlossarySummaryList rows={rows} />
    </section>
  );
}

Object.assign(window, { GlossaryDetailDef });
