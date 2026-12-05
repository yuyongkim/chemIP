// Playwright: overseas visitors get English (2026-12-06; replaces _legacy_geo_banner/browser_geo_banner_check.cjs).
// Static pages (scripts/seo_pages, geo_lang_switch.js + geo_lang_core.jsx inlined after the language link):
//   US cookie + English browser on a Korean page -> location.replace to the English pair (no history entry)
//   KR / Korean browser / Googlebot / Google-InspectionTool / no cookie / blocked storage -> stays Korean
//   English pages never go to Korean; a click on the language link (either way) records the choice and auto never runs again
// App (--app): CHEMIP_LANG from the chemip-geo cookie before first render, auto English not saved, ?lang= saved.
// The static build folder is served as is (/cdn-cgi/trace is 404 locally -> only the cookie decides).
//
//   set NODE_PATH=G:\MSDS\frontend\node_modules
//   node frontend/scripts/tests/browser_geo_lang_check.cjs [--out E:/dev-cache/chemip-seo/out] [--shots E:/dev-cache/chemip-geo-check]
//        [--app [--app-dist frontend/public/chemip/dist]]   app part needs a fresh build (node frontend/scripts/build_chemip.cjs)
"use strict";
const fs = require("fs");
const http = require("http");
const path = require("path");
const { chromium } = require("playwright");

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = path.resolve(arg("--out", "E:/dev-cache/chemip-seo/out"));
const SHOTS = path.resolve(arg("--shots", "E:/dev-cache/chemip-geo-check"));
const APP = process.argv.includes("--app");
const PUBLIC = path.join(__dirname, "..", "..", "public");
const APP_DIST = path.resolve(arg("--app-dist", path.join(PUBLIC, "chemip", "dist")));
const KO = "/cas/108-88-3", EN = "/en/cas/108-88-3", KO2 = "/cas/67-56-1", HUB = "/en/cas/";
const UA = {
  chrome: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  googlebot: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  inspection: "Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)",
};
const CHOICE = "chemip-lang-choice";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png" };
function fileFor(p) {
  if (p.startsWith("/chemip/dist/")) return [path.join(APP_DIST, p.slice("/chemip/dist/".length))];
  if (p.startsWith("/chemip/")) return [path.join(PUBLIC, p)];
  return [p, `${p}.html`, path.posix.join(p, "index.html")].map(x => path.join(ROOT, x));
}
function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      const f = fileFor(p).find(x => fs.existsSync(x) && fs.statSync(x).isFile());
      if (!f) { rsp.writeHead(404); rsp.end(); return; }
      rsp.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
      rsp.end(fs.readFileSync(f));
    }).listen(0, "127.0.0.1", () => res(srv));
  });
}

const results = [];
const check = (name, ok, note = "") => { results.push(!!ok); console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`); };
const pathOf = page => new URL(page.url()).pathname;

async function context(browser, base, { geo, locale = "en-US", ua = UA.chrome, blockStorage = false, width = 1280 }) {
  const ctx = await browser.newContext({ locale, userAgent: ua, viewport: { width, height: 800 } });
  if (geo) await ctx.addCookies([{ name: "chemip-geo", value: geo, url: base }]);
  if (blockStorage) {
    await ctx.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new DOMException("blocked", "SecurityError"); } });
    });
  }
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  return { ctx, page, errors };
}
async function open(v, url) {
  await v.page.goto(url, { waitUntil: "networkidle" });
  await v.page.waitForTimeout(300);
}
const choice = page => page.evaluate(k => ({ ls: (() => { try { return localStorage.getItem(k); } catch (e) { return "blocked"; } })(),
  cookie: (new RegExp(`(?:^|; )${k}=(ko|en)`).exec(document.cookie) || [])[1] || null }), CHOICE);

async function staticChecks(browser, base) {
  for (const width of [1280, 390]) {
    const v = await context(browser, base, { geo: "US", width });
    await open(v, base + HUB);
    await open(v, base + KO);
    check(`[US en-US ${width}] Korean page -> English pair`, pathOf(v.page) === EN, v.page.url());
    check(`[US en-US ${width}] auto switch saves no explicit choice`, (await choice(v.page)).ls === null && (await choice(v.page)).cookie === null);
    await v.page.screenshot({ path: path.join(SHOTS, `geo_us_${width}.png`) });
    await v.page.goBack({ waitUntil: "networkidle" });
    check(`[US en-US ${width}] Back skips the Korean page (location.replace)`, pathOf(v.page) === HUB, v.page.url());
    check(`[US en-US ${width}] no script errors`, v.errors.length === 0, v.errors.join(" | "));
    await v.ctx.close();
  }

  const stays = [
    ["KR cookie + English browser", { geo: "KR" }, KO],
    ["US cookie + Korean browser", { geo: "US", locale: "ko-KR" }, KO],
    ["US cookie + Googlebot", { geo: "US", ua: UA.googlebot }, KO],
    ["US cookie + Google-InspectionTool", { geo: "US", ua: UA.inspection }, KO],
    ["no cookie (country unknown, trace 404)", {}, KO],
    ["US cookie + storage blocked", { geo: "US", blockStorage: true }, KO],
    ["English page + KR cookie", { geo: "KR" }, EN],
    ["English page + US cookie", { geo: "US" }, EN],
  ];
  for (const [name, o, p] of stays) {
    const v = await context(browser, base, o);
    await open(v, base + p);
    check(`[${name}] stays on ${p}`, pathOf(v.page) === p, v.page.url());
    check(`[${name}] no script errors`, v.errors.length === 0, v.errors.join(" | "));
    await v.ctx.close();
  }

  // US visitor sent to English, clicks 한국어: explicit ko, Korean pages no longer switch (also other paths, after reload)
  {
    const v = await context(browser, base, { geo: "US" });
    await open(v, base + KO);
    check("[US] arrives on English", pathOf(v.page) === EN, v.page.url());
    await Promise.all([v.page.waitForURL(u => new URL(u).pathname === KO), v.page.click(".langsw a")]);
    await v.page.waitForTimeout(300);
    const c = await choice(v.page);
    check("[US] click 한국어 -> Korean page stays", pathOf(v.page) === KO, v.page.url());
    check("[US] click records ko (localStorage + cookie)", c.ls === "ko" && c.cookie === "ko", JSON.stringify(c));
    await v.page.reload({ waitUntil: "networkidle" });
    check("[US] reload keeps Korean", pathOf(v.page) === KO, v.page.url());
    await open(v, base + KO2);
    check("[US] another Korean page keeps Korean", pathOf(v.page) === KO2, v.page.url());
    await v.ctx.close();
  }
  // KR visitor clicks English: explicit en; later from abroad the Korean page does not auto-switch either
  {
    const v = await context(browser, base, { geo: "KR" });
    await open(v, base + KO);
    await Promise.all([v.page.waitForURL(u => new URL(u).pathname === EN), v.page.click(".langsw a")]);
    const c = await choice(v.page);
    check("[KR] click English records en", c.ls === "en" && c.cookie === "en", JSON.stringify(c));
    await v.ctx.addCookies([{ name: "chemip-geo", value: "US", url: base }]);
    await open(v, base + KO);
    check("[KR -> US] explicit choice stops the auto switch", pathOf(v.page) === KO, v.page.url());
    await v.ctx.close();
  }
}

async function appChecks(browser, base) {
  const appUrl = q => `${base}/chemip/dist/index.html${q || ""}`;
  const state = page => page.evaluate(k => ({ lang: window.CHEMIP_LANG, html: document.documentElement.lang,
    source: window.CHEMIP_LANG_INFO && window.CHEMIP_LANG_INFO.source, saved: localStorage.getItem(k), legacy: localStorage.getItem("chemip-lang") }), CHOICE);
  const cases = [
    ["US cookie + English browser", { geo: "US" }, "", s => s.lang === "en" && s.html === "en" && s.source === "auto" && s.saved === null],
    ["KR cookie", { geo: "KR" }, "", s => s.lang === "ko" && s.saved === null],
    ["US cookie + Korean browser", { geo: "US", locale: "ko-KR" }, "", s => s.lang === "ko"],
    ["US cookie + Googlebot", { geo: "US", ua: UA.googlebot }, "", s => s.lang === "ko"],
    ["no cookie", {}, "", s => s.lang === "ko"],
    ["US cookie + ?lang=ko", { geo: "US" }, "?lang=ko", s => s.lang === "ko" && s.saved === "ko"],
  ];
  for (const [name, o, q, ok] of cases) {
    const v = await context(browser, base, o);
    await v.page.goto(appUrl(q), { waitUntil: "load" });
    await v.page.waitForFunction(() => typeof window.CHEMIP_LANG === "string", null, { timeout: 30000 });
    const s = await state(v.page);
    check(`[app ${name}]`, ok(s), JSON.stringify(s));
    await v.ctx.close();
  }
  // The app's first render is already English: when React replaces the server's static intro (.static-intro, Korean, shown
  // while the bundle loads — not part of this change), <html lang> is "en" and nothing reloads the page.
  const v = await context(browser, base, { geo: "US" });
  const seen = [];
  let navigations = 0;
  v.page.on("framenavigated", f => { if (f === v.page.mainFrame()) navigations += 1; });
  await v.page.exposeFunction("__langSeen", l => seen.push(l));
  await v.page.addInitScript(() => {
    new MutationObserver(() => {
      const r = document.getElementById("app-root");
      if (!r || r.dataset.langSeen === "1" || !r.firstElementChild || r.querySelector(".static-intro")) return;
      r.dataset.langSeen = "1";
      window.__langSeen(document.documentElement.lang);
    }).observe(document, { subtree: true, childList: true });
  });
  await v.page.goto(appUrl(""), { waitUntil: "networkidle" });
  check("[app US] first React render is English, no reload", seen[0] === "en" && navigations === 1, `${seen.join(",")} nav=${navigations}`);
  await v.ctx.close();
}

async function main() {
  fs.mkdirSync(SHOTS, { recursive: true });
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();
  try {
    await staticChecks(browser, base);
    if (APP) await appChecks(browser, base);
  } finally {
    await browser.close();
    srv.close();
  }
  const fail = results.filter(x => !x).length;
  console.log(`\n${results.length - fail}/${results.length} passed · shots ${SHOTS}`);
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
