// 질문하기(?view=assistant) 순수 함수·상수 — 입력 검사, 요청 본문, 오류 종류, 주소 읽기·만들기, 답 속 [n] 나누기.
// 화면은 assistant_view.jsx, 서버 호출은 api_assistant.jsx. 한도 수치는 서버(backend/integrations/assistant_policy.py,
// cloudflare/worker/src/config.js ASSISTANT)와 같은 값이며 화면 안내 문구에만 쓴다(실제 제한은 서버가 한다).

const ASSISTANT_LIMITS = {
  questionMax: 500,
  nameMax: 120,
  timeoutMs: 95000, // 서버 쪽 최대(Worker 90 s)보다 조금 길게
  perHour: 10,
  perDay: 30,
};

const ASSISTANT_CAS_RE = /^\d{2,7}-\d{2}-\d$/;

// "" | "empty" | "tooLong"
function assistantValidate(question) {
  const q = String(question || "").trim();
  if (!q) return "empty";
  if (q.length > ASSISTANT_LIMITS.questionMax) return "tooLong";
  return "";
}

function assistantRequestBody({ question, lang, cas = "", name = "" }) {
  const c = String(cas || "").trim();
  return {
    question: String(question || "").trim(),
    lang: lang === "en" ? "en" : "ko",
    cas: ASSISTANT_CAS_RE.test(c) ? c : "",
    name: String(name || "").trim().slice(0, ASSISTANT_LIMITS.nameMax),
  };
}

// HTTP 상태(+ 본문) → 화면 문구 종류. 0 = 요청 자체 실패.
function assistantErrorKind(status, body) {
  if (status === 429) return body && body.error === "busy" ? "busy" : "rateLimited";
  if (status === 400 || status === 413 || status === 422) return "invalid";
  if (status === 0 || status >= 500) return "offline";
  return "error";
}

function assistantError(kind, retryAfter) {
  const err = new Error(kind);
  err.kind = kind;
  err.retryAfter = Number(retryAfter) || 0;
  return err;
}

// ?view=assistant&cas=&name=&q= → { cas, name, q }
function assistantReadLink(search) {
  try {
    const p = new URLSearchParams(search || "");
    const cas = (p.get("cas") || "").trim();
    return {
      cas: ASSISTANT_CAS_RE.test(cas) ? cas : "",
      name: (p.get("name") || "").trim().slice(0, ASSISTANT_LIMITS.nameMax),
      q: (p.get("q") || "").slice(0, ASSISTANT_LIMITS.questionMax),
    };
  } catch (e) {
    return { cas: "", name: "", q: "" };
  }
}

function assistantHref({ cas = "", name = "", q = "" } = {}) {
  const p = new URLSearchParams({ view: "assistant" });
  if (q) p.set("q", String(q).slice(0, ASSISTANT_LIMITS.questionMax));
  if (ASSISTANT_CAS_RE.test(String(cas).trim())) p.set("cas", String(cas).trim());
  if (name) p.set("name", String(name).trim().slice(0, ASSISTANT_LIMITS.nameMax));
  return `?${p.toString()}`;
}

// 답 글 → [{ text } | { cite: n }]. "[1]", "[1, 2]" 모양을 인용으로, 자료 번호(1..count) 밖은 글 그대로.
function assistantAnswerParts(answer, count) {
  const text = String(answer || "");
  const parts = [];
  const re = /\[(\d{1,2}(?:\s*,\s*\d{1,2})*)\]/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    const nums = m[1].split(",").map(s => parseInt(s, 10));
    if (!nums.every(n => n >= 1 && n <= count)) continue;
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    nums.forEach(n => parts.push({ cite: n }));
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

// 대기 초 → 분(올림). 0 이면 0.
function assistantRetryMinutes(seconds) {
  const s = Number(seconds) || 0;
  return s > 0 ? Math.ceil(s / 60) : 0;
}

Object.assign(window, {
  ASSISTANT_LIMITS, assistantValidate, assistantRequestBody, assistantErrorKind, assistantError,
  assistantReadLink, assistantHref, assistantAnswerParts, assistantRetryMinutes,
});
