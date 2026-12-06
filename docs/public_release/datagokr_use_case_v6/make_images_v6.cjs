// 공공데이터포털 운영계정 신청서용 이미지(v6, 2026-11-29): 대표 이미지(썸네일 248x93), 원본 캡처 11장(원본캡처/),
// 신청서에 올리는 합친 캡처 5장(신청서는 사진 5장·한 번 30MB까지라 화면 2~3개를 한 장에 나란히 붙인다).
// 실행: node make_images_v6.cjs [thumb|shots|compose]  (G:/MSDS/frontend/node_modules/playwright 사용, 운영 https://chemip.org 기준)
// 이 PC 의 DNS 가 chemip.org 를 못 찾을 때를 위해 Cloudflare 주소로 고정해 둔다(--host-resolver-rules).
const fs = require("fs");
const path = require("path");
const { chromium } = require("G:/MSDS/frontend/node_modules/playwright");
const OUT = __dirname;
const SITE = "https://chemip.org";
const SUB = "/?view=product&pv=chemical&chem=001008"; // 벤젠(KOSHA chem_id 001008)
const SHOTS = [
  ["10_capture_01_home_v6.png", "/", { w: 1440, h: 900 }],
  ["10_capture_02_search_v6.png", "/?view=search&q=%EB%B2%A4%EC%A0%A0", { w: 1440, h: 900 }],
  ["10_capture_03_msds_v6.png", SUB + "&tab=msds", { w: 1440, h: 900 }, "text=MSDS 16개 항목", "top"],
  ["10_capture_04_kr_regulation_v6.png", SUB + "&tab=trade", { w: 1440, h: 900 }, "#reg, [id*=law], .tc-section"],
  ["10_capture_05_trade_v6.png", SUB + "&tab=trade", { w: 1440, h: 900 }, "[id*=trade], [id*=hs]"],
  ["10_capture_06_ghs_label_v6.png", "/?view=ghslabel&chem=001008", { w: 1440, h: 900 }],
  ["10_capture_07_substance_page_v6.png", "/cas/71-43-2", { w: 1440, h: 900 }],
  ["10_capture_08_sources_v6.png", "/?view=sources", { w: 1440, h: 900 }],
  ["10_capture_09_mobile_v6.png", "/", { w: 390, h: 844, mobile: true }],
  ["10_capture_10_mobile_substance_v6.png", SUB + "&tab=msds", { w: 390, h: 844, mobile: true }],
  ["10_capture_11_mobile_page_v6.png", "/cas/71-43-2", { w: 390, h: 844, mobile: true }],
];
const RAW = path.join(OUT, "원본캡처");
// 신청서에 올릴 5장: [파일, 제목, [[원본, 설명], …]]
const COMPOSITES = [
  ["11_upload_1_home_search_v6.png", "① 처음 화면 · 통합 검색", [["10_capture_01_home_v6.png", "처음 화면 — 물질 이름·CAS 번호 하나로 검색"], ["10_capture_02_search_v6.png", "통합 검색 결과 — 벤젠"]]],
  ["11_upload_2_msds_label_v6.png", "② MSDS 16개 항목 · GHS 경고표지 (한국산업안전보건공단 물질안전보건자료 조회 서비스)", [["10_capture_03_msds_v6.png", "MSDS 16개 항목과 유해·위험성"], ["10_capture_06_ghs_label_v6.png", "MSDS 2항으로 만드는 GHS 경고표지"]]],
  ["11_upload_3_regulation_trade_v6.png", "③ 국내 규제·인허가 · 수입·수출 의무", [["10_capture_04_kr_regulation_v6.png", "국내 법령별 지정 목록과 인허가·신고"], ["10_capture_05_trade_v6.png", "수입·수출 의무, HS 품목번호, 상대국 목록"]]],
  ["11_upload_4_page_sources_v6.png", "④ 물질별 요약 페이지 · 자료 출처", [["10_capture_07_substance_page_v6.png", "검색엔진에서 바로 들어오는 물질 요약 페이지 (chemip.org/cas/71-43-2)"], ["10_capture_08_sources_v6.png", "공공데이터 제공기관·이용허락범위를 밝힌 자료 출처 화면"]]],
  ["11_upload_5_mobile_v6.png", "⑤ 모바일 화면", [["10_capture_09_mobile_v6.png", "처음 화면"], ["10_capture_10_mobile_substance_v6.png", "물질 화면 · MSDS"], ["10_capture_11_mobile_page_v6.png", "물질 요약 페이지"]]],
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
  for (const [name, dpr] of [["20_thumbnail_248x93_v6.png", 1], ["20_thumbnail_496x186_v6.png", 2]]) {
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
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, isMobile: !!vp.mobile, deviceScaleFactor: 2, locale: "ko-KR" });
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
    await p.screenshot({ path: path.join(RAW, name) });
    console.log("saved", name, "errors", errs.length);
    await ctx.close();
  }
}

function composeHtml(title, panels) {
  const fig = panels.map(([f, cap], i) => {
    const buf = fs.readFileSync(path.join(RAW, f));
    const natural = buf.readUInt32BE(16); // PNG IHDR 너비
    const css = natural >= 2000 ? natural / 2 : natural; // PC 원본(2배 해상도)은 절반 폭으로 놓고 2배로 찍어 선명하게
    return `<figure><figcaption><b>${i + 1}</b>${cap}</figcaption><img style="width:${css}px" src="data:image/png;base64,${buf.toString("base64")}"></figure>`;
  }).join("");
  return `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#eef1f5;font-family:"Malgun Gothic",sans-serif;color:#111827}
.w{display:inline-block;padding:36px 40px 44px}
h1{margin:0 0 24px;font-size:34px;letter-spacing:-.02em;display:flex;align-items:center;gap:14px}
h1 .m{width:44px;height:44px;border-radius:10px;background:#111827;color:#fff;display:grid;place-items:center;font:700 18px/1 Consolas,monospace}
h1 small{font-size:20px;color:#6b7280;font-weight:500;margin-left:8px}
.g{display:flex;gap:32px;align-items:flex-start}
figure{margin:0;background:#fff;border:1px solid #d5dbe3;border-radius:14px;overflow:hidden}
figcaption{font-size:24px;font-weight:600;padding:16px 22px;border-bottom:1px solid #e5e9ef;display:flex;gap:12px;align-items:center}
figcaption b{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#1d4ed8;color:#fff;font-size:18px}
img{display:block}
</style><div class="w"><h1><span class="m">Ch</span>ChemIP <small>chemip.org · ${title}</small></h1><div class="g">${fig}</div></div>`;
}

async function compose(browser) {
  for (const [name, title, panels] of COMPOSITES) {
    const p = await browser.newPage({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 2 });
    await p.setContent(composeHtml(title, panels));
    await p.locator(".w").screenshot({ path: path.join(OUT, name) });
    console.log("saved", name, fs.statSync(path.join(OUT, name)).size, "bytes");
    await p.close();
  }
}

(async () => {
  const which = process.argv[2] || "all";
  const browser = await chromium.launch({ args: ["--host-resolver-rules=MAP chemip.org 104.21.92.50"] });
  if (which === "all" || which === "thumb") await thumb(browser);
  if (which === "all" || which === "shots") await shots(browser);
  if (which === "all" || which === "compose") await compose(browser);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
