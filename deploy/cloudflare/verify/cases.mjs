// Verification data: HTTP expectations, browser flows' inputs and UI selectors. Checks read these; add cases here.
import { SITE, UI } from "../config.mjs";
export const OFFLINE_TEXT = "지금 연결할 수 없습니다";
export const SEARCH_QUERIES = ["벤젠", "toluene", "67-64-1"];
// Substances to open, in order of preference; only those whose p/ object is in R2 are used (r2_p_keys.json).
export const PREFERRED_CHEMS = ["001008", "71-43-2", "108-88-3", "67-64-1", "7664-93-9", "7647-01-0"];
export const MAX_CHEMS = 3;

export const SELECTORS = {
  appReady: ".shell",
  searchRow: "tr[tabindex='0']",
  tabs: ".tabs button",
  tradeBody: ".tc-body",
  countrySelect: "select.tc-select",
  boardWrite: "글쓰기",
};

export const TEST_POST = {
  category: "기타",
  title: "[TEST] Cloudflare Pages 배포 점검 — 삭제 예정",
  body: "TEST: chemip-test.pages.dev 배포 점검용 자동 글입니다. 관리자께서 삭제해 주십시오.",
};

// HTTP expectations. status: exact; location: substring of Location; locationIs: whole Location; to / toPath: Location resolved against the request
// URL, path + query / path only, exact; type: substring of Content-Type;
// body: substring; headers: {name: RegExp}. "{chem}" is replaced by an R2-backed chem_id (skipped if none).
// SITE.appPath is the app page ("/" since 2026-11-29); APP_Q = the same page with a query.
const APP = SITE.appPath;
const APP_Q = (q) => `${APP}?${q}`;
const CAS = "71-43-2";
export const HTTP_CASES = [
  { name: "app page at the root", path: APP, status: 200, type: "text/html", body: "window.CHEMIP_STATIC",
    headers: { "cache-control": /must-revalidate/ } },
  { name: "app page is the root page (base / and assets under /chemip/)", path: APP, status: 200, body: `${UI.rootBaseTag}\n<script>window.CHEMIP_STATIC` },
  { name: "app page with a view query", path: APP_Q("view=board"), status: 200, type: "text/html", body: "dist/app.js" },
  { name: "old app URL /chemip → /", path: "/chemip", status: 301, to: APP },
  { name: "old app URL /chemip/ → /", path: "/chemip/", status: 301, to: APP },
  { name: "old app URL /chemip/index.html → /", path: "/chemip/index.html", status: 301, to: APP },
  // Pages may drop the query on a _redirects hop; the Worker (production) keeps it (PROD_PATH_CASES, host_redirect_check).
  { name: "old deep link /chemip?view=… → /…", path: "/chemip?view=board", status: 301, toPath: APP },
  { name: "/index.html → / (pretty URLs)", path: "/index.html", status: 308, to: APP },
  { name: "robots.txt at root", path: "/robots.txt", status: 200, type: "text/plain", body: "Sitemap:" },
  // 2026-11-22: sitemap.xml is a sitemap index of /sitemaps/<group>.xml (scripts/seo_pages/sitemap.py)
  { name: "sitemap.xml at root (index)", path: "/sitemap.xml", status: 200, type: "xml", body: "<sitemapindex" },
  { name: "sitemap group file", path: "/sitemaps/cas-ko.xml", status: 200, type: "xml", body: "<urlset" },
  { name: "Search Console file at root (200, no redirect)", path: "/google5299d3d91ba2dbe2.html", status: 200, type: "text/html",
    body: "google-site-verification: google5299d3d91ba2dbe2.html" },
  { name: "missing page → real 404", path: "/no-such-page", status: 404, type: "text/html" },
  { name: "missing search file → 404 (no SPA fallback)", path: "/data/v1/search/no-such.json", status: 404 },
  { name: "search manifest (Pages)", path: "/data/v1/search/manifest.json", status: 200, type: "application/json",
    headers: { "cache-control": /max-age=604800/ } },
  { name: "missing substance file → 404 JSON (Worker/R2)", path: "/data/v1/p/__no_such_chem__.json", status: 404, type: "application/json" },
  { name: "shared file from R2 (gzip, ETag)", path: "/data/v1/g/trade_catalog.json", status: 200, type: "application/json",
    headers: { "content-encoding": /gzip/, etag: /./, "cache-control": /max-age=604800/ } },
  { name: "substance file from R2 (gzip)", path: "/data/v1/p/{chem}.json", status: 200, type: "application/json",
    headers: { "content-encoding": /gzip/, etag: /./ } },
  { name: "patent mapping index from R2 (plain JSON)", path: `/data/v1/pat/${CAS}/index.json`, status: 200, type: "application/json",
    body: "\"by_jurisdiction\"", headers: { etag: /./, "cache-control": /max-age=604800/ } },
  { name: "patent mapping jurisdiction file from R2 (gzip)", path: `/data/v1/pat/${CAS}/KR.json`, status: 200, type: "application/json",
    headers: { "content-encoding": /gzip/, etag: /./ } },
  { name: "missing patent mapping → 404 JSON", path: "/data/v1/pat/10000-00-7/index.json", status: 404, type: "application/json" },
  { name: "API via Function → Worker: board meta", path: "/api/feedback/meta", status: 200, type: "application/json", body: "categories" },
  { name: "API via Function → Worker: usage summary", path: "/api/usage/summary", status: 200, type: "application/json" },
  { name: "vendor long cache (assets stay under /chemip/)", path: "/chemip/vendor/react.production.min.js", status: 200,
    headers: { "cache-control": /max-age=604800/ } },
  { name: "stylesheet under /chemip/ (not redirected)", path: "/chemip/tokens.css", status: 200, type: "text/css" },
  { name: "bundle immutable cache", path: "{bundle}", status: 200, type: "javascript", headers: { "cache-control": /immutable/ } },
  { name: "legacy /chemical/<id> → app substance view", path: "/chemical/001008", status: 301, to: APP_Q("view=product&pv=chemical&chem=001008") },
  { name: "legacy Next page /home → /", path: "/home", status: 301, to: APP },
  // SEO static pages at the root (scripts/seo_pages): file cas/<CAS>.html served at /cas/<CAS> by pretty URLs.
  { name: "SEO substance page", path: `/cas/${CAS}`, status: 200, type: "text/html", body: `/cas/${CAS}"`, optional: true },
  { name: "SEO substance trailing slash → no slash", path: `/cas/${CAS}/`, status: 308, location: `/cas/${CAS}`, optional: true },
  { name: "SEO hub", path: "/cas/", status: 200, type: "text/html", optional: true },
  { name: "SEO English hub", path: "/en/cas/", status: 200, type: "text/html", optional: true },
  { name: "SEO glossary", path: "/glossary/", status: 200, type: "text/html", optional: true },
  { name: "old SEO URL /chemip/cas/<CAS> → /cas/<CAS>", path: `/chemip/cas/${CAS}`, status: 301, to: `/cas/${CAS}` },
  { name: "old SEO URL /chemip/en/cas/ → /en/cas/", path: "/chemip/en/cas/", status: 301, to: "/en/cas/" },
  { name: "old SEO URL /chemip/glossary/ → /glossary/", path: "/chemip/glossary/", status: 301, to: "/glossary/" },
  { name: "test host is noindex", path: APP, status: 200, headers: { "x-robots-tag": /noindex/ }, testHostOnly: true },
];

// Production host only (the Worker in front of Pages, cloudflare/worker routes/path_redirect.js): the query is kept,
// and the generic "any other /chemip/<x> → /<x>" rule that Pages _redirects cannot express.
export const PROD_PATH_CASES = [
  { name: "old deep link keeps its query", path: "/chemip?view=product&pv=chemical&chem=001008", status: 301,
    locationIs: `${SITE.canonical}${APP_Q("view=product&pv=chemical&chem=001008")}` },
  { name: "other /chemip/<x> → /<x>", path: "/chemip/no-such-page", status: 301, locationIs: `${SITE.canonical}/no-such-page` },
];

// Host moves (2026-11-29: chemip.yule.pics → chemip.org; the same day the app moved from /chemip to /). Absolute URLs,
// independent of --base; run only when verifying production (not on *.pages.dev). Same fields as HTTP_CASES; "url"
// replaces base + path. The old host gets the new host and the new path in one hop.
export const HOST_REDIRECT_CASES = [
  { name: "old host / → canonical /", url: `${SITE.oldCanonical}/`, status: 301, locationIs: `${SITE.canonical}${APP}` },
  { name: "old host /chemip → canonical / (one hop)", url: `${SITE.oldCanonical}/chemip`, status: 301, locationIs: `${SITE.canonical}${APP}` },
  { name: "old host /chemip?view=… → canonical /?view=…", url: `${SITE.oldCanonical}/chemip?view=board`, status: 301,
    locationIs: `${SITE.canonical}${APP_Q("view=board")}` },
  { name: "old host substance page → canonical /cas/<CAS> (one hop)", url: `${SITE.oldCanonical}/chemip/cas/${CAS}`, status: 301,
    locationIs: `${SITE.canonical}/cas/${CAS}` },
  { name: "old host asset → canonical, same path", url: `${SITE.oldCanonical}/chemip/tokens.css`, status: 301,
    locationIs: `${SITE.canonical}/chemip/tokens.css` },
  { name: "www → apex", url: `${SITE.wwwHost}/`, status: 301, locationIs: `${SITE.canonical}/` },
  { name: "www /chemip/cas/<CAS> → apex /cas/<CAS>", url: `${SITE.wwwHost}/chemip/cas/${CAS}`, status: 301, locationIs: `${SITE.canonical}/cas/${CAS}` },
];

export const TIMING = {
  runs: 3,
  timeoutMs: 60000,
  flows: [
    { name: "landing", path: APP, ready: ".shell" },
    { name: "search 벤젠", path: APP_Q("q=%EB%B2%A4%EC%A0%A0"), ready: "tr[tabindex='0']" },
    { name: "substance", path: APP_Q("view=product&pv=chemical&chem={chem}"), ready: ".tabs button", text: /MSDS/ },
  ],
};
