// 처음 화면 큰 검색칸 아래 자동 제안 목록(listbox) — 묶음 머리(물질·용어) + 줄(이름·CAS·다른 이름), 고른 줄은 강조.
// 줄은 링크라 새 탭으로도 열린다. 맨 아래 키 안내 한 줄. 문구: LANDING_LABELS.search. 스타일: landing_hero.css .ld-sugg*

function LandingSearchSuggest({ id, rows, active, query, onHover }) {
  const S = LANDING_LABELS.search;
  if (!rows.length) return null;
  return (
    <div className="ld-sugg">
      <ul id={id} role="listbox" aria-label={S.suggestAria}>
        {rows.map((r, i) => (
          <React.Fragment key={r.id}>
            {(i === 0 || rows[i - 1].group !== r.group) && <li className="ld-sugg-group" role="presentation">{S.groups[r.group]}</li>}
            <li role="option" id={`${id}-${r.index}`} aria-selected={active === r.index}>
              <a className={`ld-sugg-row${active === r.index ? " is-active" : ""}`} href={r.href} tabIndex={-1} onMouseEnter={() => onHover(r.index)}>
                <span className="ld-sugg-title"><UsMark text={r.title} query={query} />{r.sub && <span className="ld-sugg-sub">{r.sub}</span>}</span>
                {r.code && <span className="ld-sugg-code">{r.code}</span>}
                {r.meta && <span className="ld-sugg-meta">{r.meta}</span>}
              </a>
            </li>
          </React.Fragment>
        ))}
      </ul>
      <p className="ld-sugg-keys">{S.keys}</p>
    </div>
  );
}

Object.assign(window, { LandingSearchSuggest });
