// 용어사전 자세한 화면 · "계산식" 절 — 이 용어를 쓰는 계산기(glCalcsForTerm, 최대 GLOSSARY_SCREEN.calcMax 개)마다
// 계산기 이름(h3), 번호 붙은 식 블록(모노, --bg-sunken), "계산기에서 열기 →" 글자 링크(디자인 표준 5.6).
// 식 글은 계산기 정의(calc_<이름>.jsx 의 formula)를 그대로 보인다. 줄이 많으면 앞 몇 줄 + "계산기에서 전체 식 보기 →".

function GlossaryDetailFormulas({ calcs }) {
  const L = GLOSSARY_LABELS;
  if (!calcs.length) return null;
  return (
    <GlossarySection id="formula" title={L.sec.formula}>
      {calcs.map(def => {
        const f = glFormulaLines(def, GLOSSARY_SCREEN.formulaLines);
        return (
          <div key={def.key} className="gls-calc">
            <h3 className="gls-h3">{def.title}</h3>
            {f.lines.length > 0 && <ol className="gls-fx">{f.lines.map((x, i) => <li key={i}>{x}</li>)}</ol>}
            <a className="gls-go" href={calcHref(def.key)}>{f.more ? L.formulaMore : L.openCalc}</a>
          </div>
        );
      })}
    </GlossarySection>
  );
}

Object.assign(window, { GlossaryDetailFormulas });
