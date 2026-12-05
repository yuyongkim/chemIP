// 계산기 하나의 본문(읽는 면 한 장, 절은 제목 + 선 — 디자인 표준 5.7 순서):
//   머리(이름 h2 + 설명 한 줄) → (주소로 받은 값) → 입력(CalcField·CalcTableField) → 결과(CalcResults) → 결과 표(정의에 table 이 있으면 CalcTableOut)
//   → 이어서 계산(links 가 있으면 CalcNextLinks) → 덧붙임 패널(정의의 panel = window 의 컴포넌트 이름, { def, result } 를 받는다)
//   → 식·주의(CalcNotes) → 근거 문헌·출처 줄(CalcNotesRefs).
// 상태는 이 컴포넌트 안에만 둔다. 검사·환산·계산은 calc_engine.jsx 의 순수 함수. 스타일: calc.css(.calc-form …, 다른 도구 화면과 겹치지 않게).

function CalcForm({ def, prefill, from }) {
  const L = CALC_LABELS;
  const [state, setState] = useState(() => calcInitialState(def, prefill || {}));
  const engine = useCalcEngine(def);   // 정의에 engine 이 있으면 이 계산기를 열 때만 불러온다(calc_form_engine.jsx)
  const result = useMemo(() => calcEvaluate(def, state), [def, state, engine.status]);
  const applied = useMemo(() => calcPrefillApplied(def, prefill), [def, prefill]);
  const choices = calcChoices(def, state);
  const set = (k, v) => setState(s => ({ ...s, [k]: v }));
  return (
    <section className="calc-main calc-form" aria-labelledby="calc-name">
      <header className="calc-head">
        <h2 id="calc-name" className="calc-name">{def.title}</h2>
        <p className="calc-summary">{def.summary}</p>
      </header>
      {applied.length > 0 && (
        <div className="calc-prefill">
          <b>{L.prefill(from)}</b>
          {applied.map(a => <span key={a.key}>{a.label} = {a.value === "" ? "—" : a.value} {a.unit}</span>)}
        </div>
      )}
      <div className="panel calc-panel calc-inputs">
        <h3><b>{L.sections.inputs}</b></h3>
        <div className="body">
          <div className="calc-fields">
            {def.inputs.filter(i => calcVisible(i, choices)).map(i => (i.type === "table"
              ? <CalcTableField key={i.key} input={i} rows={state[i.key]} errors={result.errors} onChange={rows => set(i.key, rows)} choices={choices} />
              : <CalcField key={i.key} input={i} value={state[i.key]} error={result.errors[i.key]} onChange={v => set(i.key, v)} />))}
          </div>
        </div>
      </div>
      {def.engine && <CalcEngineStatus engine={def.engine} status={engine.status} onRetry={engine.retry} />}
      <CalcResults def={def} result={result} />
      {def.table && <CalcTableOut def={def} result={result} />}
      {def.links && <CalcNextLinks def={def} result={result} />}
      {def.panel && window[def.panel] && React.createElement(window[def.panel], { def, result })}
      <CalcNotes def={def} />
      <CalcNotesRefs def={def} />
    </section>
  );
}

Object.assign(window, { CalcForm });
