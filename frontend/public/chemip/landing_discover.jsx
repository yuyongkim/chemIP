// 처음 화면 · 머리 오른쪽 "자주 찾는 물질" 칸 — 칸 머리(LANDING_DISCOVER.section: 둘러보기 · 자주 찾는 물질부터 열어 보세요) + 목록(landing_popular.jsx).
// 2026-12-06(밀도 재구성): 따로 있던 둘러보기 절을 머리 오른쪽 칸으로 올렸다(첫 화면에 검색과 함께 보이게). 오늘의 물질(landing_today.jsx)은
// 사용 방법 아래 칸(landing.jsx LANDING_SECTIONS "how" 줄)으로 옮겼다. 이전: _legacy_landing_v1/landing_discover.jsx. 배치만 한다.

function LandingDiscover() {
  const D = LANDING_DISCOVER.section;
  return (
    <aside className="ld-hero-aside" aria-labelledby="ld-disc-title">
      <div className="ld-eyebrow">{D.eyebrow}</div>
      <h2 className="ld-aside-h" id="ld-disc-title">{D.title}</h2>
      <LandingPopular compact />
    </aside>
  );
}

Object.assign(window, { LandingDiscover });
