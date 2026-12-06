// /chemical/<chem_id>[/…] (legacy Next detail page of the PC site) → 301 /?view=product&pv=chemical&chem=<id>.
// Pages _redirects cannot put a path placeholder into a query string, so this Function hands the request to the ChemIP
// Worker (pages/lib/forward.js), which owns the old → current path table (cloudflare/worker/src/config.js SITE_PATHS,
// routes/path_redirect.js) and answers with a Location on this same host.
export { onRequest } from "../../lib/forward.js";
