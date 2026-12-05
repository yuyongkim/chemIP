// 처음 화면 · "무엇을 알려 주나요" 8칸. 항목 추가는 LANDING_LABELS.outputs.items 에 한 건.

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
              <span className="ld-icon-box"><Icon name={it.icon} size={16} /></span>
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
