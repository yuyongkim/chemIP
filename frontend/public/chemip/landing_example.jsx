// 처음 화면 · 머리 오른쪽 "예시 결과" 판 — 예시 물질(LANDING_EXAMPLE, 벤젠) 하나를 실제 결과처럼 짧게: 신호어·그림문자·H 코드,
// 국내 법령 목록·인허가·해외 규제 목록 수, HS 코드. 값은 물질 화면과 같은 자료 훅에서 읽는다(정적 파일 먼저 → 물질 화면을 열 때 캐시로 재사용):
//   useChemicalDetail(MSDS 2항 → ghsSection2) · useTradeControls(수입 기본 보기 → tcSummary) · useIntlRegulations(국가별 규제).
// 해석: landingExampleSummary(landing_overview_helpers.jsx). 문구: LANDING_LABELS.example.

function LandingExampleSkel() {
  return <span className="ld-ex-skel" aria-hidden="true" />;
}

function LandingExampleFact({ k, label, value, sub, href, loading }) {
  return (
    <a className="ld-ex-fact" href={href} data-fact={k}>
      <span className="ld-ex-fact-label">{label}</span>
      <span className="ld-ex-fact-value">{loading ? <LandingExampleSkel /> : (value || "—")}</span>
      {sub && <span className="ld-ex-fact-sub">{sub}</span>}
    </a>
  );
}

function LandingExample() {
  const E = LANDING_LABELS.example;
  const ex = LANDING_EXAMPLE;
  const detail = useChemicalDetail(ex.chem_id);
  const trade = useTradeControls(ex.cas, "import", "");
  const intl = useIntlRegulations(ex.cas);
  const s = landingExampleSummary({ detail: detail.data, trade: trade.data, intl: intl.data });
  const names = detail.data ? chemDisplayNames(detail.data) : { primary: LANDING_DISCOVER.names[ex.cas] || ex.cas, secondary: "" };
  const allFailed = !detail.loading && !trade.loading && !intl.loading && !detail.data && !trade.data && !intl.data;
  const shownH = s.hazards.slice(0, LANDING_EXAMPLE_H_MAX);
  const facts = {
    krLists: { value: landingNum(s.krLists), loading: trade.loading },
    permits: { value: landingNum(s.permits), loading: trade.loading },
    intl: { value: landingNum(s.intlLists), sub: s.intlJur ? E.intlSub(s.intlJur) : "", loading: intl.loading },
    hs: { value: s.hs.map(tcHsDots).join(" · "), loading: trade.loading },
  };
  const factLabel = { krLists: E.krLists, permits: E.permits, intl: E.intl, hs: E.hs };
  return (
    <aside className="ld-ex" aria-label={E.eyebrow}>
      <div className="ld-ex-top">
        <span className="ld-ex-eyebrow">{E.eyebrow}</span>
        <span className="ld-ex-cas">CAS {ex.cas}</span>
      </div>
      <a className="ld-ex-name" href={landingExampleHref(ex)}>
        <span className="ld-ex-title">{names.primary}</span>
        {names.secondary && <span className="ld-ex-alt">{names.secondary}</span>}
      </a>

      <div className="ld-ex-ghs">
        <span className="ld-ex-k">{E.signalLabel}</span>
        {detail.loading ? <LandingExampleSkel />
          : <span className={`ld-ex-signal is-${s.signal || "none"}`}>{E.signal[s.signal || "none"]}</span>}
        {s.pictograms.length > 0 && (
          <span className="ld-ex-picts">
            {s.pictograms.map(code => <img key={code} src={chemipAsset(ghsPictogramSrc(code))} alt={E.pictAlt(code)} title={code} />)}
          </span>
        )}
      </div>

      <div className="ld-ex-hz">
        <span className="ld-ex-k">{E.hazards}</span>
        {detail.loading ? <LandingExampleSkel /> : (
          <ul className="ld-ex-codes">
            {shownH.map(c => <li key={c}>{c}</li>)}
            {s.hazards.length > shownH.length && <li className="ld-ex-codes-more">{E.more(s.hazards.length - shownH.length)}</li>}
            {!s.hazards.length && <li className="ld-ex-codes-more">—</li>}
          </ul>
        )}
      </div>

      <div className="ld-ex-facts">
        {LANDING_EXAMPLE_FACTS.map(f => {
          const v = facts[f.k] || {};
          return (
            <LandingExampleFact key={f.k} k={f.k} label={factLabel[f.k]} href={landingExampleHref(ex, f.link)}
              value={v.value} sub={v.sub} loading={v.loading} />
          );
        })}
      </div>

      {allFailed && <p className="ld-ex-error">{E.unavailable}</p>}
      <a className="ld-ex-open" href={landingExampleHref(ex)}>{E.open(names.primary)} <Icon name="chev" size={12} /></a>
      <p className="ld-ex-note">{E.note}</p>
    </aside>
  );
}

Object.assign(window, { LandingExample });
