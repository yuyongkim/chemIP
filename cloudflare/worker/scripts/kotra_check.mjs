// Tests of src/upstreams/kotra.js request(): one retry on timeout / 5xx / network error, no retry on 4xx, successful
// answers served from the colo cache, the API key never part of the cache key. Fake fetch + in-memory caches.default.
//   node scripts/kotra_check.mjs        (no network)
// Regression for the 2026-12-05 occasional 502 on /api/regulations/kotra/reach (single 10 s try, no cache).
import { marketNews } from "../src/upstreams/kotra.js";

const results = [];
const check = (name, ok, note = "") => { results.push(!!ok); console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`); };

// in-memory Cache API
const store = new Map();
globalThis.caches = { default: {
  match: async (req) => (store.has(req.url) ? new Response(store.get(req.url)) : undefined),
  put: async (req, res) => { store.set(req.url, await res.text()); },
} };

let script = [];          // per call: "timeout" | "throw" | <status number> | "ok"
const calls = [];
const OK_BODY = JSON.stringify({ response: { header: { resultCode: "00" }, body: { totalCnt: "1", items: { item: [{ newsTitl: "REACH 개정", cntryNm: "EU" }] } } } });
globalThis.fetch = async (url, init = {}) => {
  calls.push(String(url));
  const step = script.shift() ?? "ok";
  if (step === "timeout") {
    return new Promise((_, reject) => init.signal.addEventListener("abort", () => { const e = new Error("aborted"); e.name = "AbortError"; reject(e); }));
  }
  if (step === "throw") throw new TypeError("network down");
  if (typeof step === "number") return new Response("err", { status: step });
  return new Response(OK_BODY, { status: 200, headers: { "content-type": "application/json" } });
};

const env = { KOTRA_API_KEY_DECODED: "SECRET-KEY-123", KOTRA_TIMEOUT_MS: "50", KOTRA_RETRIES: "1", KOTRA_CACHE_SEC: "60" };
const run = async (steps, keyword) => { script = [...steps]; calls.length = 0; return marketNews(env, { keyword, pageNo: 1, numOfRows: 8 }); };

let r = await run(["timeout", "ok"], "REACH a");
check("timeout then ok → success after one retry", r.status === "success" && r.total === 1 && calls.length === 2, `${r.status} calls=${calls.length}`);
r = await run([503, "ok"], "REACH b");
check("503 then ok → success", r.status === "success" && calls.length === 2);
r = await run(["throw", "ok"], "REACH c");
check("network error then ok → success", r.status === "success" && calls.length === 2);
r = await run(["timeout", "timeout"], "REACH d");
check("two timeouts → error (route answers 502), exactly 2 calls", r.status === "error" && /Timeout/.test(r.message) && calls.length === 2);
r = await run([404], "REACH e");
check("404 → no retry", r.status === "error" && calls.length === 1);
r = await run(["ok"], "REACH f");
const again = await run(["timeout", "timeout"], "REACH f");
check("success is cached: same query again makes no upstream call", again.status === "success" && calls.length === 0);
check("failed answers are not cached", (await run(["ok"], "REACH d")).status === "success");
check("API key never in the cache key", [...store.keys()].every((k) => !k.includes("SECRET-KEY-123")), `${store.size} keys`);

const failed = results.filter((x) => !x).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
