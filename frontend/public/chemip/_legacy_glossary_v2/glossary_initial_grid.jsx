// 용어사전 · 첫 글자 색인(ㄱ–ㅎ·A–Z·#, 영어 화면은 A–Z·#) — 글자와 그 글자로 시작하는 용어 수. 없는 글자는 흐린 칸(누를 수 없음).
// base = 글자를 고를 때 남길 거르기(처음 화면은 빈 상태, 목록은 지금 분류·시험). 고른 글자를 다시 누르면 글자만 푼다.

function GlossaryInitialGrid({ base, letter, counts, go, titled }) {
  const L = GLOSSARY_LABELS;
  const to = (ch) => ({ ...glHomeState(), ...base, term: "", q: "", letter: letter === ch ? "" : ch });
  const grid = (
    <ul className={`gls-letters${titled ? "" : " compact"}`}>
      {glLetters(CHEMIP_LANG).map(ch => {
        const n = counts[ch] || 0;
        const body = <><b className="gls-letter-ch">{ch}</b>{titled && <span className="gls-letter-n">{n}</span>}</>;
        return (
          <li key={ch}>
            {n
              ? <GlossaryNavLink to={to(ch)} go={go} className={`gls-letter${letter === ch ? " on" : ""}`}
                  current={letter === ch} label={L.letterAria(ch, n)}>{body}</GlossaryNavLink>
              : <span className="gls-letter off" title={L.letterAria(ch, 0)}>{body}</span>}
          </li>
        );
      })}
    </ul>
  );
  if (!titled) return <nav className="gls-index-nav" aria-label={L.indexAria}>{grid}</nav>;
  return (
    <section className="gls-block" aria-labelledby="gls-h-index">
      <h2 id="gls-h-index" className="gls-h2">{L.home.index}</h2>
      {grid}
    </section>
  );
}

Object.assign(window, { GlossaryInitialGrid });
