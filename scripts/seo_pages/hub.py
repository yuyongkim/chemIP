"""Hub pages, Korean and English: /cas/ and /en/cas/ (every indexable page by law list and by initial)
and the per-list pages /cas/list/<list>/ and /en/cas/list/<list>/ (paths from config.CAS_BASE …)."""
from __future__ import annotations

import os

import components
import config
import labels
import layout
import localize
import names
import urls
from layout import esc


def _L(lang: str) -> dict:
    return labels.EN if lang == "en" else labels.KO


def list_meta(kr_lists: list[dict]) -> dict[str, dict]:
    """list_id -> {law, title, legal_basis, source_url, amended_on, total} for real Korean statutory lists."""
    out = {}
    for d in kr_lists:
        lid = d.get("list_id") or ""
        if config.is_real_kr_list(lid):
            out[lid] = {"list_id": lid, "law": d.get("law") or "", "title": d.get("title") or lid,
                        "legal_basis": d.get("legal_basis") or "", "source_url": d.get("source_url") or "",
                        "amended_on": d.get("amended_on") or "",
                        "total": len(d.get("entries") or []) + len(d.get("family_entries") or [])}
    return out


def meta_in(m: dict, lang: str) -> dict:
    """List metadata in the page language (English: the SPA's list name, English law name and citation)."""
    if lang != "en":
        return m
    return {**m, "law": localize.law(m["law"]), "title": localize.list_names().get(m["list_id"], m["title"]),
            "legal_basis": localize.basis(m["legal_basis"])}


def members_by_list(facts: list[dict]) -> dict[str, list[dict]]:
    out: dict[str, list[dict]] = {}
    for f in facts:
        for g in f["kr_groups"]:
            for x in g["lists"]:
                out.setdefault(x["list_id"], []).append(f)
    for lid in out:
        out[lid].sort(key=lambda f: (f["name_ko"], f["cas"]))
    return out


def _name(f: dict, lang: str) -> str:
    return (f["name_en"] or f["name_ko"]) if lang == "en" else f["name_ko"]


def _sorted(facts: list[dict], lang: str) -> list[dict]:
    return sorted(facts, key=lambda f: (_name(f, lang).lower(), f["cas"]))


def _initial(f: dict, lang: str) -> str:
    if lang != "en":
        return f["initial"]
    return names.latin_initial(_name(f, lang))


def _initial_order(lang: str) -> list[str]:
    return names.LATIN_INITIALS + [names.OTHER_INITIAL] if lang == "en" else names.initial_order()


# filter box script of the hub (hub_filter.js; header comment dropped, lines trimmed)
FILTER_JS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hub_filter.js")
with open(FILTER_JS_FILE, encoding="utf-8") as _fh:
    FILTER_JS = "".join(line.strip() for line in _fh.read().split("*/", 1)[1].splitlines())


def _pagefoot(L: dict, updated: str, link: str = "") -> str:
    return (f'<footer class="pagefoot"><p>{esc(L["disclaimer"])}</p><p>{esc(L["updated"].format(date=updated))}'
            + (f" · {link}" if link else "") + "</p></footer>")


def _sub_link(f: dict, lang: str) -> str:
    return (f'<li><a href="{urls.cas_path(f["cas"], lang)}">{esc(_name(f, lang))}</a> '
            f'<span class="sub mono">{esc(f["cas"])}</span></li>')


def _collection_ld(title: str, desc: str, path: str, crumbs: list[tuple[str, str]], lang: str) -> list[dict]:
    return [{"@context": "https://schema.org", "@type": "CollectionPage", "name": title, "description": desc,
             "url": layout.url(path), "inLanguage": lang,
             "isPartOf": {"@type": "WebSite", "name": config.SITE_NAME, "url": layout.url(config.APP_PATH)}},
            layout.breadcrumb_ld(crumbs)]


def _switch(L: dict, other_path: str, has_en: bool) -> str:
    return layout.lang_switch(L["lang_other"], L["lang_other_code"], other_path) if has_en else ""


def hub_page(facts: list[dict], meta: dict[str, dict], members: dict[str, list[dict]], list_pages: set[str], updated: str,
             lang: str = "ko", has_en: bool = False) -> str:
    L = _L(lang)
    n = len(facts)
    path = urls.hub_path(lang)
    title = L["hub_title"].format(n=f"{n:,}")
    desc = layout.fit([L["hub_desc"].format(n=f"{n:,}")], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], path)]
    # by law: laws ordered by how many pages they cover, lists inside by page count
    laws: dict[str, list[str]] = {}
    for lid in sorted(members, key=lambda x: (-len(members[x]), x)):
        if lid in meta:
            laws.setdefault(meta_in(meta[lid], lang)["law"], []).append(lid)
    law_html = []
    for law, lids in sorted(laws.items(), key=lambda kv: (-max(len(members[x]) for x in kv[1]), kv[0])):
        items = []
        for lid in lids:
            label = esc(meta_in(meta[lid], lang)["title"])
            if lid in list_pages:
                label = f'<a href="{urls.list_path(lid, lang)}">{label}</a>'
            items.append(f'<li><span class="r-main">{label}</span> '
                         f'<span class="sub">{esc(L["hub_list_count"].format(n=len(members[lid])))}</span></li>')
        law_html.append(f'<div class="grp"><h3>{esc(law)}</h3><ul class="rows">{"".join(items)}</ul></div>')
    # by initial: every indexable page exactly once, so crawlers reach all of them in one hop
    by_initial: dict[str, list[dict]] = {}
    for f in _sorted(facts, lang):
        by_initial.setdefault(_initial(f, lang), []).append(f)
    order = _initial_order(lang)
    jump = "".join(f'<a href="#i-{i}">{esc(i if i != names.OTHER_INITIAL else L["hub_other_initial"])}</a>'
                   for i in order if i in by_initial)
    init_html = []
    for i in order:
        if i in by_initial:
            label = i if i != names.OTHER_INITIAL else L["hub_other_initial"]
            init_html.append(f'<div class="ini"><h3 id="i-{i}">{esc(label)}</h3>'
                             f'<ul class="grid">{"".join(_sub_link(f, lang) for f in by_initial[i])}</ul></div>')
    n_lists = sum(len(v) for v in laws.values())
    hero = (f'<h1>{esc(L["hub_h1"])}</h1>'  # 2026-12-06: no English uppercase eyebrow (design standard 4.1)
            f'<p class="lead">{esc(L["hub_intro"].format(n=f"{n:,}"))}</p>'
            + components.stats([([n], L["hub_stat_subs"], "by-initial"), ([n_lists], L["hub_stat_lists"], "by-law"),
                                ([len(laws)], L["hub_stat_laws"], "by-law")], L["hub_h1"])
            + f'<div class="ctas">{components.button(urls.app_path(lang), L["hub_search"], primary=True)}</div>')
    filt = (f'<div class="filter" id="hub-filter-box" hidden><label for="hub-filter">{esc(L["hub_filter"])}</label>'
            f'<input id="hub-filter" type="search" placeholder="{esc(L["hub_filter_ph"])}" autocomplete="off"></div>')
    body = [
        layout.crumbs([(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], None)]),
        components.card(hero, "hero"),
        components.card(f'<h2 id="by-law">{esc(L["hub_by_law"])}</h2><div class="lawgrid">{"".join(law_html)}</div>'),
        components.card(f'<h2 id="by-initial">{esc(L["hub_by_initial"])}</h2>{filt}<nav class="jump">{jump}</nav>'
                        f'<div id="hub-initials">{"".join(init_html)}</div><script>{FILTER_JS}</script>'),
        _pagefoot(L, updated),
    ]
    alts = layout.alternates(urls.hub_path("ko"), urls.hub_path("en")) if has_en else None
    head = layout.head(lang=L["lang"], locale=L["locale"], title=title, description=desc, path=path, robots="index,follow",
                       ld=_collection_ld(title, desc, path, crumbs, lang), alternates=alts)
    return layout.document(lang=L["lang"], head_html=head, body_html="".join(body),
                           switch_html=_switch(L, urls.hub_path(L["lang_other_code"]), has_en))


def list_page(m: dict, members: list[dict], updated: str, lang: str = "ko", has_en: bool = False) -> str:
    L = _L(lang)
    m = meta_in(m, lang)
    n = len(members)
    path = urls.list_path(m["list_id"], lang)
    full = L["list_title"].format(title=m["title"], n=n)
    if lang == "en":  # English list names are long and share law names: shorten the list name, never fall back to the law
        title = full if len(full) <= config.TITLE_MAX else layout.fit_name(
            L["list_title"].replace("{title}", "{name}"), m["title"], config.TITLE_MAX, n=n)
    else:
        title = layout.fit([full, L["list_title_short"].format(law=m["law"], n=n)], config.TITLE_MAX)
    desc = layout.fit([L["list_desc"].format(law=m["law"], title=m["title"], n=n, total=f'{m["total"]:,}', amended=m["amended_on"] or "-"),
                       L["list_desc"].format(law=m["law"], title=m["title"].split("(")[0].strip(), n=n,
                                             total=f'{m["total"]:,}', amended=m["amended_on"] or "-")], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], urls.hub_path(lang)), (m["title"], path)]
    rows = "".join(f'<tr><td><a href="{urls.cas_path(f["cas"], lang)}">{esc(_name(f, lang))}</a></td>'
                   f'<td class="mono">{esc(f["cas"])}</td></tr>' for f in _sorted(members, lang))
    src = (f'<a href="{esc(m["source_url"])}" rel="nofollow noopener">{esc(L["list_source"])}</a>' if m["source_url"] else "")
    amended = (f' · {esc(L["amended"])} <span class="mono">{esc(m["amended_on"])}</span>' if m["amended_on"] else "")
    body = [
        layout.crumbs([(a, b) for a, b in crumbs[:-1]] + [(m["title"], None)]),
        components.card(
            f'<h1>{esc(m["title"])}<span class="en">{esc(m["law"])}</span></h1>'
            f'<p class="lead">{esc(L["list_intro"].format(law=m["law"], title=m["title"], total=f"{m["total"]:,}", n=n))}</p>'
            f'<p class="meta">{esc(L["list_basis"])}: {esc(m["legal_basis"])}{amended}' + (f" · {src}" if src else "") + "</p>",
            "hero"),
        components.card(f'<table><thead><tr><th>{esc(L["col_name"])}</th><th>{esc(L["col_cas"])}</th></tr></thead>'
                        f'<tbody>{rows}</tbody></table>'),
        _pagefoot(L, updated, f'<a href="{urls.hub_path(lang)}">{esc(L["crumb_hub"])}</a>'),
    ]
    alts = layout.alternates(urls.list_path(m["list_id"], "ko"), urls.list_path(m["list_id"], "en")) if has_en else None
    head = layout.head(lang=L["lang"], locale=L["locale"], title=title, description=desc, path=path, robots="index,follow",
                       ld=_collection_ld(full, desc, path, crumbs, lang), alternates=alts)  # structured data: untruncated
    return layout.document(lang=L["lang"], head_html=head, body_html="".join(body), narrow=True,
                           switch_html=_switch(L, urls.list_path(m["list_id"], L["lang_other_code"]), has_en))
