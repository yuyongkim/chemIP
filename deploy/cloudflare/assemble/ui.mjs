// UI step: run build_chemip.cjs --out <stage/build/dist> (the live public/chemip/dist is never touched), then place
// the page at out/index.html (served at /, SITE.appPath) and app.js under out/chemip/dist/.
// The built page is written for /chemip/ (<base href="/chemip/">, relative asset URLs). pageHtml() turns it into the
// root page: window.CHEMIP_STATIC inlined right after <base>, <base href="/">, and every relative <script src> /
// <link href> prefixed with UI.assetDir + "/". In-app links ("?view=…") then resolve to "/?view=…".
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { PATHS, SITE, UI } from "../config.mjs";
import { writeText } from "../lib/fsx.mjs";

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/|#|data:)/i;
const ASSET_TAG = /<(script|link)\b[^>]*>/gi;
const ASSET_ATTR = /\s(src|href)="([^"]*)"/i;

function build() {
  const r = spawnSync(process.execPath, [PATHS.uiBuildScript, "--out", PATHS.uiBuild], { encoding: "utf8", stdio: "inherit" });
  if (r.status !== 0) throw new Error("build_chemip.cjs --out failed");
}

export function staticConfigScript(cfg = SITE.static) {
  return `<script>window.CHEMIP_STATIC = ${JSON.stringify(cfg)};</script>`;
}

// Inline CHEMIP_STATIC after <base>. Kept separate (frontend/scripts/tests/verify_portal_*.cjs use it on the /chemip/ page).
export function injectStatic(html) {
  if (!html.includes(UI.baseTag)) throw new Error(`built index.html has no ${UI.baseTag}`);
  if (html.includes("window.CHEMIP_STATIC")) throw new Error("built index.html already sets CHEMIP_STATIC");
  return html.replace(UI.baseTag, `${UI.baseTag}\n${staticConfigScript()}`);
}

// /chemip/ page → root page: <base href="/">, relative script/link URLs → assetDir/<url>. Absolute URLs are kept.
export function rootPage(html) {
  if (!html.includes(UI.baseTag)) throw new Error(`built index.html has no ${UI.baseTag}`);
  return html.replace(UI.baseTag, UI.rootBaseTag).replace(ASSET_TAG, (tag) => tag.replace(ASSET_ATTR, (m, attr, url) =>
    (!url || ABSOLUTE.test(url) ? m : ` ${attr}="${UI.assetDir}/${url.replace(/^\.\//, "")}"`)));
}

export function pageHtml(html) {
  return rootPage(injectStatic(html));
}

export function assembleUi() {
  build();
  const html = fs.readFileSync(path.join(PATHS.uiBuild, "index.html"), "utf8");
  const page = pageHtml(html);
  writeText(path.join(PATHS.out, UI.pageFile), page);
  fs.mkdirSync(path.join(PATHS.out, UI.bundleDir), { recursive: true });
  fs.copyFileSync(path.join(PATHS.uiBuild, "app.js"), path.join(PATHS.out, UI.bundleDir, "app.js"));
  const assets = [...page.matchAll(ASSET_TAG)].map((m) => (m[0].match(ASSET_ATTR) || [])[2]).filter((u) => u && !/^[a-z]+:/i.test(u));
  return { page: UI.pageFile, at: SITE.appPath, bundle: `${UI.bundleDir}/app.js`, static: SITE.static, assetUrls: assets.length };
}
