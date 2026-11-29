// Canonical host: a request on a legacy host (LEGACY_HOSTS, e.g. chemip.yule.pics, www.chemip.org) gets a permanent
// redirect to https://CANONICAL_HOST + the current path for its path (routes/path_redirect.js mapPath, e.g. /chemip →
// /, /chemip/cas/<CAS> → /cas/<CAS>; unchanged paths stay as they are) and the same query — one hop. 301 for GET/HEAD,
// 308 for other methods (keeps the method and body). OPTIONS is not redirected: a browser does not follow a redirect on
// a CORS preflight, so the preflight is answered on the old host and the real request then follows its 308.
// Returns a Response, or null when the request is already on the canonical host (or on any other host).
import { setting } from "../config.js";
import { mapPath, redirectResponse } from "./path_redirect.js";

function hostList(value) {
  return String(value || "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
}

export function canonicalHost(env) {
  return String(setting(env, "CANONICAL_HOST") || "").trim().toLowerCase();
}

// An explicit LEGACY_HOSTS = "" turns the redirect off (setting() would treat "" as unset and fall back to the default).
function legacyHosts(env) {
  return hostList(env && typeof env.LEGACY_HOSTS === "string" ? env.LEGACY_HOSTS : setting(env, "LEGACY_HOSTS"));
}

export function isLegacyHost(env, hostname) {
  const host = String(hostname || "").toLowerCase();
  const canonical = canonicalHost(env);
  return Boolean(canonical) && host !== canonical && legacyHosts(env).includes(host);
}

export function hostRedirect(request, env) {
  if (request.method === "OPTIONS") return null;
  const url = new URL(request.url);
  if (!isLegacyHost(env, url.hostname)) return null;
  const path = mapPath(url.pathname, url.search) ?? `${url.pathname}${url.search}`;
  return redirectResponse(`https://${canonicalHost(env)}${path}`, request.method, "host-redirect");
}
