// 처음 화면 · "무엇을 알려 주나요" 8가지. 항목 추가는 LANDING_LABELS.outputs.items 에 한 건.
// 2026-12-06 디자인 표준 2.1·4.4: 아이콘 + 제목 + 설명 카드 격자 대신 헤어라인으로 나눈 2열 글 목록(아이콘 없음).

function LandingOutputs() {
  const O = LANDING_LABELS.outputs;
  const { data: catalog } = useTradeCatalog();
  return (
    <section className="section ld-sec" aria-labelledby="ld-outputs-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-outputs-title" eyebrow={O.eyebrow} title={O.title} />
        <div className="ld-outputs">
          {O.items.map(it => (
            <div key={it.title} className="ld-output">
              <h3>{landingFill(it.title, catalog) || it.titleFallback}</h3>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { LandingOutputs });
