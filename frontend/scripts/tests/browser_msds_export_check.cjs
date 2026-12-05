// Playwright: MSDS 내려받기(PDF·Word, 항목 선택)·"KOSHA 원문 보기" 단추 — 집 PC 가 꺼진 모양(정적 자료만, /api 503)으로 확인한다.
//   - MSDS 탭 머리 "내려받기" → 선택 창(묶음 단추·1~16항·문서 언어·형식), ko·en × 1440·390, 가로 넘침 없음
//   - Word: 요약 묶음 + 화면과 다른 문서 언어 → .docx 내려받기, ZIP 안 document.xml·그림문자 PNG(캔버스 변환)
//   - PDF: 인쇄 흉내 → body.me-printing, media print 에서 앱 화면 숨김·문서만, PDF 쪽 = A4(595×842pt)
//
//   set NODE_PATH=G:\MSDS\frontend\node_modules
//   node frontend/scripts/tests/browser_msds_export_check.cjs [--out E:/dev-cache/chemip-msds-export-check] [--skip-build] [--pc]
// 결과(캡처·받은 파일)는 --out 아래(E:). 운영 dist 를 건드리지 않는다(빌드는 --out/build).
"use strict";

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { spawnSync } = require("child_process");
const { chromium } = require("playwright");
const { startOffServer } = require("./verify_portal_server.cjs");
const { loadDeployRules, areaDir } = require("./verify_portal_deploy.cjs");
const spec = require("./verify_portal_spec.cjs");

function arg(name, dflt) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : dflt;
}
const OUT = path.resolve(arg("--out", "E:/dev-cache/chemip-msds-export-check"));
const SKIP_BUILD = process.argv.includes("--skip-build");
const USE_PC = process.argv.includes("--pc");
const REPO = path.join(__dirname, "..", "..", "..");
const CHEM = arg("--chem", "71-43-2");

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}

// browser_ghs_label_check.cjs 와 같은 시험용 사이트(두 번째 사본 — 세 번째가 생기면 공용 모듈로 뽑는다)
function buildScratch() {
  const buildDir = path.join(OUT, "build");
  if (SKIP_BUILD && fs.existsSync(path.join(buildDir, "app.js"))) return buildDir;
  fs.rmSync(buildDir, { recursive: true, force: true });
  const r = spawnSync(process.execPath, [path.join(REPO, "frontend", "scripts", "build_chemip.cjs"), "--out", buildDir], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`scratch build failed: ${r.stderr || r.stdout}`);
  return buildDir;
}

async function startSite() {
  if (USE_PC) return { base: "http://127.0.0.1:7000/chemip", close: async () => {} };
  const rules = await loadDeployRules();
  const buildDir = buildScratch();
  const pageHtml = rules.injectStatic(fs.readFileSync(path.join(buildDir, "index.html"), "utf8"));
  const areaRoots = {};
  for (const a of new Set([...[...rules.workerAreas].map(x => x.split("/")[0]), ...Object.keys(spec.STATIC_AREAS)])) {
    const def = spec.STATIC_AREAS[a] || { dir: a };
    areaRoots[def.patent ? rules.patentArea : def.dir] = areaDir(def, rules.staticOut);
  }
  const off = await startOffServer({
    pageHtml, bundleFile: path.join(buildDir, "app.js"), copies: rules.copies, areaRoots,
    functionRoutes: rules.functionRoutes, workerAreas: rules.workerAreas, patentArea: rules.patentArea,
    dataPrefix: rules.dataPrefix, appPath: rules.appPath,
  });
  return { base: `${off.origin}${rules.appPath}`, close: () => off.close() };
}

function pdfPageSize(buf) {
  const m = buf.toString("latin1").match(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/);
  return m ? [Number(m[3]) - Number(m[1]), Number(m[4]) - Number(m[2])] : null;
}

// STORE ZIP 의 파일 이름 → 내용(압축 안 한 것만; 이 기능이 만든 파일 검사용)
function readStoreZip(buf) {
  const files = {};
  let at = 0;
  while (buf.readUInt32LE(at) === 0x04034b50) {
    const method = buf.readUInt16LE(at + 8);
    const size = buf.readUInt32LE(at + 18);
    const nlen = buf.readUInt16LE(at + 26);
    const xlen = buf.readUInt16LE(at + 28);
    const name = buf.slice(at + 30, at + 30 + nlen).toString("utf8");
    const start = at + 30 + nlen + xlen;
    const data = buf.slice(start, start + size);
    files[name] = method === 8 ? zlib.inflateRawSync(data) : data;
    at = start + size;
  }
  return files;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const site = await startSite();
  const browser = await chromium.launch();
  try {
    console.log(`site: ${site.base}${USE_PC ? " (PC)" : " (PC-off scratch build, /api → 503)"}`);
    for (const lang of ["ko", "en"]) {
      for (const width of [1440, 390]) {
        const tag = `${lang} ${width}`;
        const context = await browser.newContext({ viewport: { width, height: 900 }, locale: lang === "ko" ? "ko-KR" : "en-US", acceptDownloads: true });
        await context.addInitScript(() => { window.__printCalls = 0; window.print = () => { window.__printCalls += 1; }; });
        const errors = [];
        const page = await context.newPage();
        page.on("pageerror", e => errors.push(String(e.message || e)));
        page.on("response", r => { if (r.status() >= 400 && !/\/api\//.test(r.url())) errors.push(`${r.status()} ${new URL(r.url()).pathname}`); });
        await page.goto(`${site.base}?view=product&pv=chemical&chem=${CHEM}&lang=${lang}`, { waitUntil: "networkidle" });
        await page.waitForSelector(".msds-grid", { timeout: 20000 });
        await page.waitForFunction(() => document.querySelector(".me-wrap button") && !document.querySelector(".me-wrap button").disabled, null, { timeout: 20000 });

        // 0) "KOSHA 원문 보기": 새 탭 POST 양식(chem_id 6자리 + viewType), 화면 안
        const ko = await page.evaluate(() => {
          const f = document.querySelector("form.pd-kosha");
          if (!f) return null;
          const b = f.querySelector("button").getBoundingClientRect();
          const v = {};
          f.querySelectorAll("input[type=hidden]").forEach(i => { v[i.name] = i.value; });
          return { action: f.action, method: f.method, target: f.target, v, inView: b.left >= 0 && b.right <= window.innerWidth + 1 };
        });
        check(`[${tag}] KOSHA 원문 보기 단추`, ko && /msds\.kosha\.or\.kr\/MSDSInfo\/kcic\/msdsdetail\.do$/.test(ko.action) && ko.method === "post"
          && ko.target === "_blank" && /^\d{6}$/.test(ko.v.chem_id || "") && ko.v.viewType === "msds" && ko.inView, JSON.stringify(ko));

        // 1) 선택 창
        await page.click(".me-wrap > button");
        await page.waitForSelector(".me-panel", { timeout: 5000 });
        const ui = await page.evaluate(() => {
          const p = document.querySelector(".me-panel").getBoundingClientRect();
          return {
            boxes: document.querySelectorAll(".me-secs input[type=checkbox]").length,
            checked: document.querySelectorAll(".me-secs input:checked").length,
            presets: document.querySelectorAll(".me-presets button").length,
            inView: p.left >= 0 && p.right <= window.innerWidth + 1,
            overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        });
        check(`[${tag}] 선택 창: 16항 체크(기본 전체)·묶음 4개·화면 안`, ui.boxes === 16 && ui.checked === 16 && ui.presets === 4 && ui.inView && ui.overflowX <= 0, JSON.stringify(ui));
        await page.screenshot({ path: path.join(OUT, `panel_${lang}_${width}.png`) });

        // 2) Word: 요약 묶음 + 화면과 다른 문서 언어
        const docLang = lang === "ko" ? "en" : "ko";
        await page.click(".me-presets button:nth-child(2)");
        const nSummary = await page.$$eval(".me-secs input:checked", els => els.length);
        check(`[${tag}] 요약 묶음 = 5개 항목`, nSummary === 5, String(nSummary));
        await page.check(`input[name=me-lang][value=${docLang}]`);
        await page.check("input[name=me-format][value=docx]");
        const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 20000 }), page.click(".me-actions .btn.primary")]);
        const file = path.join(OUT, `${lang}_${width}_${dl.suggestedFilename()}`);
        await dl.saveAs(file);
        const zip = readStoreZip(fs.readFileSync(file));
        const docXml = (zip["word/document.xml"] || Buffer.alloc(0)).toString("utf8");
        const text = docXml.replace(/<[^>]+>/g, " ");
        const media = Object.keys(zip).filter(n => n.startsWith("word/media/"));
        const pngOk = media.every(n => zip[n].slice(0, 4).toString("hex") === "89504e47" && zip[n].length > 500);
        const heads = (docXml.match(/w:val="Heading1"/g) || []).length;
        const langOk = docLang === "en" ? /Hazard identification/.test(text) && !/유해성/.test(text) : /유해성/.test(text);
        check(`[${tag}] Word(${docLang}): ${dl.suggestedFilename()} — 5개 항목·그림문자 PNG ${media.length}개·문서 언어`,
          /\.docx$/.test(dl.suggestedFilename()) && heads === 5 && media.length >= 1 && pngOk && langOk, `headings ${heads}, media ${media.join(",")}`);

        // 3) PDF: 인쇄 흉내
        await page.click(".me-presets button:nth-child(1)");
        await page.check(`input[name=me-lang][value=${lang}]`);
        await page.check("input[name=me-format][value=pdf]");
        await page.click(".me-actions .btn.primary");
        await page.waitForFunction(() => document.body.classList.contains("me-printing") && window.__printCalls > 0, null, { timeout: 15000 });
        await page.emulateMedia({ media: "print" });
        const pr = await page.evaluate(() => ({
          appHidden: getComputedStyle(document.getElementById("app-root")).display === "none",
          sheet: !!document.querySelector(".me-print-root .me-sheet") && getComputedStyle(document.querySelector(".me-print-root")).display !== "none",
          secs: document.querySelectorAll(".me-print-root .me-sec").length,
          picts: [...document.querySelectorAll(".me-print-root .ghs-pict")].filter(i => i.complete && i.naturalWidth > 0).length,
          title: document.title,
        }));
        check(`[${tag}] PDF: 인쇄 중 앱 숨김·문서 16항·그림문자·파일 이름`, pr.appHidden && pr.sheet && pr.secs === 16 && pr.picts >= 1 && /^MSDS_/.test(pr.title), JSON.stringify(pr));
        if (width === 1440) {
          const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
          fs.writeFileSync(path.join(OUT, `msds_${lang}.pdf`), pdf);
          const sz = pdfPageSize(pdf);
          check(`[${tag}] PDF 쪽 = A4 세로`, sz && Math.abs(sz[0] - 595.3) < 2 && Math.abs(sz[1] - 841.9) < 2, sz ? sz.map(n => n.toFixed(1)).join("×") : "none");
        }
        await page.screenshot({ path: path.join(OUT, `print_${lang}_${width}.png`), fullPage: false });
        await page.emulateMedia({ media: "screen" });
        await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
        const restored = await page.evaluate(() => !document.body.classList.contains("me-printing") && !/^MSDS_/.test(document.title));
        check(`[${tag}] 인쇄 뒤 화면·제목 되돌림`, restored);
        check(`[${tag}] 오류 없음`, errors.length === 0, errors.slice(0, 5).join(" | "));
        await context.close();
      }
    }
  } finally {
    await browser.close();
    await site.close();
  }
  const fail = results.filter(x => !x).length;
  console.log(`\n${results.length - fail}/${results.length} passed · output ${OUT}`);
  process.exit(fail ? 1 : 0);
}

main().catch(e => { console.error(e); process.exit(1); });
