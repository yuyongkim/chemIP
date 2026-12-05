// 용어사전 · 첫 글자 색인(ㄱ–ㅎ·A–Z·#, 영어 화면은 A–Z·#) — 글자 링크 한 줄(칸 상자 없음). 처음 화면은 글자 옆에 용어 수.
// 없는 글자는 흐린 글자(누를 수 없음). 고른 글자는 밑줄. base = 글자를 고를 때 남길 거르기(처음 화면은 빈 상태, 목록은 지금 분류·시험).
// 고른 글자를 다시 누르면 글자만 푼다.

function GlossaryInitialGrid({ base, letter, counts, go, titled }) {
  const L = GLOSSARY_LABELS;
  const to = (ch) => ({ ...glHomeState(), ...base, term: "", q: "", letter: letter === ch ? "" : ch });
  const bar = (
    <ul className={`gls-letters${titled ? "" : " compact"}`}>
      {glLetters(CHEMIP_LANG).map(ch => {
        const n = counts[ch] || 0;
        const body = <><span className="gls-letter-ch">{ch}</span>{titled && n > 0 && <span className="gls-letter-n">{n}</span>}</>;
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
  if (!titled) return <nav className="gls-index-nav" aria-label={L.indexAria}>{bar}</nav>;
  return <GlossarySection id="index" title={L.home.index}>{bar}</GlossarySection>;
}

Object.assign(window, { GlossaryInitialGrid });
