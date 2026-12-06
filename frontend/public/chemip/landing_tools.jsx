// 처음 화면 · 기능 안내(2026-12-06 색 강조 개편) — "무엇을 어디서 할 수 있나요". 위쪽 메뉴 4묶음(물질/규제/지식/도구·질문)을
// 묶음마다 색 칸 하나로: 칸 머리 = 묶음 이름(묶음 색) + "이럴 때 여기" 한 줄(LANDING_DISCOVER.tools.groupLede), 그 아래 항목 목록(이름 + 한 줄 설명).
// 항목·이름·설명·주소는 메뉴 데이터 NAV_DATA 한 곳에서(landingNavGroups, landing_discover_helpers.jsx) — 메뉴에 항목을 더하면 여기도 저절로 생긴다.
// 용어사전이 있는 지식 칸 아래에는 자주 찾는 용어 줄(landingGlossaryPicks). 묶음 색은 landing.css [data-group] → tokens.css --cat-*.
// 이전(카드 12개 4열 격자, 카드 머리에 작은 묶음 이름): _legacy_landing_v2/landing_tools.jsx

function LandingToolTerms() {
  const T = LANDING_DISCOVER.tools;
  const picks = typeof GLOSSARY_ENTRIES !== "undefined"
    ? landingGlossaryPicks(GLOSSARY_ENTRIES, LANDING_GLOSSARY_PICKS, T.terms, CHEMIP_LANG) : [];
  if (!picks.length) return null;
  return (
    <div className="ld-tool-terms-row">
      <span className="ld-tool-terms-label">{T.termsLabel}</span>
      <ul className="ld-tool-terms">
        {picks.map(p => <li key={p.key}><a href={p.href}>{p.term}</a></li>)}
      </ul>
    </div>
  );
}

function LandingToolGroup({ g }) {
  const T = LANDING_DISCOVER.tools;
  return (
    <li className="ld-tool-group" data-group={g.k}>
      <h3 className="ld-tool-group-name">{g.label}</h3>
      {T.groupLede[g.k] && <p className="ld-tool-group-lede">{T.groupLede[g.k]}</p>}
      <ul className="ld-tool-list">
        {g.items.map(it => (
          <li key={it.k}>
            <a className="ld-tool" href={it.href}>
              <span className="ld-tool-title">
                {it.label}
                {it.count != null && <span className="ld-tool-count">{T.count(it.count)}</span>}
              </span>
              {it.desc && <span className="ld-tool-desc">{it.desc}</span>}
            </a>
          </li>
        ))}
      </ul>
      {g.items.some(it => it.k === "glossary") && <LandingToolTerms />}
    </li>
  );
}

function LandingTools({ views }) {
  const T = LANDING_DISCOVER.tools;
  const groups = landingNavGroups(NAV_DATA, views, typeof window !== "undefined" ? window : null, LANDING_TOOL_COUNTS, CHEMIP_LANG);
  if (!groups.length) return null;
  return (
    <section className="section ld-sec ld-sec-tight ld-tools-sec" aria-labelledby="ld-tools-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-tools-title" eyebrow={T.eyebrow} title={T.title} lede={T.lede} />
        <ul className="ld-tools">
          {groups.map(g => <LandingToolGroup key={g.k} g={g} />)}
        </ul>
      </div>
    </section>
  );
}

Object.assign(window, { LandingTools });
