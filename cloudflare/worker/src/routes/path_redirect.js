// Old site paths → current paths (2026-11-29: the app moved from /chemip to the root /). The table is SITE_PATHS in
// ../config.js; this module only applies it. Used on every host by src/index.js, and by routes/host_redirect.js so a
// legacy host gets the new host and the new path in one hop. Query strings are kept.
//   /chemip, /chemip/, /chemip/index.html, /chemip/dist/index.html, /home, /patents … → /
//   /chemip/cas/* → /cas/*, /chemip/en/* → /en/*, /chemip/glossary/* → /glossary/*
//   /chemical/<id>[/…] → /?view=product&pv=chemical&chem=<id>
//   any other /chemip/<x> → /<x>, except static assets (dist/, vendor/, data/, assets/, faq/, or a file name)
// 301 for GET/HEAD, 308 for other methods. OPTIONS is never redirected (CORS preflights do not follow redirects).
import { SITE_PATHS as S } from "../config.js";

function decoded(seg) {
  try { return decodeURIComponent(seg); } catch { return seg; }
}

function under(path, prefix) {
  return path === prefix || path.startsWith(`${prefix}/`);
}

function chemicalTarget(rest, search) {
  const id = decoded(rest.split("/")[0] || "");
  if (!id) return S.APP + search;
  const q = new URLSearchParams({ ...S.CHEMICAL_VIEW, chem: id });
  for (const [k, v] of new URLSearchParams(search)) if (!q.has(k)) q.append(k, v);
  return `${S.APP}?${q}`;
}

function isAsset(rest) {
  const parts = rest.split("/");
  return S.ASSET_DIRS.includes(parts[0]) || S.ASSET_FILE_RE.test(parts[parts.length - 1]);
}

// Pure: (pathname, search) → new path + search, or null when the path is current.
export function mapPath(pathname, search = "") {
  const p = String(pathname || "/");
  const q = search || "";
  if (S.APP_ALIASES.includes(p) || S.LEGACY_PAGES.includes(p)) return S.APP + q;
  for (const [from, to] of S.MOVED_PREFIXES) if (under(p, from)) return to + p.slice(from.length) + q;
  if (p.startsWith(S.CHEMICAL_PREFIX)) return chemicalTarget(p.slice(S.CHEMICAL_PREFIX.length), q);
  if (p.startsWith(`${S.OLD_ROOT}/`)) {
    const rest = p.slice(S.OLD_ROOT.length + 1);
    if (rest && !isAsset(rest)) return `/${rest}${q}`;
  }
  return null;
}

export function redirectResponse(location, method, source) {
  const status = S.KEEP_METHOD.includes(method) ? 301 : 308;
  return new Response(null, { status, headers: { location, "cache-control": S.CACHE_CONTROL, "x-chemip-source": source } });
}

// Returns a Response, or null when the path needs no redirect.
export function pathRedirect(request) {
  if (request.method === "OPTIONS") return null;
  const url = new URL(request.url);
  const to = mapPath(url.pathname, url.search);
  return to === null ? null : redirectResponse(`${url.origin}${to}`, request.method, "path-redirect");
}
