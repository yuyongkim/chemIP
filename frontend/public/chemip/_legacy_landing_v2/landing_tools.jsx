// 처음 화면 · 바로 가기(2026-12-06 디자인 표준 5.3) — 메뉴 4묶음(물질/규제/지식/도구·질문) 순서로, 묶음마다 제목 + 카드(통째로 누르는
// 독립 항목이라 카드를 쓴다). 카드는 제목 + 한 줄 설명, 아이콘 없음. 용어사전 카드 아래에는 자주 찾는 용어를 글자 링크 줄로(landingGlossaryPicks).
// 목록·묶음은 LANDING_TOOLS·LANDING_TOOL_GROUPS(landing_discover_data.jsx), 등록된 화면만 보인다(landingAvailableTools → landingToolGroups).
// 문구: LANDING_DISCOVER.tools(.groups·.items[k]). 새 카드 = 목록 한 줄 + 문구 한 줄. 스타일: landing.css .ld-tools*
// 2026-12-06(밀도 재구성): 묶음마다 세로 칸(1·2·2·7개라 높이가 들쭉날쭉해 빈 곳이 컸다) 대신 묶음 순서 그대로 4열 격자 하나에 카드를 깔고,
//   카드 머리에 묶음 이름(물질/규제/지식/도구·질문)을 작게 단다. 용어사전 카드 아래 용어 줄은 격자 아래 한 줄(이름표 tools.termsLabel)로 옮겼다.
//   이전: _legacy_landing_v1/landing_tools.jsx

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
  const groups = landingToolGroups(tools, LANDING_TOOL_GROUPS);
  if (!groups.length) return null;
  const hasGlossary = tools.some(t => t.k === "glossary");
  return (
    <section className="section ld-sec ld-sec-tight" aria-labelledby="ld-tools-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-tools-title" eyebrow={T.eyebrow} title={T.title} />
        <ul className="ld-tools">
          {groups.map(g => g.items.map(t => {
            const it = T.items[t.k] || {};
            return (
              <li key={t.k} data-group={g.k}>
                <a className="ld-tool" href={landingViewHref(t.view)}>
                  <span className="ld-tool-group-tag">{(T.groups || {})[g.k] || g.k}</span>
                  <span className="ld-tool-title">
                    {it.title || t.k}
                    {t.count != null && <span className="ld-tool-count">{T.count(t.count)}</span>}
                  </span>
                  {it.desc && <span className="ld-tool-desc">{it.desc}</span>}
                </a>
              </li>
            );
          }))}
        </ul>
        {hasGlossary && (
          <div className="ld-tool-terms-row">
            <span className="ld-tool-terms-label">{T.termsLabel}</span>
            <LandingToolTerms />
          </div>
        )}
      </div>
    </section>
  );
}

Object.assign(window, { LandingTools });
