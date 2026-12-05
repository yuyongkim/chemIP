// 사이트 메뉴 데이터(nav_data.jsx)·순수 함수(nav_core.jsx) 시험 — 디자인 표준 4.8 메뉴 4묶음, 2026-12-06.
// 1) 모양: 4묶음, 항목 키 한 번씩(한 항목은 한 묶음에만), 이름 ko/en, view 또는 static 하나 이상, "관련"은 다른 묶음 항목
// 2) 갈 곳: view 는 app.jsx APP_SCREENS 에 등록된 화면, static 은 한/영 두 경로(영어는 /en/ 아래)
// 3) 빠짐 없음: 예전 메뉴(_legacy_menu_v1/app_menu_data.jsx 의 APP_MENU·APP_UTIL_MENU)에서 갈 수 있던 화면과
//    nav: true 화면이 모두 새 메뉴(묶음 항목·바닥글 보조 줄·로고)에서 닿는다
// 4) 순수 함수: 주소(navAppHref), 앱 안 전환(navInApp), 눌린 묶음(navActiveGroup)
// 5) 바닥글 "자료 출처" 열: NAV_DATA.sources 모양(k 한 번씩, 이름 ko/en, https 주소, 주소 = sources_data.jsx 같은 id 의 url),
//    앱 바닥글(site_footer.jsx → navFooterSources)과 정적 바닥글(scripts/seo_pages/layout_footer.py 가 그린 HTML)이 한/영 모두 같은 목록
// 정적 화면 쪽 같은 데이터 읽기·주소는 scripts/seo_pages/nav_data.py(자체 점검 check())가 본다.
//
//   node frontend/scripts/tests/test_nav.cjs
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const CHEMIP = path.join(__dirname, "..", "..", "public", "chemip");
const BABEL_OPTIONS = { presets: ["react", "env"], plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"], targets: { browsers: undefined }, compact: false, comments: false };
const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));

function load(files, lang = "ko") {
  const sandbox = { console, URLSearchParams, URL, location: { search: `?lang=${lang}`, href: `http://t/?lang=${lang}` } };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of files) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return sandbox;
}

// app.jsx 의 APP_SCREENS 줄({ k: "...", nav?, parent? })만 읽는다 — 파일 전체는 React 를 그리므로 실행하지 않는다
function appScreens() {
  const text = fs.readFileSync(path.join(CHEMIP, "app.jsx"), "utf8");
  const block = text.split("const APP_SCREENS", 2)[1].split("];", 1)[0];
  return block.split("\n").map(line => {
    const k = (line.match(/\{\s*k:\s*"([a-z0-9_]+)"/) || [])[1];
    if (!k) return null;
    return { k, nav: /nav:\s*true/.test(line), parent: (line.match(/parent:\s*"([a-z0-9_]+)"/) || [])[1] };
  }).filter(Boolean);
}

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}

// 정적 바닥글을 실제로 그려 "자료 출처" 열의 [이름, 주소] 를 꺼낸다(scripts/seo_pages/layout_footer.py footer(lang))
function staticFooterSources() {
  const seo = path.join(__dirname, "..", "..", "..", "scripts", "seo_pages");
  const code = [
    "import sys, json, re, html", `sys.path.insert(0, ${JSON.stringify(seo)})`, "import labels, layout_footer",
    "out = {}",
    "for lang, L in (('ko', labels.KO), ('en', labels.EN)):",
    "    ft = layout_footer.footer(lang)",
    "    head = '<p class=\"site-ft-h\">' + html.escape(L['foot_sources']) + '</p>'",
    "    col = ft.split(head, 1)[1].split('</ul>', 1)[0]",
    "    out[lang] = [[html.unescape(t), html.unescape(h)] for h, t in re.findall(r'<a href=\"([^\"]*)\"[^>]*>([^<]*)</a>', col)]",
    "print(json.dumps(out, ensure_ascii=False))",
  ].join("\n");
  return JSON.parse(execFileSync("python", ["-I", "-B", "-X", "utf8", "-c", code], { cwd: seo }).toString("utf8"));
}

function main() {
  const W = load(["lang.jsx", "nav_data.jsx", "nav_core.jsx"]);
  const WE = load(["lang.jsx", "nav_data.jsx", "nav_core.jsx"], "en");
  const D = W.NAV_DATA;
  const screens = appScreens();
  const screenKeys = new Set(screens.map(s => s.k));
  const items = W.navAllItems(D);

  // 1) 모양
  check("4 groups", D.groups.length === 4, D.groups.map(g => g.k).join(","));
  const keys = [...items.map(i => i.k), ...D.utility.map(u => u.k)];
  const dup = keys.filter((k, i) => keys.indexOf(k) !== i);
  check("every item key once (one group per item)", !dup.length, dup.join(","));
  const viewsSeen = items.filter(i => i.view).map(i => i.view);
  const dupView = viewsSeen.filter((v, i) => viewsSeen.indexOf(v) !== i);
  check("every app screen in one group only", !dupView.length, dupView.join(","));
  const noLabel = [...D.groups, ...items, ...D.utility].filter(x => !(x.label && x.label.ko && x.label.en)).map(x => x.k);
  check("labels ko/en", !noLabel.length, noLabel.join(","));
  const noDesc = items.filter(i => !(i.desc && i.desc.ko && i.desc.en)).map(i => i.k);
  check("menu items have desc ko/en", !noDesc.length, noDesc.join(","));
  const noDest = [...items, ...D.utility].filter(i => !i.view && !i.static).map(i => i.k);
  check("every item has a destination", !noDest.length, noDest.join(","));
  const badRel = D.groups.flatMap(g => (g.related || []).filter(k => {
    const it = items.find(i => i.k === k);
    return !it || it.group === g.k;
  }).map(k => `${g.k}:${k}`));
  check("related links point to items of other groups", !badRel.length, badRel.join(","));
  const json = fs.readFileSync(path.join(CHEMIP, "nav_data.jsx"), "utf8").split("/*NAV-JSON-BEGIN*/")[1].split("/*NAV-JSON-END*/")[0];
  let strict = true;
  try { JSON.parse(json); } catch (e) { strict = false; }
  check("NAV-JSON block is strict JSON (read by scripts/seo_pages/nav_data.py)", strict);

  // 2) 갈 곳
  const unknown = [...items, ...D.utility, D.home].filter(i => i.view && !screenKeys.has(i.view)).map(i => i.view);
  check("every view is an APP_SCREENS key", !unknown.length, unknown.join(","));
  const badStatic = items.filter(i => i.static && !(
    /^\/[a-z0-9/_-]*\/$/.test(i.static.ko || "") && /^\/en\/[a-z0-9/_-]*\/$/.test(i.static.en || ""))).map(i => i.k);
  check("static paths: ko + /en/ pair, directory form", !badStatic.length, badStatic.join(","));

  // 3) 빠짐 없음
  const reach = new Set([D.home.view, ...items.map(i => i.view), ...D.utility.map(u => u.view)].filter(Boolean));
  const legacy = load(["_legacy_menu_v1/app_menu_data.jsx"]);
  const before = [...legacy.APP_MENU.flatMap(m => (m.items ? m.items : [m.k])), ...legacy.APP_UTIL_MENU.map(m => m.k)];
  const lost = before.filter(k => !reach.has(k));
  check(`every screen of the old menu still reachable (${before.length})`, !lost.length, lost.join(","));
  const navLost = screens.filter(s => s.nav && !reach.has(s.k)).map(s => s.k);
  check("every nav:true screen reachable", !navLost.length, navLost.join(","));
  const orphan = screens.filter(s => !reach.has(s.k) && !(s.parent && reach.has(s.parent)) && s.k !== "search").map(s => s.k);
  check("every screen reachable directly or through its parent (search = header box)", !orphan.length, orphan.join(","));

  // 4) 순수 함수
  const byK = (k) => items.find(i => i.k === k);
  check("navAppHref view item", W.navAppHref(byK("calc")) === "?view=calc");
  check("navAppHref static-only item, ko", W.navAppHref(byK("summaries")) === "/cas/");
  check("navAppHref static-only item, en", WE.navAppHref(byK("summaries")) === "/en/cas/");
  check("navAppHref prefers view in the app", W.navAppHref(byK("glossary")) === "?view=glossary");
  check("navInApp nav screen", W.navInApp(byK("calc"), screens) === true);
  check("navInApp non-nav screen opens by address", W.navInApp(byK("struct"), screens) === false);
  check("navInApp static item", W.navInApp(byK("summaries"), screens) === false);
  const act = (v) => W.navActiveGroup(v, screens, D);
  check("active group product -> substance", act("product") === "substance");
  check("active group law -> regulation", act("law") === "regulation");
  check("active group ghslabel -> tools", act("ghslabel") === "tools");
  check("active group assistant -> tools", act("assistant") === "tools");
  check("active group landing / research -> none", act("landing") === "" && act("research") === "");
  check("navText falls back to ko", W.navText({ ko: "가" }, "en") === "가" && WE.navText(byK("calc").label) === "Engineering calculators");
  const rel = W.navRelatedItems(D.groups.find(g => g.k === "regulation"), D).map(i => i.k);
  check("related of regulation = applicability", rel.join(",") === "applicability");

  // 5) 바닥글 자료 출처 — 한 목록, 두 바닥글
  const src = D.sources || [];
  check("footer sources present", src.length >= 4, String(src.length));
  const srcKeys = src.map(s => s.k);
  check("footer source keys once", new Set(srcKeys).size === srcKeys.length, srcKeys.join(","));
  const badSrc = src.filter(s => !(s.label && s.label.ko && s.label.en && /^https:\/\//.test(s.url || ""))).map(s => s.k);
  check("footer sources: ko/en name + https url", !badSrc.length, badSrc.join(","));
  const DS = load(["lang.jsx", "sources_data.jsx", "sources_data_en.jsx"]).DATA_SOURCES;
  const drift = src.filter(s => { const d = DS.find(x => x.id === s.k); return !d || d.url !== s.url; }).map(s => s.k);
  check("footer source = sources_data.jsx entry with the same url", !drift.length, drift.join(","));
  const footerText = fs.readFileSync(path.join(CHEMIP, "site_footer.jsx"), "utf8");
  check("app footer reads navFooterSources(NAV_DATA)", footerText.includes("navFooterSources(NAV_DATA)") && !footerText.includes("DATA_SOURCES)"));
  const stat = staticFooterSources();
  for (const [lang, Wl] of [["ko", W], ["en", WE]]) {
    const app = Wl.navFooterSources(Wl.NAV_DATA).map(s => [`${s.label} ↗`, s.href]);
    const same = JSON.stringify(app) === JSON.stringify(stat[lang]);
    check(`app footer sources = static footer sources (${lang}, ${app.length})`, same,
      same ? "" : `app ${JSON.stringify(app)} / static ${JSON.stringify(stat[lang])}`);
  }
  check("EN footer source names have no Hangul", !/[가-힣]/.test(stat.en.map(x => x[0]).join(" ")));

  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
}

main();
