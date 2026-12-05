// 용어사전 · 머리(처음 화면·목록 공통) — 제목·설명, 찾기 칸, 시험 고르기. 모양은 통합 검색 머리(.ps-*·.us-*)와 같다.
// 찾는 말을 치면 onQuery(글자), 시험을 고르면 onExam(key). 처음 화면과 목록이 같은 머리를 써서 치는 동안 자리가 움직이지 않는다.

function GlossarySearchBox({ q, exam, onQuery, onExam }) {
  const L = GLOSSARY_LABELS;
  return (
    <div className="ps-hero us-hero gls-hero">
      <h1 className="ps-title us-title">{L.title}</h1>
      <p className="muted ps-sub gls-sub">{L.sub}</p>
      <form className="ps-box gls-box" role="search" onSubmit={e => e.preventDefault()}>
        <Icon name="search" size={18} className="ps-box-icon" />
        <input className="ps-input" type="search" value={q} onChange={e => onQuery(e.target.value)}
          placeholder={L.searchPlaceholder} aria-label={L.searchAria} maxLength={GLOSSARY_Q_MAX} />
        <select className="gls-exam" value={exam} onChange={e => onExam(e.target.value)} aria-label={L.field.exams}>
          <option value="">{L.allExams}</option>
          {GLOSSARY_EXAMS.map(x => <option key={x} value={x}>{L.exams[x]}</option>)}
        </select>
      </form>
    </div>
  );
}

Object.assign(window, { GlossarySearchBox });
