// 계산기 입력 칸 하나 — 수치(단위는 칸 오른쪽 안쪽: 고를 수 있으면 CalcUnitSelect, 아니면 글자) 또는 선택(.seg, select: true 면 펼침 목록).
// 칸 아래 한 줄 도움말(calcHelpText: hint 또는 용어 설명 첫 문장) + 용어가 있으면 "용어 설명 →" 링크(디자인 표준 5.7, "?" 단추 대신).
// 값이 틀리면 도움말 자리에 오류 문구.

function CalcFieldHelp({ id, input, error }) {
  const L = CALC_LABELS.help;
  if (error) return <p id={id} className="calc-err">{error}</p>;
  const text = calcHelpText(input, TERM_GLOSSARY);
  const term = calcHelpTerm(input, TERM_GLOSSARY);
  if (!text && !term) return null;
  return (
    <p id={id} className="calc-help">
      {text}{text && term ? " " : ""}{term && <a className="calc-help-link" href={glossaryHref(term)}>{L.more}</a>}
    </p>
  );
}

function CalcField({ input, value, error, onChange }) {
  const id = `calc-in-${input.key}`;
  const helpId = error || calcHelpText(input, TERM_GLOSSARY) || calcHelpTerm(input, TERM_GLOSSARY) ? `${id}-help` : undefined;
  if (input.type === "choice" && input.select) {   // 고를 것이 많으면(select: true) 펼침 목록
    return (
      <div className="calc-field calc-field-choice">
        <label className="calc-label" htmlFor={id}>{input.label}</label>
        <select id={id} className="calc-unit calc-select" value={value} aria-describedby={helpId} onChange={e => onChange(e.target.value)}>
          {input.options.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}
        </select>
        <CalcFieldHelp id={helpId} input={input} />
      </div>
    );
  }
  if (input.type === "choice") {
    return (
      <div className="calc-field calc-field-choice">
        <span className="calc-label">{input.label}</span>
        <div className="seg calc-seg" role="group" aria-label={input.label} aria-describedby={helpId}>
          {input.options.map(o => (
            <button key={o.v} type="button" aria-pressed={value === o.v} onClick={() => onChange(o.v)}>{o.label}</button>
          ))}
        </div>
        <CalcFieldHelp id={helpId} input={input} />
      </div>
    );
  }
  return (
    <div className="calc-field">
      <label className="calc-label" htmlFor={id}>{input.label}</label>
      <div className={`calc-control${error ? " is-invalid" : ""}`}>
        <input
          id={id}
          className="calc-input mono tnum"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value.raw}
          aria-invalid={Boolean(error)}
          aria-describedby={helpId}
          onChange={e => onChange({ ...value, raw: e.target.value })}
        />
        {input.dim
          ? <CalcUnitSelect dim={input.dim} unit={value.unit} label={input.label} onChange={u => onChange({ ...value, unit: u })} />
          : input.unit && input.unit !== "—" ? <span className="calc-unit-text">{input.unit}</span> : null}
      </div>
      <CalcFieldHelp id={helpId} input={input} error={error} />
    </div>
  );
}

Object.assign(window, { CalcField, CalcFieldHelp });
