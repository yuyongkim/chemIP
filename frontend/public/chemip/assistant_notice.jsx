// 질문하기 · 상태 안내 한 줄: 기다리는 중(loading) / 꺼짐·한도·오류(kind). 꺼짐은 오류 모양 없이 중립 안내. 문구: ASSISTANT_LABELS.

function assistantNoticeText(kind, retryAfter) {
  const L = ASSISTANT_LABELS;
  const E = L.errors;
  if (kind === "loading") return L.loading;
  if (kind === "tooLong") return E.tooLong(ASSISTANT_LIMITS.questionMax);
  if (kind === "rateLimited") return E.rateLimited(ASSISTANT_LIMITS.perHour, ASSISTANT_LIMITS.perDay, assistantRetryMinutes(retryAfter));
  return E[kind] || E.error;
}

function AssistantNotice({ kind, retryAfter }) {
  const tone = kind === "loading" ? "loading" : kind === "offline" ? "neutral" : "warn";
  return (
    <div className={`assistant-notice ${tone}`} role={kind === "loading" ? "status" : "alert"} aria-live="polite">
      {kind === "loading" && <span className="assistant-spinner" aria-hidden="true" />}
      {assistantNoticeText(kind, retryAfter)}
    </div>
  );
}

Object.assign(window, { AssistantNotice });
