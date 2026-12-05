"""Site header of every static page: ChemIP brand, search form handing off to the SPA, nav links (search / substance summaries / calculators & tools / glossary), KO/EN switch.

The search form is a plain GET to the SPA's unified search (config.APP_PATH ?view=search&q=…, the URL the SPA itself uses,
usearch_link.jsx), so it works without JavaScript. Strings: labels.KO / labels.EN.
"""
from __future__ import annotations

from html import escape as esc

import config
import labels
import urls


def brand(lang: str) -> str:
    L = labels.EN if lang == "en" else labels.KO
    return (f'<a class="brand" href="{esc(urls.home_path(lang))}"><span class="mark" aria-hidden="true">Ch</span>'
            f'<span>{config.SITE_NAME}</span><span class="brand-sub">{esc(L["brand_sub"])}</span></a>')


def _search(L: dict, lang: str) -> str:
    q = config.APP_LANG_QUERY[lang].lstrip("?")
    hidden = f'<input type="hidden" name="view" value="{config.USEARCH_VIEW}">' + "".join(
        f'<input type="hidden" name="{k}" value="{v}">' for k, v in (p.split("=", 1) for p in q.split("&") if p))
    return (f'<form class="sbox" action="{config.APP_PATH}" method="get" role="search">{hidden}'
            f'<label class="vh" for="site-q">{esc(L["search_label"])}</label>'
            f'<input id="site-q" name="q" type="search" placeholder="{esc(L["search_ph"])}" autocomplete="off" enterkeyhint="search">'
            f'<button type="submit">{esc(L["search_btn"])}</button></form>')


def nav_links(lang: str) -> list[tuple[str, str]]:
    """(label, href) of the site menu; the site footer's "Use" column reuses it."""
    L = labels.EN if lang == "en" else labels.KO
    return [(L["nav_search"], urls.with_lang(config.app_usearch_link(), lang)),
            (L["crumb_hub"], urls.hub_path(lang)),
            (L["nav_tools"], urls.calc_hub_path(lang)),
            (L["nav_glossary"], urls.glossary_path(lang))]


def header(lang: str, switch_html: str = "") -> str:
    """switch_html: layout.lang_switch(...) of the paired page ('' when the page has no other-language pair)."""
    L = labels.EN if lang == "en" else labels.KO
    nav = "".join(f'<a href="{esc(h)}">{esc(t)}</a>' for t, h in nav_links(lang))
    return (f'<header class="site-h"><div class="site-h-in">{brand(lang)}{_search(L, lang)}'
            f'<nav class="site-nav" aria-label="{esc(L["nav_label"])}">{nav}</nav>{switch_html}</div></header>')
