// 용어사전 자세한 화면 · "실무 활용"·"자주 묻는 질문" 칸 — 자료는 glossaryGuide(key, 화면 언어)(glossary_guide_registry.jsx)를
// glGuideParts 로 고른 것. 둘 다 비면 아무것도 그리지 않는다. 근거(src)는 마지막 칸 아래 작은 한 줄.
// 질문은 <details>/<summary> 로 접고 편다(키보드·읽어 주기 기본 동작).

function GlossaryDetailGuide({ parts }) {
  const L = GLOSSARY_LABELS;
  if (!parts || parts.empty) return null;
  const src = parts.src.length > 0 && (
    <p className="gls-guide-src"><span className="gls-k">{L.guideSrc}</span> {parts.src.join(" · ")}</p>
  );
  return (
    <>
      {parts.use.length > 0 && (
        <GlossarySection id="use" title={L.sec.use}>
          <ul className="gls-use">{parts.use.map((u, i) => <li key={i}>{u}</li>)}</ul>
          {!parts.faq.length && src}
        </GlossarySection>
      )}
      {parts.faq.length > 0 && (
        <GlossarySection id="faq" title={L.sec.faq}>
          <div className="gls-faq">
            {parts.faq.map((x, i) => (
              <details key={i} className="gls-faq-item">
                <summary className="gls-faq-q">{x.q}</summary>
                <p className="gls-faq-a">{x.a}</p>
              </details>
            ))}
          </div>
          {src}
        </GlossarySection>
      )}
    </>
  );
}

Object.assign(window, { GlossaryDetailGuide });
