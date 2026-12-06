// Production host only: the public host (chemip.org; before 2026-11-29 chemip.yule.pics) may be served from a far
// Cloudflare location (LAX for Korean users on the yule.pics zone), while *.pages.dev is served from Seoul (ICN). So the
// HTML document stays on the request host, and this
// rewriter points everything the page loads afterwards at the Pages origin (SITE_ORIGIN):
//   - relative <script src> / <link rel=stylesheet|preload href> → absolute SITE_ORIGIN URL, crossorigin="anonymous"
//     (vendor scripts carry SRI integrity, which needs CORS; Pages _headers send Access-Control-Allow-Origin);
//   - window.CHEMIP_STATIC base/searchBase ("/data") and window.CHEMIP_API_BASE → SITE_ORIGIN + path,
//     injected before the first external script (CHEMIP_STATIC is set inline right after <base>);
//   - window.CHEMIP_ASSET_ORIGIN = SITE_ORIGIN, which the app's chemipImage() (static_config.jsx) puts in front of the
//     <img> URLs it renders (GHS pictograms, FAQ screenshots), and <img src="/chemip/…"> in served HTML (static pages'
//     GHS pictograms) → SITE_ORIGIN. 2026-12-06: every request through this Worker counts toward the daily Workers
//     limit; Pages static files do not. Structure drawings (/struct/…) stay on the request host for image search.
// Off unless SITE_ASSETS_DIRECT=true. Anchors, canonical links and the favicon (rel=icon) are left on the request
// host: search engines read the favicon URL, and the pages.dev host is noindex.
import { boolSetting } from "../config.js";

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|data:)/i;
const REWRITE_RELS = ["stylesheet", "preload", "modulepreload"];
const IMAGE_PREFIX = "/chemip/"; // app asset folder (GHS pictograms etc.) — same files on the Pages origin

export function assetsDirect(env) {
  return boolSetting(env, "SITE_ASSETS_DIRECT");
}

function isHtml(res) {
  return /^text\/html/i.test(res.headers.get("content-type") || "");
}

function overrideScript(origin) {
  const o = JSON.stringify(origin);
  return `<script>(function(o){var s=window.CHEMIP_STATIC;if(s){["base","searchBase"].forEach(function(k){if(typeof s[k]==="string"&&s[k].charAt(0)==="/")s[k]=o+s[k];});}window.CHEMIP_API_BASE=o+"/api";window.CHEMIP_ASSET_ORIGIN=o;})(${o});</script>`;
}

export function rewriteForAssets(res, origin, pageUrl) {
  if (!isHtml(res) || res.status !== 200) return res;
  const state = { base: new URL(pageUrl.pathname, origin), injected: false };
  const absolutize = (value) => new URL(value, state.base).href;
  const fix = (el, attr) => {
    const v = el.getAttribute(attr);
    if (!v || ABSOLUTE.test(v)) return;
    el.setAttribute(attr, absolutize(v));
    el.setAttribute("crossorigin", "anonymous");
  };
  return new HTMLRewriter()
    .on("base[href]", { element(el) { state.base = new URL(el.getAttribute("href"), new URL(pageUrl.pathname, origin)); } })
    .on("script[src]", {
      element(el) {
        if (!state.injected) { el.before(overrideScript(origin), { html: true }); state.injected = true; }
        fix(el, "src");
      },
    })
    .on("img[src]", {
      element(el) {
        const v = el.getAttribute("src") || "";
        if (v.startsWith(IMAGE_PREFIX)) el.setAttribute("src", origin + v);
      },
    })
    .on("link[href]", {
      element(el) {
        const rel = (el.getAttribute("rel") || "").toLowerCase().split(/\s+/);
        if (rel.some((r) => REWRITE_RELS.includes(r))) fix(el, "href");
      },
    })
    .transform(res);
}
