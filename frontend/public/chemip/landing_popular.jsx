// 처음 화면 · "자주 찾는 물질" — 고정 목록(LANDING_POPULAR_CAS, landing_discover_data.jsx)의 물질 이름·CAS 단추. 문구: LANDING_DISCOVER.popular·names.
// compact: 머리 오른쪽 칸(landing_discover.jsx)에 놓일 때 — 칸 머리가 제목을 그리므로 목록 이름표(popular.eyebrow)는 화면에 안 보이는 목록 이름(aria-label)으로 쓴다.

function LandingPopular({ compact }) {
  const D = LANDING_DISCOVER;
  return (
    <div className={compact ? "ld-popular is-compact" : "ld-disc-card ld-popular"}>
      {!compact && <div className="ld-eyebrow">{D.popular.eyebrow}</div>}
      <ul className="ld-popular-list" aria-label={D.popular.eyebrow}>
        {LANDING_POPULAR_CAS.slice(0, LANDING_POPULAR_LIMIT).map(cas => (
          <li key={cas}>
            <a className="ld-popular-item" href={landingSubstanceHref(cas)}>
              <span className="ld-popular-name">{D.names[cas] || cas}</span>
              <span className="ld-popular-cas">{cas}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="ld-disc-note">{D.popular.note}</p>
    </div>
  );
}

Object.assign(window, { LandingPopular });
