// 처음 화면 · 자료 규모 줄(머리 바로 아래) — 검색되는 물질 · 국내 법령 지정 목록 · 규제 대조 국가·지역 · MSDS 항목. 칸 목록: LANDING_STATS.
// 2026-12-06 디자인 표준 2.1: 큰 숫자 칸(KPI 타일) 대신 한 줄("검색되는 물질 4,021 · 국내 법령 지정 목록 …"). 설명(sub)은 항목의 title.
// 값은 자료에서 읽는다(박아 둔 숫자 없음): 검색 색인 행 수 useSearchScale(api_scale.jsx) · 국내 목록 수 useTradeCatalog(api_trade.jsx)
// · 나라·지역 수 INTL_JURISDICTIONS(intl_regions.jsx, 국제협약 묶음 빼고) · MSDS 항목 수 MSDS_SECTIONS(data.jsx).
// 값이 아직 없는 칸은 그리지 않는다(landingStatValues). 문구: LANDING_LABELS.stats.

function LandingStats() {
  const S = LANDING_LABELS.stats;
  const { data: catalog } = useTradeCatalog();
  const { data: scale } = useSearchScale();
  const values = landingStatValues(LANDING_STATS, {
    search: scale,
    catalog,
    jurisdictions: landingJurisdictionCount(INTL_JURISDICTIONS),
    msdsSections: (window.MSDS_SECTIONS || []).length || null,
  });
  if (!values.length) return null;
  return (
    <section className="ld-stats" aria-label={S.label}>
      <dl className="ld-inner ld-stats-row">
        {values.map(v => {
          const it = S.items[v.k] || {};
          return (
            <div key={v.k} className="ld-stat" title={it.sub || undefined}>
              <dt className="ld-stat-label">{it.label}</dt>
              <dd className="ld-stat-n">{landingNum(v.value)}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

Object.assign(window, { LandingStats });
