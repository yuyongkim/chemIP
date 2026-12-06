// API · 질문하기(?view=assistant): 답 묻기 assistantAsk(POST /assistant/ask)와 서버 상태 useAssistantStatus(GET /assistant/status).
// 답은 10–60 s 걸리므로 ASSISTANT_LIMITS.timeoutMs 까지 기다린다. 정적 배포에서 집 PC 가 꺼져 있으면(api_origin.jsx
// originReachable) 요청하지 않고 offline. 실패는 kind 를 가진 오류(assistant_core.jsx assistantError)로 던진다.

async function assistantAsk({ question, lang, cas, name }) {
  if (!(await originReachable())) throw assistantError("offline");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ASSISTANT_LIMITS.timeoutMs);
  let r;
  try {
    r = await fetch(`${API_BASE}/assistant/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(assistantRequestBody({ question, lang, cas, name })),
      signal: ctrl.signal,
    });
  } catch (e) {
    throw assistantError(e && e.name === "AbortError" ? "timeout" : "offline");
  } finally {
    clearTimeout(timer);
  }
  let body = null;
  try { body = await r.json(); } catch (e) { /* 터널 오류 화면 등 JSON 아님 */ }
  if (!r.ok || !body) throw assistantError(assistantErrorKind(r.ok ? 0 : r.status, body), body && body.retry_after);
  return body;
}

// { data: {available, offline} | null, loading, error }. 확인 실패는 꺼짐으로 본다.
function useAssistantStatus() {
  return useApi(() => originGet("/assistant/status", 8000).catch(() => ({ available: false, offline: true })), []);
}

Object.assign(window, { assistantAsk, useAssistantStatus });
