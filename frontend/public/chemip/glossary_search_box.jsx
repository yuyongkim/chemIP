// 용어사전 · 머리(처음 화면·목록 공통) — 왼쪽 정렬 제목·설명, 찾기 칸, 시험 고르기(디자인 표준 5.5). 스타일: glossary.css(.gls-hero·.gls-search).
// 찾는 말을 치면 onQuery(글자), 시험을 고르면 onExam(key). 처음 화면과 목록이 같은 머리를 써서 치는 동안 자리가 움직이지 않는다.

function GlossarySearchBox({ q, exam, onQuery, onExam }) {
  const L = GLOSSARY_LABELS;
  return (
    <header className="gls-hero">
      <h1 className="gls-title">{L.title}</h1>
      <p className="gls-sub">{L.sub}</p>
      <form className="gls-search" role="search" onSubmit={e => e.preventDefault()}>
        <div className="gls-box">
          <Icon name="search" size={16} className="gls-box-icon" />
          <input className="gls-input" type="search" value={q} onChange={e => onQuery(e.target.value)}
            placeholder={L.searchPlaceholder} aria-label={L.searchAria} maxLength={GLOSSARY_Q_MAX} />
        </div>
        <select className="gls-exam" value={exam} onChange={e => onExam(e.target.value)} aria-label={L.field.exams}>
          <option value="">{L.allExams}</option>
          {GLOSSARY_EXAMS.map(x => <option key={x} value={x}>{L.exams[x]}</option>)}
        </select>
      </form>
    </header>
  );
}

Object.assign(window, { GlossarySearchBox });
