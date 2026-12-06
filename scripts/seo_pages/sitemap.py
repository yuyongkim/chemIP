"""sitemap.xml (indexable pages only, real lastmod from data retrieval dates, no changefreq/priority) and robots.txt.

Entries may carry hreflang alternates (xhtml:link, Google's sitemap form): the SPA home (config.APP_PATH; English alternate = the
static English hub, config.APP_EN_ALTERNATE, never ?lang=en whose server HTML is Korean) and the glossary term pages
(glossary_terms.py, off). spa_entries() builds those; build.py puts them before the static pages.
"""
from __future__ import annotations

import os
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit
from xml.sax.saxutils import escape, quoteattr

import config
import glossary_terms
import layout

# 2026-12-06: 앱 주소(/?view=…, 사이트맵에 없음)는 크롤러가 받지 않게 막는다 — AI 크롤러가 하루 수만 번 받아 Cloudflare Workers
# 무료 한도(하루 10만 건)를 넘겼다. 읽을 내용은 정적 페이지(/cas/·/glossary/ 등)에 있다. Disallow 를 Allow 보다 먼저(첫 줄 일치 크롤러용).
# 같은 내용: frontend/public/robots.txt(배포가 이쪽을 올린다) — 바꾸면 둘 다.
ROBOTS = """User-agent: MJ12bot
Disallow: /

User-agent: *
Disallow: /api/
Disallow: /data/
Disallow: /?
Disallow: /chemip?
Allow: /

Sitemap: {site}/sitemap.xml
"""

XHTML_NS = "http://www.w3.org/1999/xhtml"


def sitemap_xml(entries: list[tuple]) -> str:
    """entries: (path, lastmod 'YYYY-MM-DD' or '') or (path, lastmod, {hreflang: path}). Paths may carry a query."""
    rows, with_alt = [], False
    for entry in entries:
        path, lastmod = entry[0], entry[1]
        alts = entry[2] if len(entry) > 2 else None
        lm = f"<lastmod>{lastmod}</lastmod>" if lastmod else ""
        links = ""
        if alts:
            with_alt = True
            links = "".join(f'<xhtml:link rel="alternate" hreflang={quoteattr(hl)} href={quoteattr(layout.url(p))}/>'
                            for hl, p in alts.items())
        rows.append(f"<url><loc>{escape(layout.url(path))}</loc>{lm}{links}</url>")
    ns = f' xmlns:xhtml="{XHTML_NS}"' if with_alt else ""
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"{ns}>\n' + "\n".join(rows) + "\n</urlset>\n")


def lang_alternates(query_for) -> dict[str, str]:
    """{hreflang: path} for every SPA language plus x-default. query_for(lang) -> query string ('' or '?…'). Pure."""
    alts = {lang: config.APP_PATH + query_for(lang) for lang in config.APP_LANG_QUERY}
    alts["x-default"] = alts[config.APP_X_DEFAULT]
    return alts


def spa_entries(terms: list[str] | None = None) -> list[tuple]:
    """The SPA home config.APP_PATH (one URL), then the glossary hub and one URL per term in each language (all with
    alternates)."""
    home = {"ko": config.APP_PATH, "en": config.APP_EN_ALTERNATE, "x-default": config.APP_PATH}
    out = [(config.APP_PATH, "", home)]
    if terms is None:
        terms = glossary_terms.term_keys() if config.GLOSSARY_IN_SITEMAP else []
    if terms:
        for term in [""] + list(terms):  # "" = the glossary hub ?view=glossary
            alts = lang_alternates(lambda lang, t=term: glossary_terms.glossary_query(t, lang))
            out += [(alts[lang], "", alts) for lang in config.APP_LANG_QUERY]
    return out


# ---- sitemap index (2026-11-22) ----
# Search Console read the single 7,901-URL sitemap.xml once (2026-11-04) and never again. sitemap.xml is now an index of
# small per-group files under config.SITEMAP_DIR, each with its own lastmod, so Google re-reads only what changed and
# Search Console shows indexing per group.
SM_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
GROUPS = ("core", "priority", "tools", "cas-ko", "cas-en", "glossary")  # file order; only config.SITEMAP_LISTED_GROUPS go in the index
CATALOG_BASES = (config.CALC_BASE, config.EN_CALC_BASE, config.TOOLS_BASE, config.EN_TOOLS_BASE)  # the "tools" group (2026-11-29)


def group_of(path: str, priority: frozenset = frozenset()) -> str:
    """core = app home, substance hubs and list pages; priority = substance pages whose path is in `priority` (ko and en);
    tools = ko+en calculator and tool pages and their hubs; cas-ko / cas-en = other substance pages; glossary = ko+en
    glossary. Pure."""
    p = urlsplit(path).path
    if p in priority:
        return "priority"
    if p.startswith(CATALOG_BASES):
        return "tools"
    if p.startswith((config.GLOSSARY_BASE, config.EN_GLOSSARY_BASE)):
        return "glossary"
    if p in (config.CAS_BASE, config.EN_CAS_BASE) or p.startswith((config.LIST_BASE, config.EN_LIST_BASE)):
        return "core"
    if p.startswith(config.EN_CAS_BASE):
        return "cas-en"
    if p.startswith(config.CAS_BASE):
        return "cas-ko"
    return "core"


def split_entries(entries: list[tuple], priority: frozenset = frozenset()) -> dict[str, list[tuple]]:
    """{group: entries} in GROUPS order, empty groups dropped, entry order kept. Pure."""
    out = {g: [] for g in GROUPS}
    for e in entries:
        out[group_of(e[0], priority)].append(e)
    return {g: v for g, v in out.items() if v}


def group_file(group: str) -> str:
    """Site path of one group file, e.g. /sitemaps/cas-ko.xml."""
    return f"/{config.SITEMAP_DIR}/{group}.xml"


def sitemap_index_xml(items: list[tuple[str, str]]) -> str:
    """items: (site path of a child sitemap, lastmod 'YYYY-MM-DD' or '')."""
    rows = [f"<sitemap><loc>{escape(layout.url(p))}</loc>" + (f"<lastmod>{lm}</lastmod>" if lm else "") + "</sitemap>"
            for p, lm in items]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<sitemapindex xmlns="{SM_NS}">\n' + "\n".join(rows) + "\n</sitemapindex>\n")


def write_all(entries: list[tuple], out_dir: str, updated: str, write, priority: frozenset = frozenset()) -> dict:
    """Writes every group file and sitemap.xml = index of the config.SITEMAP_LISTED_GROUPS files; write(path, text).
    Returns {group: url count, "listed_urls": n}."""
    groups = split_entries(entries, priority)
    items = []
    for g, rows in groups.items():
        write(os.path.join(out_dir, config.SITEMAP_DIR, f"{g}.xml"), sitemap_xml(rows))
        if g in config.SITEMAP_LISTED_GROUPS:
            items.append((group_file(g), updated))  # the file was rewritten by this build (page lastmods are older)
    write(os.path.join(out_dir, "sitemap.xml"), sitemap_index_xml(items))
    out = {g: len(v) for g, v in groups.items()}
    out["listed_urls"] = sum(len(groups[g]) for g in groups if g in config.SITEMAP_LISTED_GROUPS)
    return out


def parse_locs(xml_bytes: bytes) -> tuple[str, list[str]]:
    """('index' | 'urlset', [loc]) of one sitemap document. Pure."""
    root = ET.fromstring(xml_bytes)
    kind = "index" if root.tag.endswith("sitemapindex") else "urlset"
    child = "sitemap" if kind == "index" else "url"
    return kind, [e.findtext(f"{{{SM_NS}}}loc").strip() for e in root.findall(f"{{{SM_NS}}}{child}")]


def all_locs(read) -> list[str]:
    """Page URLs of a sitemap or sitemap index. read(url_or_None) -> bytes; None = the top sitemap.xml."""
    kind, locs = parse_locs(read(None))
    if kind == "urlset":
        return locs
    return [u for child in locs for u in parse_locs(read(child))[1]]


def local_locs(out_dir: str, listed_only: bool = False) -> list[str]:
    """Page URLs of the built sitemap files in out_dir: every group file (default; static checks, IndexNow), or only the
    files listed in sitemap.xml (what Google is given)."""
    if not listed_only:
        d = os.path.join(out_dir, config.SITEMAP_DIR)
        files = [os.path.join(d, f"{g}.xml") for g in GROUPS if os.path.isfile(os.path.join(d, f"{g}.xml"))]
        out = []
        for f in files:
            with open(f, "rb") as fh:
                out += parse_locs(fh.read())[1]
        return out

    def read(url):
        rel = "sitemap.xml" if url is None else urlsplit(url).path.lstrip("/")
        with open(os.path.join(out_dir, rel), "rb") as fh:
            return fh.read()
    return all_locs(read)


def robots_txt() -> str:
    return ROBOTS.format(site=config.SITE)
