// 처음 화면 · 머리(시안 04, 2026-12-05) — 한 줄 제목(H1, 화면에 한 번)·설명, 큰 검색칸(범위 탭·자동 제안, landing_search_box.jsx),
// 2026-12-06 디자인 표준 5.3: 가운데 정렬·점 격자 배경을 없애고 왼쪽 정렬, 장식 아이콘 없음(안심 문구·링크는 글자만).
// 안심 문구, 범위 단추(landing_scope_chips.jsx), 최근 조회, 작은 링크 줄. 참고: PubChem·EPA CompTox 첫 화면.
// 예시 결과 판은 머리 아래 절(landing_example_section.jsx)로 옮겼다. 문구: LANDING_LABELS.hero · LANDING_LABELS.search
// 이전(2026-11-29): 두 칸 배치(왼쪽 제목·검색창 / 오른쪽 예시 판). 긴 소개 문장(lede)은 검색칸 아래 작은 글로 남겼다.
// 2026-12-06(밀도 재구성): 제목·설명은 줄 전체, 그 아래 왼쪽 검색 칸 + 오른쪽 자주 찾는 물질 칸(landing_discover.jsx). 첫 화면에 검색과 물질 목록이 함께 보인다.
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
    <section className="ld-hero">
      <div className="ld-inner ld-hero-grid">
        <div className="ld-hero-head">
          <h1 className="ld-title">{S.title}</h1>
          <p className="ld-hero-sub">{S.sub}</p>
        </div>
        <div className="ld-hero-col">
          <LandingSearchBox setView={setView} />
          {H.assurance && <p className="ld-assurance">{H.assurance}</p>}
          <p className="ld-lede">{landingFill(H.lede, catalog) || H.ledeFallback}</p>
          <LandingScopeChips views={views} />
          <LandingRecent setView={setView} />
          <div className="ld-hero-links">
            <a href="#ld-steps">{H.ctaHow} ↓</a>
            <a href="?view=board" onClick={(e) => { e.preventDefault(); setView && setView("board"); }}>{H.ctaBoard} →</a>
          </div>
        </div>
        <LandingDiscover />
      </div>
    </section>
  );
}

Object.assign(window, { LandingHero, landingOpenSearch });
