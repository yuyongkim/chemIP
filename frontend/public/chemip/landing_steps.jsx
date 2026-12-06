// 처음 화면 · 사용 방법 세 단계. 문구: LANDING_LABELS.steps

function LandingSteps() {
  const S = LANDING_LABELS.steps;
  return (
    <section className="section ld-sec" id="ld-steps" aria-labelledby="ld-steps-title">
      <div className="ld-inner">
        <LandingSectionHead id="ld-steps-title" eyebrow={S.eyebrow} title={S.title} />
        <ol className="ld-steps">
          {S.items.map((it, i) => (
            <li key={it.title}>
              <span className="ld-step-n">{String(i + 1).padStart(2, "0")}</span>
              <div><h3>{it.title}</h3><p>{it.desc}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

Object.assign(window, { LandingSteps });
