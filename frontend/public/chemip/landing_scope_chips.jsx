// 처음 화면 · 머리의 범위 줄 — 검색 한 번으로 보는 범위(MSDS·국내 규제·해외 규제·수출입·법령 원문·계산기).
// 2026-12-06 디자인 표준 4.4: 아이콘 붙은 알약 단추 대신 가운뎃점으로 이은 글자 링크 줄.
// 단추마다 실제 화면을 연다(등록된 화면만, 주소 = landingScopeHref). 목록: LANDING_SCOPES, 문구: LANDING_LABELS.hero.scopes.

function LandingScopeChips({ views }) {
  const H = LANDING_LABELS.hero;
  const scopes = landingAvailableScopes(LANDING_SCOPES, views);
  if (!scopes.length) return null;
  return (
    <div className="ld-scopes">
      <span className="ld-scopes-label">{H.scopesLabel}</span>
      <ul className="ld-scopes-list">
        {scopes.map(s => {
          const t = H.scopes[s.k] || {};
          return (
            <li key={s.k}>
              <a className="ld-scope" href={landingScopeHref(s, LANDING_EXAMPLE)} title={t.hint}>
                {t.label || s.k}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

Object.assign(window, { LandingScopeChips });
