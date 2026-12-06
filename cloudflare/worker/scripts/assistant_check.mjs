// Tests of /api/assistant/* (src/routes/assistant.js + src/assistant/limits.js) with a fake ORIGIN fetch and a fake D1.
//   node cloudflare/worker/scripts/assistant_check.mjs        no network
import { ASSISTANT, DEFAULTS } from "../src/config.js";
import { buildTable, match } from "../src/lib/router.js";
import { ROUTE_GROUPS } from "../src/routes/registry.js";
import { ask, status } from "../src/routes/assistant.js";

let failed = 0;
function check(name, ok, info = "") {
  if (!ok) failed += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok || !info ? "" : `  — ${info}`}`);
}

function fakeDb() {
  const t = { rate_events: [], daily_salt: new Map() };
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    async first() {
      if (sql.startsWith("SELECT salt")) return { salt: t.daily_salt.get(args[0]) };
      if (sql.startsWith("SELECT COUNT")) return { n: t.rate_events.filter(e => e.scope === args[0] && e.key === args[1] && e.ts >= args[2]).length };
      throw new Error(`unexpected ${sql}`);
    },
    async run() {
      if (sql.startsWith("INSERT OR IGNORE INTO daily_salt")) { if (!t.daily_salt.has(args[0])) t.daily_salt.set(args[0], args[1]); }
      else if (sql.startsWith("INSERT INTO rate_events")) t.rate_events.push({ scope: args[0], key: args[1], ts: args[2] });
      else if (sql.startsWith("DELETE FROM rate_events")) t.rate_events = t.rate_events.filter(e => !(e.scope === args[0] && e.ts < args[1]));
      else if (sql.startsWith("INSERT INTO usage_daily")) { /* usage counter */ }
      else throw new Error(`unexpected ${sql}`);
      return {};
    },
  });
  return { prepare: sql => stmt(sql), tables: t };
}

// fake ORIGIN: records url, headers, body and the timeout the proxy armed (via setTimeout)
const seen = [];
let originMode = "ok";
const realSetTimeout = globalThis.setTimeout;
let lastTimeout = 0;
globalThis.setTimeout = (fn, ms, ...rest) => { lastTimeout = ms; return realSetTimeout(fn, 1e9, ...rest); };
globalThis.fetch = async (url, init) => {
  seen.push({ url, headers: new Headers(init.headers), body: init.body ? new TextDecoder().decode(init.body) : "", timeout: lastTimeout });
  if (originMode === "down") throw new TypeError("network");
  return new Response(JSON.stringify({ answer: "a", found: true, citations: [], offline: false }), { status: 200, headers: { "content-type": "application/json" } });
};

const env = { DB: fakeDb(), ORIGIN: "https://origin.test" };
const ctx = { waitUntil: () => {} };
const askReq = (ip, body = JSON.stringify({ question: "톨루엔 저장?", lang: "ko" })) => {
  const request = new Request("https://chemip.org/api/assistant/ask", {
    method: "POST", body, headers: { "content-type": "application/json", "cf-connecting-ip": ip } });
  return ask({ request, env, ctx, url: new URL(request.url) });
};

const table = buildTable(ROUTE_GROUPS);
check("registry: POST /api/assistant/ask and GET /api/assistant/status are Worker routes",
  !!match(table, "POST", "/api/assistant/ask") && !!match(table, "GET", "/api/assistant/status") && !match(table, "GET", "/api/assistant/ask"));

const r1 = await askReq("203.0.113.1");
const s1 = seen.at(-1);
check("allowed: proxied to ORIGIN with the same path and body", r1.status === 200 && s1.url === "https://origin.test/api/assistant/ask"
  && JSON.parse(s1.body).question === "톨루엔 저장?", JSON.stringify(s1 && { url: s1.url, body: s1.body }));
check("allowed: long timeout, loop header set, client IP not forwarded", s1.timeout === ASSISTANT.ORIGIN_TIMEOUT_MS
  && s1.headers.get("x-chemip-worker-proxy") === "1" && !s1.headers.get("cf-connecting-ip"), `timeout=${s1.timeout}`);
check("allowed: answer passes through marked as origin", r1.headers.get("x-chemip-source") === "origin" && (await r1.json()).found === true);

for (let i = 1; i < ASSISTANT.CLIENT_HOUR_MAX; i += 1) await askReq("203.0.113.1");
const over = await askReq("203.0.113.1");
check("11th request in an hour from one client → 429 rate_limited + retry-after", over.status === 429
  && (await over.json()).error === "rate_limited" && over.headers.get("retry-after") === String(ASSISTANT.RETRY_HOUR_S));
check("another client is not affected", (await askReq("198.51.100.7")).status === 200);

const realNow = Date.now;
let shift = 0;
Date.now = () => realNow() + shift;
let dayCodes = [];
for (let h = 1; h <= 3; h += 1) {
  shift = h * 3601 * 1000;
  for (let i = 0; i < ASSISTANT.CLIENT_HOUR_MAX; i += 1) dayCodes.push((await askReq("203.0.113.1")).status);
}
check("daily cap: 30 per client per day (the 31st is refused even in a fresh hour)",
  dayCodes.filter(c => c === 200).length === ASSISTANT.CLIENT_DAY_MAX - ASSISTANT.CLIENT_HOUR_MAX
  && dayCodes.at(-1) === 429, dayCodes.join(","));
Date.now = realNow;

const before = seen.length;
const big = await askReq("192.0.2.5", JSON.stringify({ question: "x".repeat(ASSISTANT.MAX_BODY_BYTES) }));
check("body over MAX_BODY_BYTES → 413, origin not called", big.status === 413 && seen.length === before);

originMode = "down";
const off = await askReq("192.0.2.6");
check("PC unreachable → 503 offline", off.status === 503 && (await off.json()).error === "offline");
originMode = "ok";

const stReq = new Request("https://chemip.org/api/assistant/status");
const st = await status({ request: stReq, env, ctx, url: new URL(stReq.url) });
check("status: proxied with the default proxy timeout", st.status === 200 && seen.at(-1).url === "https://origin.test/api/assistant/status"
  && seen.at(-1).timeout === DEFAULTS.ORIGIN_TIMEOUT_MS, `timeout=${seen.at(-1).timeout}`);

const failing = { DB: { prepare: () => { throw new Error("d1 down"); } }, ORIGIN: "https://origin.test" };
const fo = new Request("https://chemip.org/api/assistant/ask", { method: "POST", body: "{}", headers: { "cf-connecting-ip": "192.0.2.9" } });
const foRes = await ask({ request: fo, env: failing, ctx, url: new URL(fo.url) });
check("D1 error → fail-open (the PC keeps its own global cap)", foRes.status === 200);

globalThis.setTimeout = realSetTimeout;
console.log(failed ? `\n${failed} FAILED` : "\nall assistant checks passed");
process.exit(failed ? 1 : 0);
