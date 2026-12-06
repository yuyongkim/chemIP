"""Shared page shell: escaping, <head> (title, meta, canonical, OG, hreflang, JSON-LD, styles), the document frame
(site header + <main> + site footer), breadcrumbs, language switch, length fitting.

render.py (substance pages), hub.py (hub / list pages) and glossary_pages.py build on this. No page content here.
CSS: styles.py; site header: layout_header.py; site footer: layout_footer.py.
"""
from __future__ import annotations

import html
import json
import os

import config
import labels
import layout_footer
import layout_header
import styles

esc = html.escape


def url(path: str) -> str:
    return config.SITE + path


def jsonld(obj: dict) -> str:
    text = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    return '<script type="application/ld+json">' + text.replace("</", "<\\/") + "</script>"


def head(*, lang: str, locale: str, title: str, description: str, path: str, robots: str,
         ld: list[dict], alternates: dict[str, str] | None = None, og_type: str = "website") -> str:
    canonical = url(path)
    parts = [
        '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width,initial-scale=1">',
        f"<title>{esc(title)}</title>",
        f'<meta name="description" content="{esc(description)}">',
        f'<meta name="robots" content="{robots}">',
        f'<link rel="canonical" href="{esc(canonical)}">',
    ]
    for hl, p in (alternates or {}).items():
        parts.append(f'<link rel="alternate" hreflang="{hl}" href="{esc(url(p))}">')
    parts += [
        f'<meta property="og:type" content="{og_type}">',
        f'<meta property="og:site_name" content="{config.SITE_NAME}">',
        f'<meta property="og:locale" content="{locale}">',
        f'<meta property="og:url" content="{esc(canonical)}">',
        f'<meta property="og:title" content="{esc(title)}">',
        f'<meta property="og:description" content="{esc(description)}">',
        '<meta name="twitter:card" content="summary">',
        f'<link rel="icon" href="/{os.path.basename(config.FAVICON_FILE)}" type="image/svg+xml">',
        # the shared site stylesheet with token fallbacks first, then the app's tokens (they win when they load), then the
        # web font without blocking render (system fonts until it arrives; the font CSS uses font-display: swap)
        f'<link rel="stylesheet" href="{styles.HREF}">',
        f'<link rel="stylesheet" href="{config.TOKENS_CSS}">',
        f'<link rel="stylesheet" href="{config.FONT_CSS}" media="print" onload="this.media=\'all\'">',
        *(jsonld(x) for x in ld),
    ]
    return "<head>" + "".join(parts) + "</head>"


def document(*, lang: str, head_html: str, body_html: str, switch_html: str = "", narrow: bool = False) -> str:
    """Whole page: site header (carrying the language switch of the paired page), <main>, site footer.
    narrow: one reading column (list and glossary pages) instead of the full layout width."""
    cls = "wrap narrow" if narrow else "wrap"
    return (f'<!doctype html><html lang="{lang}">{head_html}<body>{layout_header.header(lang, switch_html)}'
            f'<main id="{layout_header.MAIN_ID}" class="{cls}">{body_html}</main>{layout_footer.footer(lang)}</body></html>\n')


def crumbs(items: list[tuple[str, str | None]]) -> str:
    """Visible breadcrumb; last item has no link."""
    out = []
    for name, href in items:
        out.append(f'<a href="{esc(href)}">{esc(name)}</a>' if href else f"<span>{esc(name)}</span>")
    return '<nav class="crumb" aria-label="breadcrumb">' + " › ".join(out) + "</nav>"


def lang_switch(label: str, code: str, href: str) -> str:
    """Two-option language toggle 한 | EN (design standard 4.3: square, --r-2): this page's language marked current, the
    other a link to the same page in that language (label = its full name, as the title), followed by the language
    script, which binds to the link (first <a> of the toggle): a click records an explicit choice; on a Korean page (link
    to English) overseas visitors are sent to English."""
    cur = "ko" if code == "en" else "en"
    link = (f'<p class="langsw"><span lang="{cur}" aria-current="true">{esc(labels.LANG_SHORT[cur])}</span>'
            f'<a hreflang="{code}" lang="{code}" href="{esc(href)}" title="{esc(label)}">{esc(labels.LANG_SHORT[code])}</a></p>')
    return link + geo_lang_script(code, href)


# 2026-12-06: overseas visitors (Cloudflare country not KR) on a Korean page go to its English pair with location.replace,
# unless they are a bot (Googlebot crawls from US IPs and must keep seeing the Korean page), their browser lists Korean,
# they chose a language before (the switch link records it) or storage is blocked. Rules: geo_lang_core.jsx of the app,
# inlined as is so the app and these pages share one definition; page part: geo_lang_switch.js. Replaces the notice bar
# geo_en_banner.js (moved to _legacy_geo_banner/).
GEO_CORE_FILE = os.path.join(config.CHEMIP_UI, "geo_lang_core.jsx")
GEO_JS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "geo_lang_switch.js")


def _inline_js(path: str) -> str:
    """Script text without full-line // comments, indentation and blank lines (both files keep comments on own lines)."""
    with open(path, encoding="utf-8") as fh:
        lines = (ln.strip() for ln in fh.read().splitlines())
        return "\n".join(ln for ln in lines if ln and not ln.startswith("//"))


GEO_JS = "(function(){\n" + _inline_js(GEO_CORE_FILE) + "\n" + _inline_js(GEO_JS_FILE) + "\n})();"


def geo_lang_script(to_code: str, href: str) -> str:
    """<script> after the language link: geo_lang_core.jsx + geo_lang_switch.js with the linked page's language and path."""
    cfg = json.dumps({"to": to_code, "href": href}).replace("</", "<\\/")
    return "<script>" + GEO_JS.replace("__CFG__", cfg) + "</script>"


def alternates(ko_path: str, en_path: str) -> dict[str, str]:
    return {"ko": ko_path, "en": en_path, "x-default": ko_path}


def breadcrumb_ld(items: list[tuple[str, str]]) -> dict:
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": name, "item": url(path)} for i, (name, path) in enumerate(items)]}


def fit(candidates: list[str], limit: int) -> str:
    """First candidate within `limit` characters; else the last one cut with an ellipsis."""
    for c in candidates:
        if len(c) <= limit:
            return c
    return candidates[-1][: limit - 1].rstrip() + "…"


def fit_name(template: str, name: str, limit: int, **kw) -> str:
    """Fill `template` with `name`, shortening only the name (never the CAS / counts) to stay within `limit`."""
    text = template.format(name=name, **kw)
    if len(text) <= limit:
        return text
    room = limit - len(template.format(name="", **kw)) - 1
    return template.format(name=name[: max(room, 1)].rstrip() + "…", **kw)
