// 처음 화면 · 예시 결과 절 — 예시 결과 판(landing_example.jsx)을 절 머리와 함께 그린다.
// 2026-12-05(시안 04): 머리가 가운데 한 줄 검색으로 바뀌면서 머리 오른쪽에 있던 판을 이 절로 옮겼다(내용·링크 그대로).
// 문구: LANDING_LABELS.example(section*). 스타일: landing_hero.css .ld-ex-sec

function LandingExampleSection() {
  const E = LANDING_LABELS.example;
  return (
    <section className="section ld-sec ld-sec-tight ld-ex-sec" aria-labelledby="ld-ex-title">
      <div className="ld-inner ld-ex-sec-grid">
        <LandingSectionHead id="ld-ex-title" eyebrow={E.sectionEyebrow} title={E.sectionTitle} lede={E.sectionSub} />
        <LandingExample />
      </div>
    </section>
  );
}

Object.assign(window, { LandingExampleSection });
