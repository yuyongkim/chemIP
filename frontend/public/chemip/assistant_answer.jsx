// 질문하기 · 답 한 건: 답 글([n] → 근거 목록으로 가는 작은 번호), 못 찾음 안내, 서버의 고지 문구, 근거 목록. 문구: ASSISTANT_LABELS.

function AssistantAnswerText({ answer, count }) {
  const L = ASSISTANT_LABELS;
  return (
    <p className="assistant-answer-text">
      {assistantAnswerParts(answer, count).map((p, i) => p.cite
        ? <a key={i} className="assistant-cite-ref" href={`#assistant-cite-${p.cite}`} aria-label={L.citeAria(p.cite)}>[{p.cite}]</a>
        : <React.Fragment key={i}>{p.text}</React.Fragment>)}
    </p>
  );
}

function AssistantAnswer({ data }) {
  const L = ASSISTANT_LABELS;
  const citations = data.citations || [];
  const meta = [data.cached ? L.cached : "", data.elapsed_ms && !data.cached ? L.elapsed(Math.round(data.elapsed_ms / 1000)) : ""]
    .filter(Boolean).join(" · ");
  return (
    <article className="assistant-answer card-like" lang={data.lang || undefined}>
      <div className="assistant-answer-head">
        <h4 className="assistant-subtitle">{L.answerTitle}</h4>
        {meta && <span className="muted assistant-mini">{meta}</span>}
      </div>
      <AssistantAnswerText answer={data.answer} count={citations.length} />
      {!data.found && <p className="muted assistant-mini">{L.notFoundNote}</p>}
      {data.disclaimer && <p className="assistant-disclaimer">{data.disclaimer}</p>}
      <AssistantCitations citations={citations} found={data.found} />
    </article>
  );
}

Object.assign(window, { AssistantAnswer });
