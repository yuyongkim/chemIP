// 계산기 "근거 문헌" 절 — 정의의 reference 번호 목록과 그 끝의 출처 줄(--t-xs, 디자인 표준 4.5 "출처·갱신 줄", 5.7 순서의 마지막).
// 출처 줄 끝에 "식 수정일" — 정의 파일의 마지막 변경 날짜(CALC_DATES, 생성 파일 calc_dates_data.jsx). 날짜가 없으면 적지 않는다.
// 문구: CALC_LABELS.sourceLine·formulaDate.

function CalcNotesRefs({ def }) {
  const L = CALC_LABELS;
  const refs = def.reference || [];
  const date = (window.CALC_DATES || {})[def.key];
  return (
    <div className="panel calc-panel calc-refs-sec">
      <h3><b>{L.sections.refs}</b></h3>
      <div className="body">
        {refs.length > 0 && <ol className="calc-list calc-refs">{refs.map(r => <li key={r}>{r}</li>)}</ol>}
        <p className="calc-srcline">{L.sourceLine(refs.length)}{date && <> · <time dateTime={date}>{L.formulaDate(date)}</time></>}</p>
      </div>
    </div>
  );
}

Object.assign(window, { CalcNotesRefs });
