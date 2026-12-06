// Playwright: 정적 한국어 페이지(scripts/seo_pages)의 해외 방문자 영어 안내 띠(geo_en_banner.js).
//   해외 쿠키 + 영어 브라우저 → 띠 표시·영어 링크·닫으면 다시 안 뜸 / KR·한국어 브라우저·봇 → 안 뜸 / 영어 페이지엔 없음
//   주소는 바뀌지 않는다(자동 이동 없음). 정적 빌드 폴더를 그대로 띄워 본다(/cdn-cgi/trace 는 404 → 쿠키만으로 판단).
//
//   set NODE_PATH=G:\MSDS\frontend\node_modules
//   node frontend/scripts/tests/browser_geo_banner_check.cjs [--out E:/dev-cache/chemip-seo/out] [--shots E:/dev-cache/chemip-geo-check]
"use strict";
const fs = require("fs");
const http = require("http");
const path = require("path");
const { chromium } = require("playwright");

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const ROOT = path.resolve(arg("--out", "E:/dev-cache/chemip-seo/out"));
const SHOTS = path.resolve(arg("--shots", "E:/dev-cache/chemip-geo-check"));
const KO = "/cas/108-88-3", EN = "/en/cas/108-88-3"; // 2026-11-29: SEO pages moved from /chemip/… to the site root

function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      const cands = [p, `${p}.html`, path.posix.join(p, "index.html")].map(x => path.join(ROOT, x));
      const f = cands.find(x => fs.existsSync(x) && fs.statSync(x).isFile());
      if (!f) { rsp.writeHead(404); rsp.end(); return; }
      rsp.writeHead(200, { "Content-Type": f.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream" });
      rsp.end(fs.readFileSync(f));
    }).listen(0, "127.0.0.1", () => res(srv));
  });
}

const results = [];
const check = (name, ok, note = "") => { results.push(!!ok); console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`); };

async function visit(browser, base, { geo, locale, ua, page: p = KO, width = 1280 }) {
  const ctx = await browser.newContext({ locale, userAgent: ua, viewport: { width, height: 800 } });
  if (geo) await ctx.addCookies([{ name: "chemip-geo", value: geo, url: base }]);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  await page.goto(base + p, { waitUntil: "networkidle" });
  return { ctx, page, errors };
}

async function main() {
  fs.mkdirSync(SHOTS, { recursive: true });
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();
  try {
    for (const width of [1280, 390]) {
      const v = await visit(browser, base, { geo: "US", locale: "en-US", width });
      const bar = await v.page.$(".geo-en");
      const info = bar && await v.page.evaluate(() => {
        const b = document.querySelector(".geo-en"), a = b.querySelector("a"), r = b.getBoundingClientRect();
        return { text: b.textContent, href: a.getAttribute("href"), first: document.querySelector("main").firstElementChild === b,
          inView: r.left >= 0 && r.right <= innerWidth + 1, overflow: document.documentElement.scrollWidth - innerWidth };
      });
      check(`[US en-US ${width}] 띠 표시·영어 링크·맨 위·화면 안`, info && info.href === EN && info.first && info.inView && info.overflow <= 0
        && /available in English/.test(info.text), JSON.stringify(info));
      check(`[US en-US ${width}] 주소 그대로(자동 이동 없음)`, new URL(v.page.url()).pathname === KO, v.page.url());
      await v.page.screenshot({ path: path.join(SHOTS, `geo_us_${width}.png`) });
      if (width === 1280) {
        await v.page.click(".geo-en button");
        check("[US] 닫기 → 띠 사라짐", !(await v.page.$(".geo-en")));
        await v.page.reload({ waitUntil: "networkidle" });
        check("[US] 닫은 뒤 다시 열어도 안 뜸", !(await v.page.$(".geo-en")));
      }
      check(`[US en-US ${width}] 스크립트 오류 없음`, v.errors.length === 0, v.errors.join(" | "));
      await v.ctx.close();
    }
    const c1 = await visit(browser, base, { geo: "US", locale: "en-US" });
    await c1.page.click(".geo-en a");
    await c1.page.waitForLoadState("networkidle");
    check("[US] 링크 → 영어 페이지", new URL(c1.page.url()).pathname === EN, c1.page.url());
    await c1.page.goto(base + KO, { waitUntil: "networkidle" });
    check("[US] 영어로 가 본 뒤 한국어 페이지엔 다시 안 뜸", !(await c1.page.$(".geo-en")));
    await c1.ctx.close();

    const cases = [
      ["KR 쿠키 + 영어 브라우저", { geo: "KR", locale: "en-US" }],
      ["US 쿠키 + 한국어 브라우저", { geo: "US", locale: "ko-KR" }],
      ["US 쿠키 + 구글봇", { geo: "US", locale: "en-US", ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" }],
      ["쿠키 없음(나라 모름)", { locale: "en-US" }],
      ["영어 페이지 + US", { geo: "US", locale: "en-US", page: EN }],
    ];
    for (const [name, o] of cases) {
      const v = await visit(browser, base, o);
      check(`[${name}] 띠 없음`, !(await v.page.$(".geo-en")));
      await v.ctx.close();
    }
  } finally {
    await browser.close();
    srv.close();
  }
  const fail = results.filter(x => !x).length;
  console.log(`\n${results.length - fail}/${results.length} passed · shots ${SHOTS}`);
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
