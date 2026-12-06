// 용어사전 자세한 화면 · "실무 활용"·"자주 묻는 질문" 절 — 자료는 glossaryGuide(key, 화면 언어)(glossary_guide_registry.jsx)를
// glGuideParts 로 고른 것. 둘 다 비면 아무것도 그리지 않는다. 근거(src)는 마지막 절 끝 출처 줄(--t-xs).
// 질문은 <details>/<summary> 로 접고 편다(키보드·읽어 주기 기본 동작, 움직임 없음). 앞에 Q1·Q2 번호.
// 질문 끝에 "더 궁금한 점은 질문하기 →"(askHref: glAskHref, 질문 화면이 있을 때만).

function GlossaryDetailGuide({ parts, askHref }) {
  const L = GLOSSARY_LABELS;
  if (!parts || parts.empty) return null;
  const src = parts.src.length > 0 && (
    <p className="gls-srcline">{L.guideSrc}: {parts.src.join(" · ")}</p>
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
                <summary className="gls-faq-q"><span className="gls-faq-n">{L.faqNo(i + 1)}</span><span>{x.q}</span></summary>
                <p className="gls-faq-a">{x.a}</p>
              </details>
            ))}
          </div>
          {src}
          {askHref && <p className="gls-ask"><a href={askHref} title={L.askMoreHint}>{L.askMore} →</a></p>}
        </GlossarySection>
      )}
    </>
  );
}

Object.assign(window, { GlossaryDetailGuide });
