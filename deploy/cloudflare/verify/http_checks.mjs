// HTTP checks (no browser): status, Location, Content-Type, body and headers of each HTTP_CASES entry.
import { SITE } from "../config.mjs";
import { HOST_REDIRECT_CASES, HTTP_CASES, PROD_PATH_CASES } from "./cases.mjs";

function fill(path, vars) {
  return path.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

async function one(base, c, vars) {
  const path = c.url || fill(c.path, vars); // c.url: absolute (HOST_REDIRECT_CASES), base is ignored
  if (/\{\w+\}/.test(path)) return { name: c.name, ok: null, note: `skipped: no value for ${path}` };
  const res = await fetch(c.url ? c.url : base + path, { redirect: "manual", headers: { "accept-encoding": "gzip" } });
  const body = res.status < 300 || res.status >= 400 ? await res.text() : "";
  const type = res.headers.get("content-type") || "";
  const problems = [];
  if (c.status !== undefined && res.status !== c.status) problems.push(`status ${res.status} != ${c.status}`);
  const loc = res.headers.get("location") || "";
  if (c.location && !loc.includes(c.location)) problems.push(`location "${loc}"`);
  if (c.locationIs !== undefined && loc !== c.locationIs) problems.push(`location "${loc}" != ${c.locationIs}`);
  const to = loc ? new URL(loc, c.url || base + path) : null;
  if (c.to !== undefined && (!to || to.pathname + to.search !== c.to)) problems.push(`location "${loc}" != ${c.to}`);
  if (c.toPath !== undefined && (!to || to.pathname !== c.toPath)) problems.push(`location path "${loc}" != ${c.toPath}`);
  if (c.type && !type.includes(c.type)) problems.push(`content-type "${type}"`);
  if (c.body && !body.includes(c.body)) problems.push(`body lacks "${c.body}"`);
  for (const [h, re] of Object.entries(c.headers || {})) {
    if (!re.test(res.headers.get(h) || "")) problems.push(`${h}: "${res.headers.get(h) || ""}"`);
  }
  const ok = problems.length === 0 ? true : c.optional ? null : false;
  return { name: c.name, path, ok, status: res.status, note: problems.join("; ") };
}

// vars: {chem, bundle}. isTestHost: run testHostOnly cases; otherwise also the production host redirects.
export async function runHttpChecks(base, vars, { isTestHost = true } = {}) {
  const out = [];
  for (const c of isTestHost ? HTTP_CASES : [...HTTP_CASES, ...PROD_PATH_CASES, ...HOST_REDIRECT_CASES]) {
    if (c.testHostOnly && !isTestHost) continue;
    try { out.push(await one(base, c, vars)); } catch (e) { out.push({ name: c.name, ok: false, note: String(e.message || e) }); }
  }
  return out;
}

// The bundle path from the served app page: src="chemip/dist/app.js?v=<hash>" under <base href="/"> (or, with the
// Worker's SITE_ASSETS_DIRECT, an absolute pages.dev URL — its path is then checked on base).
export async function bundlePath(base) {
  const page = `${base}${SITE.appPath}`;
  const html = await (await fetch(page)).text();
  const m = html.match(/src="([^"]*dist\/app\.js\?v=[0-9a-f]+)"/);
  if (!m) return undefined;
  const u = new URL(m[1], new URL((html.match(/<base href="([^"]*)"/) || [])[1] || "/", page));
  return u.pathname + u.search;
}
