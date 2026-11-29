"""Live sitemap vs static sitemap: every URL Search Console knows today must exist, unchanged, in the static site.

Fetches config.LIVE_SITEMAP_URL once (read-only GET, bot UA). For each live URL: present in the static sitemap,
page file exists, page is indexable and its canonical is that same URL. Extra static URLs are reported, not failed.
Live URLs under the old prefix (config.LEGACY_PAGE_PREFIX / LEGACY_APP_PATH, before 2026-11-29) are checked at the URL
they moved to (the Worker answers them with 301) and counted as moved.
"""
from __future__ import annotations

import os
import urllib.request
from urllib.parse import urlsplit

import config
import htmlscan
import layout
import sitemap
import urls

EXTERNAL_OK = {config.APP_PATH}  # the SPA itself is deployed by the Pages assemble job, not by this generator


def fetch_live(url: str | None = None) -> bytes:
    req = urllib.request.Request(url or config.LIVE_SITEMAP_URL, headers={"User-Agent": config.API_USER_AGENT})
    with urllib.request.urlopen(req, timeout=config.API_TIMEOUT) as r:
        return r.read()


def moved_url(url: str) -> str:
    """The current URL of a pre-2026-11-29 URL (/chemip -> /, /chemip?q -> /?q, /chemip/cas/x -> /cas/x); other URLs
    unchanged. Pure."""
    parts = urlsplit(url)
    query = f"?{parts.query}" if parts.query else ""
    if parts.path in (config.LEGACY_APP_PATH, config.LEGACY_APP_PATH + "/"):
        return layout.url(config.APP_PATH + query)
    if parts.path.startswith(config.LEGACY_PAGE_PREFIX + "/"):
        return layout.url(config.PAGE_PREFIX + parts.path[len(config.LEGACY_PAGE_PREFIX):] + query)
    return url


def page_problem(url: str) -> str:
    """'' if the static page for this live URL exists, is indexable and canonicalises to the same URL."""
    path = urlsplit(url).path
    if path in EXTERNAL_OK:
        return ""
    file = urls.file_for(path)
    if not os.path.isfile(file):
        return "no file"
    with open(file, encoding="utf-8") as fh:
        s = htmlscan.scan(fh.read())
    if "noindex" in s.meta.get("robots", ""):
        return "noindex"
    if s.canonical != url:
        return f"canonical {s.canonical}"
    return ""


def run() -> dict:
    live = sitemap.all_locs(fetch_live)  # the live one may still be a single urlset (before the first index deploy)
    static = sitemap.local_locs(config.OUT)
    live_set, static_set = set(live), set(static)
    retired = {layout.url(p) for p in config.SITEMAP_RETIRED}
    moved = {u: moved_url(u) for u in live_set - retired}
    now = set(moved.values())
    missing = sorted(u for u, m in moved.items() if m not in static_set)
    extra = sorted(static_set - now)
    bad = {u: p for u, m in sorted(moved.items()) if (p := page_problem(m))}
    return {
        "live_urls": len(live), "static_urls": len(static), "live_duplicates": len(live) - len(live_set),
        "missing_in_static": len(missing), "retired": len(live_set & retired),
        "moved_from_legacy_prefix": sum(1 for u, m in moved.items() if m != u), "extra_in_static": len(extra),
        "live_url_page_problems": len(bad),
        "missing_examples": missing[:20], "extra_examples": extra[:20], "page_problem_examples": dict(list(bad.items())[:20]),
    }
