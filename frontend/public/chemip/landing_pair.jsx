// 처음 화면 · 두 칸 줄 — 짧은 절들을 한 줄에 나란히 놓는다(2026-12-06 밀도 재구성). 배치는 LANDING_SECTIONS(landing.jsx)의
// { k, cols: [[절, 절…], [절…]], split } 항목이 정한다. 칸마다 절을 위에서 아래로 쌓는다.
// 칸 안의 절은 자기 바깥 틀(.section.ld-sec 의 위아래 여백·위 선, .ld-inner 의 폭·좌우 여백)을 버리고 칸 폭을 따른다 — landing.css .ld-pair.
// split: "5-7" | "7-5" | "even"(기본). 한 칸이 비면(절이 아무것도 그리지 않으면) 남은 칸이 줄 전체를 쓴다(CSS :empty).
// 좁은 화면(≤900px)에서는 한 칸으로 쌓인다.

function LandingPair({ k, cols, split, setView, views }) {
  return (
    <div className={`ld-pair ld-pair-${split || "even"}`} data-row={k}>
      <div className="ld-inner ld-pair-grid">
        {cols.map((stack, i) => (
          <div key={i} className="ld-pair-col">
            {stack.map((S, j) => <S key={j} setView={setView} views={views} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { LandingPair });
