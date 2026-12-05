// 처음 화면 · 둘러보기 줄 — 절 머리(LANDING_DISCOVER.section) + 왼쪽 "자주 찾는 물질"(landing_popular.jsx), 오른쪽 "오늘의 물질"(landing_today.jsx). 배치만 한다.

function LandingDiscover() {
  const D = LANDING_DISCOVER.section;
  return (
    <section className="section ld-sec ld-sec-tight" aria-labelledby="ld-disc-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-disc-title" eyebrow={D.eyebrow} title={D.title} />
        <div className="ld-disc-row">
          <LandingPopular />
          <LandingToday />
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingDiscover });
