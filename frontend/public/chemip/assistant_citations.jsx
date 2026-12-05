// 질문하기 · 근거 자료 목록: 번호·출처 종류·제목·참조 번호·출처 표기(credit)·원문 링크. 답에 인용된 항목 표시.
// found 가 아니면 "검색된 자료"로 제목만 바꿔 보인다. 문구: ASSISTANT_LABELS.

function AssistantCitations({ citations, found }) {
  const L = ASSISTANT_LABELS;
  if (!citations || !citations.length) return null;
  return (
    <section className="assistant-citations">
      <h4 className="assistant-subtitle">{found ? L.citationsTitle : L.searchedTitle}</h4>
      <ol className="assistant-cite-list">
        {citations.map(c => (
          <li key={c.n} id={`assistant-cite-${c.n}`} className={`assistant-cite${c.cited ? " cited" : ""}`}>
            <span className="assistant-cite-n">[{c.n}]</span>
            <div className="assistant-cite-body">
              <div className="assistant-cite-head">
                <span className="chip">{c.source_label}</span>
                {c.cited && <span className="chip accent">{L.cited}</span>}
              </div>
              <div className="assistant-cite-title">{c.title}{c.reference && !c.title.includes(c.reference) && <span className="muted"> · {c.reference}</span>}</div>
              <div className="muted assistant-mini">
                {c.credit}
                {c.url && <> · <a href={c.url} target="_blank" rel="noopener noreferrer" title={L.openSourceTitle}>{L.openSource}</a></>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

Object.assign(window, { AssistantCitations });
