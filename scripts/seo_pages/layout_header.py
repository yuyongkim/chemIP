"""Site header of every static page, same groups and look as the app header (design standard 4.8; app: site_header.jsx).

One row: skip link | ChemIP brand | 4 menu groups (shared data: nav_data.py ← frontend/public/chemip/nav_data.jsx) |
search form | language toggle (layout.lang_switch of the paired page) | (narrow screens) search link + menu sheet.
No JavaScript is needed to navigate: a group's panel opens on hover and on keyboard focus (CSS :hover / :focus-within),
and the narrow-screen menu is a <details> sheet. The search form is a plain GET to the SPA's unified search
(config.APP_PATH ?view=search&q=…, usearch_link.jsx). The language toggle is rendered once (its script must follow it
directly) and stays in the row on narrow screens too. Strings: labels.KO / labels.EN; CSS: styles.py (.site-hd*, .site-nav*).
"""
from __future__ import annotations

from html import escape as esc

import config
import labels
import nav_data
import urls

MAIN_ID = "main"  # id of <main> (layout.document) — target of the skip link

# search glyph of the narrow-screen search link (same shape as the app's Icon "search")
_SEARCH_SVG = ('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" '
               'stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>')


def _labels(lang: str) -> dict:
    return labels.EN if lang == "en" else labels.KO


def brand(lang: str) -> str:
    return (f'<a class="brand" href="{esc(urls.home_path(lang))}"><span class="mark" aria-hidden="true">Ch</span>'
            f'<span>{config.SITE_NAME}</span></a>')


def _search(L: dict, lang: str) -> str:
    q = config.APP_LANG_QUERY[lang].lstrip("?")
    hidden = f'<input type="hidden" name="view" value="{config.USEARCH_VIEW}">' + "".join(
        f'<input type="hidden" name="{k}" value="{v}">' for k, v in (p.split("=", 1) for p in q.split("&") if p))
    return (f'<form class="sbox" action="{config.APP_PATH}" method="get" role="search">{hidden}'
            f'<label class="vh" for="site-q">{esc(L["search_label"])}</label>'
            f'<input id="site-q" name="q" type="search" placeholder="{esc(L["search_ph"])}" autocomplete="off" enterkeyhint="search">'
            f'<button type="submit">{esc(L["search_btn"])}</button></form>')


def _panel_link(it: dict) -> str:
    desc = f'<span class="site-nav-desc">{esc(it["desc"])}</span>' if it["desc"] else ""
    return (f'<li><a class="site-nav-link" href="{esc(it["href"])}"><span class="site-nav-name">{esc(it["label"])}</span>'
            f'{desc}</a></li>')


def _group(g: dict, L: dict) -> str:
    rel = ""
    if g["related"]:
        rel = (f'<div class="site-nav-rel"><p class="site-nav-rel-h">{esc(L["nav_related"])}</p>'
               f'<ul class="site-nav-items is-one">{"".join(_panel_link(it) for it in g["related"])}</ul></div>')
    return (f'<li class="site-nav-g"><button type="button" class="site-nav-btn">{esc(g["label"])}</button>'
            f'<div class="site-nav-panel"><ul class="site-nav-items">{"".join(_panel_link(it) for it in g["items"])}</ul>'
            f'{rel}</div></li>')


def _nav(lang: str, L: dict) -> str:
    return (f'<nav class="site-nav" aria-label="{esc(L["nav_label"])}"><ul class="site-nav-list">'
            + "".join(_group(g, L) for g in nav_data.groups(lang)) + "</ul></nav>")


def _sheet(lang: str, L: dict) -> str:
    """Narrow screens: <details> menu sheet (full screen when open) with the same groups and items."""
    body = "".join(
        f'<section class="nav-sheet-g"><p class="nav-sheet-h">{esc(g["label"])}</p><ul class="nav-sheet-list">'
        + "".join(f'<li><a href="{esc(it["href"])}">{esc(it["label"])}</a></li>' for it in g["items"])
        + "</ul></section>" for g in nav_data.groups(lang))
    return (f'<details class="site-hd-sheet"><summary class="site-hd-menu-btn">'
            f'<span class="when-closed">{esc(L["nav_menu"])}</span><span class="when-open">{esc(L["nav_close"])}</span></summary>'
            f'<div class="nav-sheet"><p class="nav-sheet-title">{esc(L["nav_menu"])}</p>'
            f'<nav class="nav-sheet-body" aria-label="{esc(L["nav_label"])}">{body}</nav></div></details>')


def header(lang: str, switch_html: str = "") -> str:
    """switch_html: layout.lang_switch(...) of the paired page ('' when the page has no other-language pair)."""
    L = _labels(lang)
    search_href = urls.with_lang(config.app_usearch_link(), lang)
    return (f'<a class="skip-link" href="#{MAIN_ID}">{esc(L["skip"])}</a>'
            f'<header class="site-hd"><div class="site-hd-in">{brand(lang)}{_nav(lang, L)}'
            f'<div class="site-hd-tools">{_search(L, lang)}</div>{switch_html}'
            f'<a class="site-hd-search" href="{esc(search_href)}" aria-label="{esc(L["search_label"])}">{_SEARCH_SVG}</a>'
            f'{_sheet(lang, L)}</div></header>')
