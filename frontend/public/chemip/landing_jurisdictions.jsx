// 처음 화면 · 해외 규제 범위 — INTL_JURISDICTIONS(intl_regions.jsx)의 나라·지역을 코드 배지(고정폭) + 이름 칸으로. 국기 그림 문자는 쓰지 않는다(Windows 에서 안 보임).
// 칸을 누르면 그 나라의 규제 목록 화면(?view=reg&jur=<코드>)을 연다. 목록 수는 useRegLists(api_reg.jsx, reg/lists.json)가 오면 붙인다.
// 가공: landingJurisdictionTiles · 문구: LANDING_LABELS.jur
// 2026-12-06(밀도 재구성): 반 칸(알려 주는 8가지 옆)에 들어가도록 카드 칸 대신 2열 헤어라인 목록 한 줄(코드 · 이름 영문 이름 · 목록 수)로 바꿨다.
//   영문 이름이 칸보다 길면 말줄임(전체는 title). 이전: _legacy_landing_v1/landing_jurisdictions.jsx

function LandingJurisdictions({ views }) {
  const J = LANDING_LABELS.jur;
  const { data } = useRegLists();
  const tiles = landingJurisdictionTiles(INTL_JURISDICTIONS, data && data.lists);
  const n = landingJurisdictionCount(INTL_JURISDICTIONS);
  const canOpen = (views || []).includes("reg");
  if (!tiles.length) return null;
  return (
    <section className="section ld-sec" id="ld-jur" aria-labelledby="ld-jur-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-jur-title" eyebrow={J.eyebrow} title={n ? J.title(landingNum(n)) : J.titleFallback} lede={J.lede} />
        <ul className="ld-jur-grid">
          {tiles.map(t => {
            const body = (
              <>
                <span className="ld-jur-code">{t.code}</span>
                <span className="ld-jur-names">
                  <span className="ld-jur-name">{tr(t.ko, t.en)}</span>
                  {CHEMIP_LANG !== "en" && <span className="ld-jur-en" lang="en" title={t.en}>{t.en}</span>}
                </span>
                {t.lists != null && t.lists > 0 && <span className="ld-jur-n">{J.lists(t.lists)}</span>}
              </>
            );
            return (
              <li key={t.code}>
                {canOpen ? <a className="ld-jur" href={landingJurisdictionHref(t.code)}>{body}</a> : <div className="ld-jur">{body}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

Object.assign(window, { LandingJurisdictions });
