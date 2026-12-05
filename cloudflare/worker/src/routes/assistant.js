// /api/assistant/* — Q&A over the owner's Chem_Eng RAG, answered on the PC (backend/api/routes/assistant.py).
// POST /ask: body size check → per-client limits (src/assistant/limits.js) → proxy to ORIGIN with ASSISTANT.ORIGIN_TIMEOUT_MS
// (the default proxy timeout is far shorter than an answer). PC off → the proxy's 503 {"error":"offline"}.
// GET /status: plain proxy (short default timeout).
import { ASSISTANT } from "../config.js";
import { json } from "../lib/http.js";
import { assistantRetryAfter } from "../assistant/limits.js";
import { proxyToOrigin } from "./proxy.js";

const NO_STORE = { "cache-control": "no-store" };

export async function ask({ request, env, ctx, url }) {
  const body = await request.arrayBuffer();
  if (body.byteLength > ASSISTANT.MAX_BODY_BYTES) return json({ error: "too_large" }, 413, NO_STORE);
  const retry = await assistantRetryAfter(request, env);
  if (retry) return json({ error: "rate_limited", retry_after: retry }, 429, { ...NO_STORE, "retry-after": String(retry) });
  const forwarded = new Request(request.url, { method: "POST", headers: request.headers, body });
  return proxyToOrigin(forwarded, env, ctx, url, { timeoutMs: ASSISTANT.ORIGIN_TIMEOUT_MS });
}

export function status({ request, env, ctx, url }) {
  return proxyToOrigin(request, env, ctx, url);
}

export const routes = [
  { method: "POST", path: "/api/assistant/ask", handler: ask },
  { method: "GET", path: "/api/assistant/status", handler: status },
];
