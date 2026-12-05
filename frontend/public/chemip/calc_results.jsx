// 계산 결과 절 — 출력 줄(값: 모노 --t-xl·자릿수 맞춤, 단위 --t-sm 또는 단위 고르기, term 이 있으면 용어 설명), 경고, 계산 오류.
// 판정 줄(calcVerdictTone, calc_verdict.jsx)은 상태 배지로 그린다(디자인 표준 4.5 ②·5.7). 표시 단위 환산은 calcConvert, 숫자 표기는 calcFormatNumber.
// 출력 type: "table" 은 결과 표(CalcOutTable, calc_out_table.jsx)로 그린다.
// 정의에 chart(values, outputs) 가 있으면 결과 아래에 그래프(CalcChart, calc_chart.jsx)를 그린다(calcChartFor).

// 결과 값 칸 — tone: null(보통 줄) | 판정 배지 색("" = 무채색)
function CalcResultValue({ o, val, tone, unit, onUnit }) {
  if (tone !== null) return <span className="calc-out-v"><span className={`calc-badge${tone ? ` is-${tone}` : ""}`}>{val}</span></span>;
  if (o.type === "text") return <span className="calc-out-v is-text">{val}</span>;
  return (
    <>
      <span className="calc-out-v mono tnum">{calcFormatNumber(o.dim ? calcConvert(o.dim, val, o.unit, unit) : val, o.digits)}</span>
      <span className="calc-out-u">
        {o.dim
          ? <CalcUnitSelect dim={o.dim} unit={unit} label={o.label} onChange={onUnit} />
          : o.unit === "—" ? null : o.unit}
      </span>
    </>
  );
}

function CalcResults({ def, result }) {
  const L = CALC_LABELS;
  const [units, setUnits] = useState(() => Object.fromEntries(def.outputs.filter(o => o.dim).map(o => [o.key, o.show || o.unit])));
  const outs = result.outputs ? def.outputs.filter(o => result.outputs[o.key] != null) : [];
  const chart = calcChartFor(def, result);
  return (
    <div className="panel calc-panel calc-results" aria-live="polite">
      <h3><b>{L.sections.results}</b></h3>
      <div className="body">
        {result.error && <div className="calc-alert is-hazard">{result.error}</div>}
        {!result.outputs && !result.error && <div className="calc-wait">{L.waiting}</div>}
        {outs.map(o => {
          const val = result.outputs[o.key];
          if (o.type === "table") return <CalcOutTable key={o.key} label={o.label} term={o.term} table={val} />;
          return (
            <div key={o.key} className={`calc-out${o.dim ? " has-select" : ""}${o.type === "text" ? " is-text" : ""}`}>
              <span className="calc-out-k">{o.label}{o.term && <TermHint term={o.term} />}</span>
              <CalcResultValue o={o} val={val} tone={calcVerdictTone(o, result.outputs, result.values)} unit={units[o.key]}
                onUnit={u => setUnits(s => ({ ...s, [o.key]: u }))} />
            </div>
          );
        })}
        {result.outputs && result.warnings.map(w => <div key={w} className="calc-alert is-warn">{w}</div>)}
        {chart && <CalcChart {...chart} />}
      </div>
    </div>
  );
}

Object.assign(window, { CalcResults, CalcResultValue });
