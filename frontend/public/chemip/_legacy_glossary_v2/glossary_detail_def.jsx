// 용어사전 자세한 화면 · "정의" 칸 — 정의 글, 그 아래 단위·근거 법령(국가법령정보센터 링크)·참고·정의 출처. 빈 줄은 그리지 않는다.

function GlossaryDetailDef({ entry }) {
  const L = GLOSSARY_LABELS;
  const s = entry.shown;
  const law = s.law && (entry.lawUrl
    ? <a href={entry.lawUrl} target="_blank" rel="noopener" title={L.lawOpen}>{s.law} <Icon name="ext" size={11} /></a>
    : s.law);
  const rows = [
    ["unit", s.unit],
    ["law", law],
    ["ref", s.ref],
    ["src", L.src[entry.src] || L.src.own],
  ].filter(([, body]) => body);
  return (
    <GlossarySection id="def" title={L.sec.def}>
      <p className="gls-def">{s.def}</p>
      <dl className="gls-facts">
        {rows.map(([k, body]) => (
          <div key={k} className="gls-fact"><dt>{L.field[k]}</dt><dd>{body}</dd></div>
        ))}
      </dl>
    </GlossarySection>
  );
}

Object.assign(window, { GlossaryDetailDef });
