// Q&A assistant limits (D1 rate_events, lib/ratelimit.js): one anonymous client per hour and per day, then all users per day.
// Returns null when allowed, else seconds to wait. Fail-open on a D1 error: the PC backend keeps its own global cap
// (backend/integrations/assistant_policy.py WORKER_LIMITS / GLOBAL_LIMITS).
import { ASSISTANT } from "../config.js";
import { clientHash } from "../lib/client_hash.js";
import { allowInWindow } from "../lib/ratelimit.js";

const HOUR = 3600;
const DAY = 86400;

export async function assistantRetryAfter(request, env) {
  if (!env || !env.DB) return null;
  try {
    const key = await clientHash(request, env);
    // Shortest window first: allowInWindow records as it passes, so a refusal here never spends the daily quota.
    if (!(await allowInWindow(env.DB, "assistant_client_hour", key, ASSISTANT.CLIENT_HOUR_MAX, HOUR))) return ASSISTANT.RETRY_HOUR_S;
    if (!(await allowInWindow(env.DB, "assistant_client_day", key, ASSISTANT.CLIENT_DAY_MAX, DAY))) return ASSISTANT.RETRY_DAY_S;
    if (!(await allowInWindow(env.DB, "assistant_global_day", "global", ASSISTANT.GLOBAL_DAY_MAX, DAY))) return ASSISTANT.RETRY_DAY_S;
    return null;
  } catch (e) {
    console.error(`assistant limiter: ${e && e.message}`);
    return null;
  }
}
