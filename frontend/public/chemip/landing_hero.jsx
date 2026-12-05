// 처음 화면 · 머리(시안 04, 2026-12-05) — 가운데 한 줄 제목·설명, 큰 검색칸(범위 탭·자동 제안, landing_search_box.jsx),
// 안심 문구, 범위 단추(landing_scope_chips.jsx), 최근 조회, 작은 링크 줄. 참고: PubChem·EPA CompTox 첫 화면.
// 예시 결과 판은 머리 아래 절(landing_example_section.jsx)로 옮겼다. 문구: LANDING_LABELS.hero · LANDING_LABELS.search
// 이전(2026-11-29): 두 칸 배치(왼쪽 제목·검색창 / 오른쪽 예시 판). 긴 소개 문장(lede)은 검색칸 아래 작은 글로 남겼다.
// landingOpenSearch 는 물질 검색 화면을 여는 길(검색칸 "물질" 범위·바닥글이 쓴다).

function landingOpenSearch(query, setView) {
  try {
    localStorage.setItem("chemip-view", "search");
    if (query) localStorage.setItem("chemip-search", query);
  } catch (e) {}
  setView && setView("product");
}

function LandingHero({ setView, views }) {
  const H = LANDING_LABELS.hero;
  const S = LANDING_LABELS.search;
  const { data: catalog } = useTradeCatalog();
  return (
    <section className="ld-hero ld-hero-center">
      <div className="ld-inner ld-hero-col">
        <h1 className="ld-title">{S.title}</h1>
        <p className="ld-hero-sub">{S.sub}</p>
        <LandingSearchBox setView={setView} />
        {H.assurance && <p className="ld-assurance"><Icon name="check" size={13} /> {H.assurance}</p>}
        <p className="ld-lede">{landingFill(H.lede, catalog) || H.ledeFallback}</p>
        <LandingScopeChips views={views} />
        <LandingRecent setView={setView} />
        <div className="ld-hero-links">
          <a href="#ld-steps">{H.ctaHow} <Icon name="down" size={12} /></a>
          <a href="?view=board" onClick={(e) => { e.preventDefault(); setView && setView("board"); }}>{H.ctaBoard}</a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingHero, landingOpenSearch });
