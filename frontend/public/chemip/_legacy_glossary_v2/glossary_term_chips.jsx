// 용어사전 · 용어 단추 줄 — 항목 목록을 단추(링크)로. toTerm(key) = 누르면 갈 화면 상태. 처음 화면 "자주 찾는 용어"·자세한 화면 관련 용어가 쓴다.

function GlossaryTermChips({ list, toTerm, go }) {
  return (
    <ul className="gls-chips">
      {list.map(e => (
        <li key={e.key}><GlossaryNavLink to={toTerm(e.key)} go={go} className="chip gls-chip">{e.shown.term}</GlossaryNavLink></li>
      ))}
    </ul>
  );
}

Object.assign(window, { GlossaryTermChips });
