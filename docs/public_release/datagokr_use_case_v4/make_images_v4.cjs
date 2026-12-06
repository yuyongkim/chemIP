// 공공데이터포털 운영계정 신청서용 이미지(v4, 2026-11-29): 대표 이미지(썸네일 248x93)와 서비스 캡처 9장.
// 실행: node make_images_v4.cjs [thumb|shots]  (G:/MSDS/frontend/node_modules/playwright 사용, 운영 https://chemip.org 기준)
// 이 PC 의 DNS 가 chemip.org 를 못 찾을 때를 위해 Cloudflare 주소로 고정해 둔다(--host-resolver-rules).
const path = require("path");
const { chromium } = require("G:/MSDS/frontend/node_modules/playwright");
const OUT = __dirname;
const SITE = "https://chemip.org";
const SUB = "/?view=product&pv=chemical&chem=001008"; // 벤젠(KOSHA chem_id 001008)
const SHOTS = [
  ["10_capture_01_home_v4.png", "/", { w: 1440, h: 900 }],
  ["10_capture_02_search_v4.png", "/?view=search&q=%EB%B2%A4%EC%A0%A0", { w: 1440, h: 900 }],
  ["10_capture_03_msds_v4.png", SUB + "&tab=msds", { w: 1440, h: 900 }, "text=MSDS 16개 항목", "top"],
  ["10_capture_04_kr_regulation_v4.png", SUB + "&tab=trade", { w: 1440, h: 900 }, "#reg, [id*=law], .tc-section"],
  ["10_capture_05_trade_v4.png", SUB + "&tab=trade", { w: 1440, h: 900 }, "[id*=trade], [id*=hs]"],
  ["10_capture_06_ghs_label_v4.png", "/?view=ghslabel&chem=001008", { w: 1440, h: 900 }],
  ["10_capture_07_substance_page_v4.png", "/cas/71-43-2", { w: 1440, h: 900 }],
  ["10_capture_08_sources_v4.png", "/?view=sources", { w: 1440, h: 900 }],
  ["10_capture_09_mobile_v4.png", "/", { w: 390, h: 844, mobile: true }],
];

const THUMB_HTML = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;width:248px;height:93px;overflow:hidden;font-family:"Pretendard GOV Variable","Malgun Gothic",sans-serif}
.t{box-sizing:border-box;width:248px;height:93px;padding:14px 16px;display:flex;flex-direction:column;justify-content:center;gap:6px;
background:linear-gradient(135deg,#eaf2ff,#ffffff 70%);border:1px solid #d9e2ef}
.b{display:flex;align-items:center;gap:8px;font-weight:800;font-size:22px;letter-spacing:-.02em;color:#111827}
.m{width:26px;height:26px;border-radius:6px;background:#111827;color:#fff;display:grid;place-items:center;font:700 12px/1 Consolas,monospace}
.s{font-size:12.5px;font-weight:600;color:#1d4ed8;letter-spacing:-.01em}.u{font:500 10.5px/1 Consolas,monospace;color:#6b7280}
</style><div class="t"><div class="b"><div class="m">Ch</div>ChemIP</div><div class="s">화학물질 MSDS·규제 통합 조회</div><div class="u">chemip.org · 무료 · 오픈소스</div></div>`;

async function thumb(browser) {
  for (const [name, dpr] of [["20_thumbnail_248x93_v4.png", 1], ["20_thumbnail_496x186_v4.png", 2]]) {
    const p = await browser.newPage({ viewport: { width: 248, height: 93 }, deviceScaleFactor: dpr });
    await p.setContent(THUMB_HTML);
    await p.screenshot({ path: path.join(OUT, name) });
    await p.close();
    console.log("saved", name);
  }
}

async function shots(browser) {
  const only = process.argv[3]; // 파일 이름 앞부분(예: 10_capture_03)만 다시 찍기
  for (const [name, url, vp, anchor, mode] of SHOTS) {
    if (only && !name.startsWith(only)) continue;
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: !!vp.mobile, deviceScaleFactor: vp.mobile ? 2 : 1, locale: "ko-KR" });
    const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", e => errs.push(String(e)));
    await p.goto(SITE + url, { waitUntil: "networkidle", timeout: 90000 });
    await p.waitForTimeout(2500);
    if (anchor) {
      const el = p.locator(anchor).first();
      if (await el.count()) {
        if (mode === "top") await el.evaluate(e => window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 140));
        else await el.scrollIntoViewIfNeeded().catch(() => {});
      }
      await p.waitForTimeout(800);
    }
    await p.screenshot({ path: path.join(OUT, name) });
    console.log("saved", name, "errors", errs.length);
    await ctx.close();
  }
}

(async () => {
  const which = process.argv[2] || "all";
  const browser = await chromium.launch({ args: ["--host-resolver-rules=MAP chemip.org 104.21.92.50"] });
  if (which === "all" || which === "thumb") await thumb(browser);
  if (which === "all" || which === "shots") await shots(browser);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
