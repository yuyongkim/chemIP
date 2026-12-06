"""Shared shell of the calculator and tool pages (calc_pages.py, tool_pages.py): <head> with the ko/en pair, document
with the language switch, page footer, link grids and JSON-LD (WebApplication, CollectionPage). Pure: arguments in, HTML out.
Strings: calc_tools_labels; schema.org values: config.APP_LD."""
from __future__ import annotations

import config
import layout
from layout import esc


def head(L: dict, *, title: str, desc: str, path: str, ld: list[dict], ko_path: str, en_path: str) -> str:
    return layout.head(lang=L["lang"], locale=L["locale"], title=title, description=desc, path=path, robots="index,follow",
                       ld=ld, alternates=layout.alternates(ko_path, en_path))


def doc(L: dict, head_html: str, body: list[str], other_path: str, narrow: bool = False) -> str:
    switch = layout.lang_switch(L["lang_other"], L["lang_other_code"], other_path)
    return layout.document(lang=L["lang"], head_html=head_html, body_html="".join(body), switch_html=switch, narrow=narrow)


def pagefoot(L: dict, updated: str, links: list[tuple[str, str]], note: str = "") -> str:
    tail = "".join(f' · <a href="{esc(h)}">{esc(t)}</a>' for t, h in links)
    return (f'<footer class="pagefoot">' + (f"<p>{esc(note)}</p>" if note else "")
            + f'<p>{esc(L["updated"].format(date=updated))}{tail}</p></footer>')


def link_grid(items: list[tuple[str, str]]) -> str:
    """Card-like link tiles (label, href)."""
    if not items:
        return ""
    return '<ul class="grid">' + "".join(f'<li><a href="{esc(h)}">{esc(t)}</a></li>' for t, h in items) + "</ul>"


def website() -> dict:
    return {"@type": "WebSite", "name": config.SITE_NAME, "url": layout.url(config.APP_PATH)}


def app_ld(*, name: str, desc: str, path: str, app_href: str, lang: str, category: str = "", keywords: list[str] = ()) -> dict:
    """WebApplication for one calculator / tool page. url = this page; the app screen is the UseAction target."""
    a = config.APP_LD
    out = {"@context": "https://schema.org", "@type": "WebApplication", "name": name, "description": desc,
           "url": layout.url(path), "inLanguage": lang, "applicationCategory": a["applicationCategory"],
           "operatingSystem": a["operatingSystem"], "browserRequirements": a["browserRequirements"],
           "isAccessibleForFree": True,
           "offers": {"@type": "Offer", "price": a["price"], "priceCurrency": a["priceCurrency"]},
           "potentialAction": {"@type": "UseAction", "target": layout.url(app_href)},
           "isPartOf": website()}
    if category:
        out["applicationSubCategory"] = category
    if keywords:
        out["keywords"] = ", ".join(keywords)
    return out


def collection_ld(*, name: str, desc: str, path: str, lang: str, items: list[tuple[str, str]]) -> dict:
    """CollectionPage listing its pages (name, path) as an ItemList."""
    return {"@context": "https://schema.org", "@type": "CollectionPage", "name": name, "description": desc,
            "url": layout.url(path), "inLanguage": lang, "isPartOf": website(),
            "mainEntity": {"@type": "ItemList", "numberOfItems": len(items), "itemListElement": [
                {"@type": "ListItem", "position": i + 1, "name": n, "url": layout.url(p)} for i, (n, p) in enumerate(items)]}}
