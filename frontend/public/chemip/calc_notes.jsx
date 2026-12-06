// 계산기 "식" 절 — 정의의 formula 를 번호 붙은 식 블록(모노, --bg-sunken)으로, 그 아래 주의(notes), links 가 배열([{ href, label }])이면
// 관련 화면 글자 링크(→). 함수 links 는 "이어서 계산"(calc_results_next.jsx). 근거 문헌·출처 줄은 다음 절(calc_notes_refs.jsx).

function CalcNotes({ def }) {
  const S = CALC_LABELS.sections;
  return (
    <div className="panel calc-panel calc-notes">
      <h3><b>{S.formula}</b></h3>
      <div className="body">
        <ol className="calc-formula">{def.formula.map(f => <li key={f}>{f}</li>)}</ol>
        {def.notes?.length > 0 && (
          <>
            <div className="calc-sub">{S.notes}</div>
            <ul className="calc-list">{def.notes.map(n => <li key={n}>{n}</li>)}</ul>
          </>
        )}
        {Array.isArray(def.links) && def.links.length > 0 && (
          <div className="calc-links">{def.links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}</div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { CalcNotes });
