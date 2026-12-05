// Unit tests (node, no browser) for the overseas-visitor language rules, 2026-12-06:
//   (a) geo_lang_core.jsx: geoAutoLang decision table, bot UA, cookie / trace parsing
//   (b) Worker cloudflare/worker/src/lib/geo_lang.js: same bot regex and cookie name as the core, geoCookie() output
//   (c) lang.jsx (+ core) in a vm: CHEMIP_LANG per environment, explicit choice saved only from ?lang= / setChemipLang,
//       auto English never saved, legacy key "chemip-lang" removed, no core = Korean as before
//   (d) scripts/seo_pages/geo_lang_switch.js (+ core, inlined the way layout.py does): redirect / no redirect, click records
//       the choice, trace fallback, storage blocked
//
//   node frontend/scripts/tests/test_geo_lang.cjs
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { pathToFileURL } = require("url");

const PROJECT = path.join(__dirname, "..", "..", "..");
const CHEMIP = path.join(PROJECT, "frontend", "public", "chemip");
const CORE_SRC = fs.readFileSync(path.join(CHEMIP, "geo_lang_core.jsx"), "utf8");
const LANG_SRC = fs.readFileSync(path.join(CHEMIP, "lang.jsx"), "utf8");
const TRACE_SRC = fs.readFileSync(path.join(CHEMIP, "lang_geo_trace.jsx"), "utf8");
const SWITCH_SRC = fs.readFileSync(path.join(PROJECT, "scripts", "seo_pages", "geo_lang_switch.js"), "utf8");
const WORKER_GEO = path.join(PROJECT, "cloudflare", "worker", "src", "lib", "geo_lang.js");

const results = [];
const check = (name, ok, note = "") => { results.push(!!ok); console.log(`${ok ? "PASS" : "FAIL"} ${name}${ok || !note ? "" : ` — ${note}`}`); };

const UA = {
  chrome: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
  googlebot: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  googlebotMobile: "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.69 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  inspection: "Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)",
  lighthouse: "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse",
  headless: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36",
  bing: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
  googleOther: "Mozilla/5.0 (compatible; GoogleOther)",
  yeti: "Mozilla/5.0 (compatible; Yeti/1.1; +https://naver.me/spd)",
  daumApp: "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 DaumApps/5.0",
};

// ---------- (a) core ----------
function loadCore() {
  const ctx = vm.createContext({ console });
  ctx.window = ctx;
  vm.runInContext(CORE_SRC, ctx, { filename: "geo_lang_core.jsx" });
  return ctx;
}
const core = loadCore();
const auto = o => core.geoAutoLang({ country: "", uaIsBot: false, browserLangs: ["en-US", "en"], explicitChoice: "", ...o });
check("KR → null", auto({ country: "KR" }) === null);
check("US → en", auto({ country: "US" }) === "en");
check("DE, JP → en", auto({ country: "DE" }) === "en" && auto({ country: "JP" }) === "en");
check("unknown country ('', XX, T1, lowercase) → null",
  [ "", "XX", "T1", "us", undefined ].every(c => auto({ country: c }) === null));
check("bot → null", auto({ country: "US", uaIsBot: true }) === null);
check("ko browser abroad → null", auto({ country: "US", browserLangs: ["en-US", "ko-KR"] }) === null
  && auto({ country: "US", browserLangs: ["ko"] }) === null);
check("non-ko browser lang codes (kok, kn) are not Korean", auto({ country: "US", browserLangs: ["kok-IN", "kn"] }) === "en");
check("explicit ko → null", auto({ country: "US", explicitChoice: "ko" }) === null);
check("explicit en → null (explicit choice is applied by the caller, not auto)", auto({ country: "US", explicitChoice: "en" }) === null);
check("invalid explicit value ignored", auto({ country: "US", explicitChoice: "fr" }) === "en");
check("no input → null", core.geoAutoLang() === null);

for (const k of ["googlebot", "googlebotMobile", "inspection", "lighthouse", "headless", "bing", "googleOther", "yeti"]) {
  check(`bot UA: ${k}`, core.geoLangIsBot(UA[k]));
}
for (const k of ["chrome", "iphone", "daumApp"]) check(`browser UA not a bot: ${k}`, !core.geoLangIsBot(UA[k]));

check("country from cookie", core.geoLangCountryFromCookie("a=1; chemip-geo=US; b=2") === "US"
  && core.geoLangCountryFromCookie("chemip-geo=KR") === "KR" && core.geoLangCountryFromCookie("xchemip-geo=US") === ""
  && core.geoLangCountryFromCookie("chemip-geo=usa") === "" && core.geoLangCountryFromCookie("") === "");
check("country from trace", core.geoLangCountryFromTrace("fl=1\nh=chemip.org\nloc=DE\ntls=TLSv1.3\n") === "DE"
  && core.geoLangCountryFromTrace("loc=JP") === "JP" && core.geoLangCountryFromTrace("colo=ICN\n") === ""
  && core.geoLangCountryFromTrace("xloc=US\n") === "");
check("explicit: storage first, then cookie", core.geoLangExplicit("ko", "chemip-lang-choice=en") === "ko"
  && core.geoLangExplicit(null, "chemip-lang-choice=en") === "en" && core.geoLangExplicit("zz", "") === "");
check("choice cookie string", core.geoLangChoiceCookie("en", true) === "chemip-lang-choice=en; Path=/; Max-Age=31536000; SameSite=Lax; Secure"
  && !/Secure/.test(core.geoLangChoiceCookie("ko", false)));

// ---------- (c) lang.jsx ----------
function cookieJar(initial) {
  const jar = new Map();
  for (const p of String(initial || "").split(";")) { const [k, v] = p.trim().split("="); if (k) jar.set(k, v); }
  return {
    jar,
    get cookie() { return [...jar].map(([k, v]) => `${k}=${v}`).join("; "); },
    set cookie(s) { const [kv] = String(s).split(";"); const i = kv.indexOf("="); jar.set(kv.slice(0, i).trim(), kv.slice(i + 1)); },
  };
}
function memStorage(init = {}, blocked = false) {
  const m = new Map(Object.entries(init));
  const guard = () => { if (blocked) throw new Error("SecurityError"); };
  return { m, getItem: k => (guard(), m.has(k) ? m.get(k) : null), setItem: (k, v) => (guard(), m.set(k, String(v))),
    removeItem: k => (guard(), m.delete(k)) };
}

function runApp({ cookie = "", search = "", stored = {}, langs = ["en-US", "en"], ua = UA.chrome, withCore = true, trace = false } = {}) {
  const doc = cookieJar(cookie);
  const html = {};
  const ls = memStorage(stored);
  const assigned = [];
  const ctx = vm.createContext({
    console, URL, URLSearchParams, setTimeout, clearTimeout,
    location: { search, href: `https://chemip.org/${search}`, protocol: "https:", assign: u => assigned.push(u), replace: u => assigned.push(`replace:${u}`) },
    localStorage: ls, sessionStorage: memStorage(),
    navigator: { userAgent: ua, languages: langs, language: langs[0] },
    document: { documentElement: html, get cookie() { return doc.cookie; }, set cookie(v) { doc.cookie = v; } },
    addEventListener() {}, removeEventListener() {},
  });
  ctx.window = ctx;
  if (withCore) vm.runInContext(CORE_SRC, ctx, { filename: "geo_lang_core.jsx" });
  vm.runInContext(LANG_SRC, ctx, { filename: "lang.jsx" });
  const info = vm.runInContext("CHEMIP_LANG_INFO", ctx);
  return { ctx, lang: vm.runInContext("CHEMIP_LANG", ctx), info, ls, doc, html, assigned };
}

{
  const r = runApp({ cookie: "chemip-geo=US" });
  check("app: US cookie + en browser → en (auto)", r.lang === "en" && r.info.source === "auto" && r.html.lang === "en", JSON.stringify(r.info));
  check("app: auto en is not saved (storage + cookie)", !r.ls.m.has("chemip-lang-choice") && !r.doc.jar.has("chemip-lang-choice"));
  check("app: no trace when the cookie is present", r.info.traceWanted === false);
}
check("app: KR cookie → ko", runApp({ cookie: "chemip-geo=KR" }).lang === "ko");
{
  const r = runApp({});
  check("app: unknown country → ko, trace wanted", r.lang === "ko" && r.info.traceWanted === true && r.info.source === "default");
}
{
  const r = runApp({ ua: UA.googlebot, cookie: "chemip-geo=US" });
  check("app: Googlebot + US → ko, no trace", r.lang === "ko" && !r.info.traceWanted);
  check("app: Googlebot without cookie → no trace", runApp({ ua: UA.googlebot }).info.traceWanted === false);
}
check("app: ko browser abroad → ko, no trace", (() => { const r = runApp({ cookie: "chemip-geo=US", langs: ["en-US", "ko"] });
  return r.lang === "ko" && !r.info.traceWanted; })());
check("app: explicit ko (storage) beats US", runApp({ cookie: "chemip-geo=US", stored: { "chemip-lang-choice": "ko" } }).lang === "ko");
check("app: explicit en (storage) in KR → en", runApp({ cookie: "chemip-geo=KR", stored: { "chemip-lang-choice": "en" } }).lang === "en");
check("app: explicit ko from static-page cookie beats US", runApp({ cookie: "chemip-geo=US; chemip-lang-choice=ko" }).lang === "ko");
{
  const r = runApp({ cookie: "chemip-geo=US", search: "?lang=ko" });
  check("app: ?lang=ko wins and is saved", r.lang === "ko" && r.ls.m.get("chemip-lang-choice") === "ko"
    && r.doc.jar.get("chemip-lang-choice") === "ko" && r.info.source === "url");
}
{
  const r = runApp({ cookie: "chemip-geo=US", stored: { "chemip-lang": "ko" } });
  check("app: legacy chemip-lang ignored and removed", r.lang === "en" && !r.ls.m.has("chemip-lang"));
}
check("app: without geo_lang_core.jsx → ko as before", runApp({ cookie: "chemip-geo=US", withCore: false }).lang === "ko");
{
  const r = runApp({ cookie: "chemip-geo=US" });
  vm.runInContext("setChemipLang('en')", r.ctx);
  check("app: clicking the current language (EN) records it without reload", r.ls.m.get("chemip-lang-choice") === "en" && r.assigned.length === 0);
  vm.runInContext("setChemipLang('ko')", r.ctx);
  check("app: switching to ko saves and reopens with ?lang=ko", r.ls.m.get("chemip-lang-choice") === "ko"
    && r.doc.jar.get("chemip-lang-choice") === "ko" && /[?&]lang=ko/.test(r.assigned[0] || ""), r.assigned.join(","));
}

// lang_geo_trace.jsx: fetch once, write the cookie, reload once
async function runTrace({ traceText = "loc=US\n", touched = false, cookieBlocked = false, onceDone = false, ok = true } = {}) {
  const r = runApp({});
  const calls = [];
  const listeners = {};
  const ss = memStorage(onceDone ? { "chemip-geo-trace-reload": "1" } : {});
  let blockCookie = cookieBlocked;
  const docCookie = r.doc;
  Object.assign(r.ctx, {
    sessionStorage: ss,
    fetch: url => { calls.push(url); if (touched) (listeners.pointerdown || []).forEach(f => f()); return Promise.resolve({ ok, text: () => Promise.resolve(traceText) }); },
    addEventListener: (e, f) => { (listeners[e] = listeners[e] || []).push(f); },
    removeEventListener() {},
    AbortController: class { constructor() { this.signal = {}; } abort() {} },
  });
  if (blockCookie) Object.defineProperty(r.ctx.document, "cookie", { get: () => "", set: () => {} });
  vm.runInContext(TRACE_SRC, r.ctx, { filename: "lang_geo_trace.jsx" });
  await new Promise(res => setTimeout(res, 20));
  return { calls, assigned: r.assigned, jar: docCookie.jar, ss };
}

// ---------- (d) static page script ----------
const inline = src => src.split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith("//")).join("\n");
const STATIC_JS = `(function(){\n${inline(CORE_SRC)}\n${inline(SWITCH_SRC)}\n})();`;

async function runStatic({ to = "en", cookie = "", stored = {}, langs = ["en-US"], ua = UA.chrome, blocked = false, traceText = null } = {}) {
  const doc = cookieJar(cookie);
  const ls = memStorage(stored, blocked);
  const replaced = [];
  const fetched = [];
  const handlers = {};
  const link = { addEventListener: (e, f) => { handlers[e] = f; } };
  const ctx = vm.createContext({
    console, setTimeout, clearTimeout, Date,
    location: { protocol: "https:", replace: u => replaced.push(u) },
    localStorage: ls,
    navigator: { userAgent: ua, languages: langs, language: langs[0] },
    document: { currentScript: { previousElementSibling: { querySelector: () => link } },
      get cookie() { return doc.cookie; }, set cookie(v) { doc.cookie = v; } },
    addEventListener() {}, removeEventListener() {},
    AbortController: class { constructor() { this.signal = {}; } abort() {} },
  });
  ctx.window = ctx;
  if (traceText !== null) ctx.fetch = u => { fetched.push(u); return Promise.resolve({ ok: true, text: () => Promise.resolve(traceText) }); };
  const href = to === "en" ? "/en/cas/108-88-3" : "/cas/108-88-3";
  vm.runInContext(STATIC_JS.replace("__CFG__", JSON.stringify({ to, href })), ctx, { filename: "static-inline.js" });
  await new Promise(res => setTimeout(res, 20));
  return { replaced, fetched, ls, doc, handlers };
}

async function main() {
  check("static: inlined script parses", (() => { try { new vm.Script(STATIC_JS.replace("__CFG__", "{}")); return true; } catch (e) { return false; } })());
  let s = await runStatic({ cookie: "chemip-geo=US" });
  check("static: KO page + US + en browser → replace to English", s.replaced.length === 1 && s.replaced[0] === "/en/cas/108-88-3", s.replaced.join(","));
  check("static: auto redirect does not record a choice", !s.ls.m.has("chemip-lang-choice") && !s.doc.jar.has("chemip-lang-choice"));
  s = await runStatic({ cookie: "chemip-geo=KR" });
  check("static: KR → stays", s.replaced.length === 0);
  s = await runStatic({ cookie: "chemip-geo=US", ua: UA.googlebot });
  check("static: Googlebot + US → stays", s.replaced.length === 0);
  s = await runStatic({ cookie: "chemip-geo=US", ua: UA.inspection });
  check("static: Google-InspectionTool + US → stays", s.replaced.length === 0);
  s = await runStatic({ cookie: "chemip-geo=US", langs: ["en-US", "ko-KR"] });
  check("static: ko browser abroad → stays", s.replaced.length === 0);
  s = await runStatic({ cookie: "chemip-geo=US", stored: { "chemip-lang-choice": "ko" } });
  check("static: explicit ko (storage) → stays", s.replaced.length === 0);
  s = await runStatic({ cookie: "chemip-geo=US; chemip-lang-choice=en" });
  check("static: explicit en (cookie) → stays (auto never runs again)", s.replaced.length === 0);
  s = await runStatic({ cookie: "chemip-geo=US", blocked: true });
  check("static: storage blocked → stays", s.replaced.length === 0);
  s = await runStatic({ to: "ko", cookie: "chemip-geo=US" });
  check("static: English page never redirects", s.replaced.length === 0);
  s = await runStatic({});
  check("static: unknown country, no fetch → stays", s.replaced.length === 0);
  s = await runStatic({ traceText: "h=chemip.org\nloc=US\n" });
  check("static: no cookie → trace loc=US → replace + geo cookie", s.fetched[0] === "/cdn-cgi/trace" && s.replaced[0] === "/en/cas/108-88-3"
    && s.doc.jar.get("chemip-geo") === "US", JSON.stringify({ f: s.fetched, r: s.replaced }));
  s = await runStatic({ traceText: "loc=KR\n" });
  check("static: trace loc=KR → stays", s.replaced.length === 0 && s.fetched.length === 1);
  s = await runStatic({ traceText: "loc=US\n", ua: UA.googlebot });
  check("static: bot → no trace request", s.fetched.length === 0 && s.replaced.length === 0);
  s = await runStatic({ to: "en", cookie: "chemip-geo=KR" });
  s.handlers.click();
  check("static: click on English link records en (storage + cookie)", s.ls.m.get("chemip-lang-choice") === "en" && s.doc.jar.get("chemip-lang-choice") === "en");
  s = await runStatic({ to: "ko", cookie: "chemip-geo=US" });
  s.handlers.click();
  check("static: click on 한국어 link records ko", s.ls.m.get("chemip-lang-choice") === "ko" && s.doc.jar.get("chemip-lang-choice") === "ko");
  check("static: middle click also records", typeof s.handlers.auxclick === "function");

  let t = await runTrace({});
  check("app trace: loc=US → cookie written, one replace", t.calls[0] === "/cdn-cgi/trace" && t.jar.get("chemip-geo") === "US"
    && t.assigned.length === 1 && t.assigned[0].startsWith("replace:") && t.ss.m.get("chemip-geo-trace-reload") === "1", JSON.stringify(t.assigned));
  t = await runTrace({ traceText: "loc=KR\n" });
  check("app trace: loc=KR → cookie written, no reload", t.jar.get("chemip-geo") === "KR" && t.assigned.length === 0);
  t = await runTrace({ touched: true });
  check("app trace: visitor already interacted → no reload", t.assigned.length === 0);
  t = await runTrace({ onceDone: true });
  check("app trace: already reloaded in this tab → no request", t.calls.length === 0 && t.assigned.length === 0);
  t = await runTrace({ cookieBlocked: true });
  check("app trace: cookie cannot be written → no reload (no loop)", t.assigned.length === 0);
  t = await runTrace({ ok: false });
  check("app trace: trace failed → nothing", t.assigned.length === 0);

  // ---------- (b) Worker ----------
  const w = await import(pathToFileURL(WORKER_GEO).href);
  check("worker: BOT_UA identical to core", w.BOT_UA.source === core.GEO_LANG_BOT_UA.source && w.BOT_UA.flags === core.GEO_LANG_BOT_UA.flags,
    `${w.BOT_UA.source} vs ${core.GEO_LANG_BOT_UA.source}`);
  check("worker: cookie name identical to core", w.GEO_COOKIE === core.GEO_LANG.geoCookie);
  const req = (country, ua) => ({ cf: { country }, headers: new Map([["user-agent", ua]]) });
  const c = w.geoCookie(req("us", UA.chrome));
  check("worker: browser → cookie", c === `chemip-geo=US; Path=/; Max-Age=${core.GEO_LANG.geoMaxAge}; SameSite=Lax; Secure`, c);
  check("worker: bots → no cookie", [UA.googlebot, UA.inspection, UA.lighthouse].every(u => w.geoCookie(req("US", u)) === null));
  check("worker: no country → no cookie", w.geoCookie(req("", UA.chrome)) === null && w.geoCookie({ headers: new Map() }) === null);

  const fail = results.filter(x => !x).length;
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
