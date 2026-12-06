// 용어사전 자세한 화면 · "계산식" 칸 — 이 용어를 쓰는 계산기(glCalcsForTerm, 최대 GLOSSARY_SCREEN.calcMax 개)의 식 줄과 계산기 열기 링크.
// 식 글은 계산기 정의(calc_<이름>.jsx 의 formula)를 그대로 보인다. 줄이 많으면 앞 몇 줄 + "계산기에서 전체 식 보기".

function GlossaryDetailFormulas({ calcs }) {
  const L = GLOSSARY_LABELS;
  if (!calcs.length) return null;
  return (
    <GlossarySection id="formula" title={L.sec.formula}>
      <div className="gls-calcs">
        {calcs.map(def => {
          const f = glFormulaLines(def, GLOSSARY_SCREEN.formulaLines);
          return (
            <div key={def.key} className="gls-calc">
              <h3 className="gls-h3">{def.title}</h3>
              {f.lines.length > 0 && <div className="calc-formula gls-formula">{f.lines.map((x, i) => <div key={i}>{x}</div>)}</div>}
              <a className="gls-calc-open" href={calcHref(def.key)}>
                <Icon name="chev" size={11} /> {f.more ? L.formulaMore : L.openCalc(def.title)}
              </a>
            </div>
          );
        })}
      </div>
    </GlossarySection>
  );
}

Object.assign(window, { GlossaryDetailFormulas });
