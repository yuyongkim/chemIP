// 질문하기 · 질문 칸: 글 상자·글자 수·보내기, 물질(주소의 cas·name) 표시·빼기, 예시 질문 단추. 문구: ASSISTANT_LABELS.

function AssistantForm({ question, setQuestion, subject, clearSubject, onAsk, busy, disabled }) {
  const L = ASSISTANT_LABELS;
  const max = ASSISTANT_LIMITS.questionMax;
  const submit = (e) => { e.preventDefault(); if (!busy && !disabled) onAsk(question); };
  const pick = (q) => { setQuestion(q); if (!busy && !disabled) onAsk(q); };
  return (
    <form className="assistant-form" onSubmit={submit}>
      <label className="assistant-label" htmlFor="assistant-question">{L.questionLabel}</label>
      {(subject.cas || subject.name) && (
        <div className="assistant-subject">
          <span className="chip">{L.substance(subject.name, subject.cas)}</span>
          <button type="button" className="btn sm ghost" onClick={clearSubject}>{L.clearSubstance}</button>
        </div>
      )}
      <textarea id="assistant-question" className="assistant-input" rows={3} maxLength={max} value={question}
        placeholder={L.placeholder} onChange={e => setQuestion(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) submit(e); }} />
      <div className="assistant-form-row">
        <span className="muted assistant-mini">{L.counter(question.length, max)}</span>
        <button type="submit" className="btn primary" disabled={busy || disabled}>{busy ? L.submitting : L.submit}</button>
      </div>
      <div className="assistant-examples" aria-label={L.examplesTitle}>
        <span className="muted assistant-mini">{L.examplesTitle}</span>
        {L.examples.map(q => (
          <button key={q} type="button" className="btn sm ghost assistant-example" disabled={busy || disabled} onClick={() => pick(q)}>{q}</button>
        ))}
      </div>
    </form>
  );
}

Object.assign(window, { AssistantForm });
