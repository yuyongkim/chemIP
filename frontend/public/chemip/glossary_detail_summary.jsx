// 용어사전 자세한 화면 · 요약 목록(GOV.UK summary list 모양: 왼쪽 이름, 오른쪽 값, 줄 사이 1px 선) — 정의 아래 메타 정보와
// "관련 항목" 칸이 같이 쓴다. rows: [[key, 이름, 값(글자 또는 요소)]], 값이 빈 줄은 빠진다.

function GlossarySummaryList({ rows }) {
  const shown = (rows || []).filter(r => r && r[2]);
  if (!shown.length) return null;
  return (
    <dl className="gls-summary">
      {shown.map(([k, name, body]) => (
        <div key={k} className="gls-summary-row"><dt>{name}</dt><dd>{body}</dd></div>
      ))}
    </dl>
  );
}

Object.assign(window, { GlossarySummaryList });
