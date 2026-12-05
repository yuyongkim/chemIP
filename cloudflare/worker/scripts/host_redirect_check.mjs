// Tests of src/routes/host_redirect.js + src/routes/path_redirect.js (table SITE_PATHS in src/config.js) and their place
// in src/index.js (both run before preflight and every route). No network.
//   node cloudflare/worker/scripts/host_redirect_check.mjs
import { canonicalHost, hostRedirect, isLegacyHost } from "../src/routes/host_redirect.js";
import { mapPath, pathRedirect } from "../src/routes/path_redirect.js";
import worker from "../src/index.js";

let failed = 0;
function check(name, ok, info = "") {
  if (!ok) failed += 1;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok || !info ? "" : `  — ${info}`}`);
}

const PROD = { CANONICAL_HOST: "chemip.org", LEGACY_HOSTS: "chemip.yule.pics,www.chemip.org", CORS_ORIGINS: "https://chemip.org,https://chemip.yule.pics" };
const req = (url, method = "GET", headers = {}) => new Request(url, { method, headers, body: ["GET", "HEAD"].includes(method) ? undefined : "{}" });

// ── module ──
check("default canonical host", canonicalHost({}) === "chemip.org", canonicalHost({}));
check("legacy host by default", isLegacyHost({}, "chemip.yule.pics") && isLegacyHost({}, "WWW.chemip.org"));
check("canonical is never legacy", !isLegacyHost({ LEGACY_HOSTS: "chemip.org,chemip.yule.pics" }, "chemip.org"));
check("other hosts untouched", !isLegacyHost(PROD, "chemip-origin.yule.pics") && !isLegacyHost(PROD, "chemip-api-test.yule-pics.workers.dev"));
check("LEGACY_HOSTS \"\" = off", !isLegacyHost({ LEGACY_HOSTS: "" }, "chemip.yule.pics"));
check("LEGACY_HOSTS unset = default list", isLegacyHost({ CANONICAL_HOST: "chemip.org" }, "chemip.yule.pics"));

// ── path map (pure) ──
const pathCases = [
  ["/chemip", "", "/"],
  ["/chemip", "?view=product&pv=chemical&chem=001008", "/?view=product&pv=chemical&chem=001008"],
  ["/chemip/", "?q=%EB%B2%A4%EC%A0%A0", "/?q=%EB%B2%A4%EC%A0%A0"],
  ["/chemip/index.html", "", "/"],
  ["/chemip/dist/index.html", "?lang=en", "/?lang=en"],
  ["/chemip/cas/71-43-2", "", "/cas/71-43-2"],
  ["/chemip/cas/71-43-2/", "", "/cas/71-43-2/"],
  ["/chemip/cas/", "", "/cas/"],
  ["/chemip/cas", "", "/cas"],
  ["/chemip/en/cas/71-43-2", "?a=1", "/en/cas/71-43-2?a=1"],
  ["/chemip/en", "", "/en"],
  ["/chemip/glossary/flash-point", "", "/glossary/flash-point"],
  ["/chemip/glossary", "?q=%ED%95%9C", "/glossary?q=%ED%95%9C"],
  ["/home", "", "/"], ["/patents", "?q=x", "/?q=x"], ["/guide", "", "/"], ["/drugs", "", "/"], ["/ghs", "", "/"],
  ["/trade", "", "/"], ["/docs", "", "/"], ["/chemical", "", "/"],
  ["/chemical/001008", "", "/?view=product&pv=chemical&chem=001008"],
  ["/chemical/001008/bilingual", "?lang=en", "/?view=product&pv=chemical&chem=001008&lang=en"],
  ["/chemical/71-43-2", "?chem=x", "/?view=product&pv=chemical&chem=71-43-2"],
  ["/chemical/%EB%B2%A4%EC%A0%A0", "", "/?view=product&pv=chemical&chem=%EB%B2%A4%EC%A0%A0"],
  ["/chemical/", "", "/"],
  ["/chemip/product/001234", "?lang=en", "/product/001234?lang=en"],
  ["/chemip/sitemaps", "", "/sitemaps"],
];
for (const [p, q, want] of pathCases) {
  const got = mapPath(p, q);
  check(`map ${p}${q} → ${want}`, got === want, String(got));
}
// static assets and current paths: no redirect
const unmapped = ["/", "/cas/71-43-2", "/en/cas/", "/glossary/", "/sitemap.xml", "/sitemaps/cas-ko.xml", "/robots.txt",
  "/chemip/dist/app.js", "/chemip/vendor/react.production.min.js", "/chemip/vendor/fonts/x/y.css", "/chemip/data/world-110m.json",
  "/chemip/assets/ghs/GHS02.svg", "/chemip/faq/faq1_export.png", "/chemip/tokens.css", "/chemip/label.html", "/chemip/app.jsx",
  "/api/feedback/meta", "/data/v1/p/001008.json", "/data/v1/search/manifest.json", "/google5299d3d91ba2dbe2.html", "/chemipx", "/homepage"];
for (const p of unmapped) check(`no map ${p}`, mapPath(p, "?v=1") === null, String(mapPath(p, "?v=1")));

// ── path redirect (any host) ──
const pr = (url, method = "GET") => pathRedirect(req(url, method));
let x = pr("https://chemip.org/chemip?lang=en");
check("canonical GET /chemip → 301 /", x && x.status === 301 && x.headers.get("location") === "https://chemip.org/?lang=en", x && `${x.status} ${x.headers.get("location")}`);
x = pr("https://chemip.org/chemip/cas/71-43-2", "HEAD");
check("canonical HEAD /chemip/cas → 301 /cas", x && x.status === 301 && x.headers.get("location") === "https://chemip.org/cas/71-43-2", x && `${x.status} ${x.headers.get("location")}`);
x = pr("https://chemip.org/chemip/", "POST");
check("canonical POST /chemip/ → 308 /", x && x.status === 308 && x.headers.get("location") === "https://chemip.org/", x && String(x.status));
check("canonical OPTIONS: no redirect", pr("https://chemip.org/chemip", "OPTIONS") === null);
x = pr("https://chemip-test.pages.dev/chemical/001008");
check("pages.dev /chemical (Function → Worker) stays on that host", x && x.headers.get("location") === "https://chemip-test.pages.dev/?view=product&pv=chemical&chem=001008", x && x.headers.get("location"));
check("canonical /: no redirect", pr("https://chemip.org/") === null && pr("https://chemip.org/?view=board") === null);

// ── host redirect (legacy host: new host and new path in one hop) ──
const cases = [
  ["GET", "https://chemip.yule.pics/chemip/product/001234?lang=en&x=1", 301, "https://chemip.org/product/001234?lang=en&x=1"],
  ["HEAD", "https://chemip.yule.pics/", 301, "https://chemip.org/"],
  ["GET", "https://chemip.yule.pics/chemip", 301, "https://chemip.org/"],
  ["GET", "https://chemip.yule.pics/chemip?view=product&pv=chemical&chem=001008", 301, "https://chemip.org/?view=product&pv=chemical&chem=001008"],
  ["GET", "https://chemip.yule.pics/chemip/", 301, "https://chemip.org/"],
  ["GET", "https://chemip.yule.pics/chemip/index.html", 301, "https://chemip.org/"],
  ["GET", "https://chemip.yule.pics/chemip/cas/71-43-2", 301, "https://chemip.org/cas/71-43-2"],
  ["GET", "https://chemip.yule.pics/chemip/en/cas/71-43-2", 301, "https://chemip.org/en/cas/71-43-2"],
  ["GET", "https://chemip.yule.pics/chemical/001008", 301, "https://chemip.org/?view=product&pv=chemical&chem=001008"],
  ["GET", "https://chemip.yule.pics/home", 301, "https://chemip.org/"],
  ["GET", "https://chemip.yule.pics/chemip/dist/app.js?v=abc", 301, "https://chemip.org/chemip/dist/app.js?v=abc"],
  ["GET", "https://chemip.yule.pics/sitemap.xml", 301, "https://chemip.org/sitemap.xml"],
  ["GET", "https://chemip.yule.pics/google1234abcd.html", 301, "https://chemip.org/google1234abcd.html"],
  ["GET", "https://www.chemip.org/", 301, "https://chemip.org/"],
  ["GET", "https://www.chemip.org/cas/71-43-2", 301, "https://chemip.org/cas/71-43-2"],
  ["GET", "https://www.chemip.org/chemip/glossary?q=%ED%95%9C", 301, "https://chemip.org/glossary?q=%ED%95%9C"],
  ["POST", "https://chemip.yule.pics/api/feedback", 308, "https://chemip.org/api/feedback"],
  ["PATCH", "https://www.chemip.org/api/feedback/3", 308, "https://chemip.org/api/feedback/3"],
  ["DELETE", "https://chemip.yule.pics/api/feedback/3?x=", 308, "https://chemip.org/api/feedback/3?x="],
];
for (const [method, url, status, location] of cases) {
  const r = hostRedirect(req(url, method), PROD);
  check(`${method} ${url} → ${status}`, r && r.status === status && r.headers.get("location") === location,
    r ? `${r.status} ${r.headers.get("location")}` : "null");
}
check("canonical host: no redirect", hostRedirect(req("https://chemip.org/chemip"), PROD) === null);
check("OPTIONS on legacy host: no redirect", hostRedirect(req("https://chemip.yule.pics/api/feedback", "OPTIONS"), PROD) === null);
check("custom CANONICAL_HOST", hostRedirect(req("https://chemip.yule.pics/a?b=1"), { ...PROD, CANONICAL_HOST: "example.org" })
  .headers.get("location") === "https://example.org/a?b=1");

// ── wiring in src/index.js ──
const ctx = { waitUntil() {}, passThroughOnException() {} };
let r = await worker.fetch(req("https://chemip.yule.pics/chemip?lang=ko"), PROD, ctx);
check("index: legacy GET /chemip → 301 https://chemip.org/ (one hop)", r.status === 301 && r.headers.get("location") === "https://chemip.org/?lang=ko", `${r.status} ${r.headers.get("location")}`);
r = await worker.fetch(req("https://chemip.org/chemip/cas/71-43-2"), PROD, ctx);
check("index: canonical /chemip/cas → 301 /cas", r.status === 301 && r.headers.get("location") === "https://chemip.org/cas/71-43-2", `${r.status} ${r.headers.get("location")}`);
r = await worker.fetch(req("https://chemip.org/chemical/001008"), PROD, ctx);
check("index: canonical /chemical/<id> → 301 substance view", r.status === 301 && r.headers.get("location") === "https://chemip.org/?view=product&pv=chemical&chem=001008", `${r.status} ${r.headers.get("location")}`);
r = await worker.fetch(req("https://chemip.org/chemip/dist/app.js?v=1"), PROD, ctx);
check("index: asset under /chemip/ is not redirected (404 without SITE_ORIGIN)", r.status === 404, String(r.status));
// Site pages reach SITE_ORIGIN (Pages) with the same path: /, /cas/*, /en/*, /glossary/*, /sitemaps/*, /sitemap.xml, /robots.txt
const seen = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (u) => { seen.push(String(u)); return new Response("<!doctype html><p>ok</p>", { status: 200, headers: { "content-type": "text/html" } }); };
try {
  const SITE = { ...PROD, SITE_ORIGIN: "https://chemip-9h6.pages.dev" };
  for (const p of ["/", "/?view=board", "/cas/71-43-2", "/en/cas/", "/glossary/", "/sitemaps/cas-ko.xml", "/sitemap.xml", "/robots.txt", "/chemip/dist/app.js?v=1"]) {
    seen.length = 0;
    r = await worker.fetch(req(`https://chemip.org${p}`), SITE, ctx);
    check(`index: ${p} → Pages`, r.status === 200 && seen[0] === `https://chemip-9h6.pages.dev${p}` && r.headers.get("x-chemip-source") === "pages", `${r.status} ${seen[0]}`);
  }
} finally {
  globalThis.fetch = realFetch;
}
r = await worker.fetch(req("https://chemip.yule.pics/api/feedback", "POST", { origin: "https://chemip.yule.pics" }), PROD, ctx);
check("index: legacy POST → 308 with CORS header", r.status === 308 && r.headers.get("access-control-allow-origin") === "https://chemip.yule.pics",
  `${r.status} ${r.headers.get("access-control-allow-origin")}`);
r = await worker.fetch(req("https://chemip.yule.pics/api/feedback", "OPTIONS", { origin: "https://chemip.yule.pics" }), PROD, ctx);
check("index: legacy OPTIONS → 204 preflight", r.status === 204 && r.headers.get("access-control-allow-origin") === "https://chemip.yule.pics", String(r.status));
r = await worker.fetch(req("https://chemip.org/nothing-here"), PROD, ctx);
check("index: canonical host reaches the router (404 without SITE_ORIGIN)", r.status === 404, String(r.status));

console.log(failed ? `\n${failed} FAILED` : "\nall ok");
process.exit(failed ? 1 : 0);
