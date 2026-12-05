// 처음 화면 · 바로 가기 칸(시안 04) — 용어사전(큰 칸 + 용어 단추)·규제 목록·법령 보기·계산기·적용 법규 판정기·경고표지·혼촉·혼합물 GHS.
// 목록은 LANDING_TOOLS(landing_discover_data.jsx), 등록된 화면만 보인다(landingAvailableTools). 용어 단추는 landingGlossaryPicks.
// 문구: LANDING_DISCOVER.tools.items[k]. 새 칸 = 목록 한 줄 + 문구 한 줄. 스타일: landing.css .ld-tools*

function LandingToolTerms() {
  const picks = typeof GLOSSARY_ENTRIES !== "undefined"
    ? landingGlossaryPicks(GLOSSARY_ENTRIES, LANDING_GLOSSARY_PICKS, LANDING_DISCOVER.tools.terms, CHEMIP_LANG) : [];
  if (!picks.length) return null;
  return (
    <ul className="ld-tool-terms">
      {picks.map(p => <li key={p.key}><a href={p.href}>{p.term}</a></li>)}
    </ul>
  );
}

function LandingTools({ views }) {
  const T = LANDING_DISCOVER.tools;
  const tools = landingAvailableTools(LANDING_TOOLS, views, typeof window !== "undefined" ? window : null);
  if (!tools.length) return null;
  return (
    <section className="section ld-sec ld-sec-tight" aria-labelledby="ld-tools-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-tools-title" eyebrow={T.eyebrow} title={T.title} />
        <ul className="ld-tools ld-tools-grid">
          {tools.map(t => {
            const it = T.items[t.k] || {};
            return (
              <li key={t.k} className={t.big ? "is-big" : undefined}>
                <a className="ld-tool" href={landingViewHref(t.view)}>
                  <span className="ld-icon-box"><Icon name={t.icon} size={t.big ? 22 : 18} /></span>
                  <span className="ld-tool-title">
                    {it.title || t.k}
                    {t.count != null && <span className="ld-tool-count">{T.count(t.count)}</span>}
                  </span>
                  {it.desc && <span className="ld-tool-desc">{it.desc}</span>}
                </a>
                {t.big && t.k === "glossary" && <LandingToolTerms />}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

Object.assign(window, { LandingTools });
