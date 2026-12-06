"""Static glossary pages, Korean and English: hub /glossary/, category pages /glossary/cat/<cat>/ and
term pages /glossary/<slug> (English under /en/glossary/; config.GLOSSARY_BASE / EN_GLOSSARY_BASE).

Why static: the SPA's term URLs (/?view=glossary&term=<key>) all carry the SPA canonical, so Google sees one page.
The data is the SPA's own (glossary_export.cjs runs the SPA's pure glossary modules and writes JSON); nothing is copied.
Every term is on its category page; a term gets its own page only if its Korean definition is long enough
(config.GLOSSARY_TERM_MIN_DEF), so there are no near-empty pages. English pages use only the English side of each entry.

Look (design standard v1, design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.7, 5.5, 5.6): one reading sheet per page with flat
sections (sheet_kit.py). Term page order = the app's term screen: head (path line with a text link to the app, h1,
other-language name) -> definition + summary list -> practice -> FAQ -> formulas -> KOSHA guides -> related -> same category.
Hub: counts labelled (terms with a page / all terms), text link rows, category list "name + count", sticky first-letter
bar over per-letter multi-column lists.
"""
from __future__ import annotations

import json
import os
import re
import subprocess
from collections import Counter

import config
import glossary_guide
import glossary_labels
import hub
import layout
import names
import sheet_kit
import urls
from layout import esc


# ---- data ----
def export() -> str:
    """Run the SPA exporter (node) and return the JSON path."""
    subprocess.run(["node", config.GLOSSARY_EXPORT_JS, config.GLOSSARY_EXPORT_JSON], check=True,
                   capture_output=True, text=True, encoding="utf-8")
    return config.GLOSSARY_EXPORT_JSON


def load(path: str) -> dict:
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


# ---- paths ----
def slug(key: str) -> str:
    return key.replace("_", "-")


def hub_path(lang: str = "ko") -> str:
    return urls.glossary_path(lang)


def cat_path(cat: str, lang: str = "ko") -> str:
    return f"{hub_path(lang)}cat/{slug(cat)}/"


def term_path(key: str, lang: str = "ko") -> str:
    return hub_path(lang) + slug(key)


def app_term(key: str, lang: str) -> str:
    return urls.with_lang(f"{config.APP_PATH}?view={config.GLOSSARY_VIEW}&term={key}", lang)


# ---- entry helpers (pure) ----
def has_page(e: dict) -> bool:
    return len((e["ko"].get("def") or "").strip()) >= config.GLOSSARY_TERM_MIN_DEF


def side(e: dict, lang: str) -> dict:
    """The entry in one language. English never falls back to Korean text."""
    s = dict(e["en"] if lang == "en" else e["ko"])
    s["term"] = s.get("term") or e.get("abbr") or e["key"]
    return s


def other_name(e: dict, lang: str) -> str:
    o = (e["ko"] if lang == "en" else e["en"]).get("term") or ""
    return "" if o == side(e, lang)["term"] else o


def sort_entries(entries: list[dict], lang: str) -> list[dict]:
    return sorted(entries, key=lambda e: (side(e, lang)["term"].lower(), e["key"]))


def term_href(e: dict, lang: str) -> str:
    return term_path(e["key"], lang) if has_page(e) else f'{cat_path(e["cat"], lang)}#t-{slug(e["key"])}'


# ---- shared bits ----
def _switch(L: dict, other_path: str) -> str:
    return layout.lang_switch(L["lang_other"], L["lang_other_code"], other_path)


def _foot(L: dict, GL: dict, updated: str, lang: str) -> str:
    return (f'<footer class="pagefoot"><p>{esc(GL["note"])}</p><p>{esc(L["updated"].format(date=updated))} · '
            f'<a href="{hub_path(lang)}">{esc(L["all_terms"])}</a> · <a href="{urls.hub_path(lang)}">'
            f'{esc(L["substances"])}</a></p></footer>')


def _set_ld(L: dict, lang: str) -> dict:
    return {"@type": "DefinedTermSet", "name": L["hub_h1"], "url": layout.url(hub_path(lang))}


def _doc(L: dict, head_html: str, body: list[str], other_path: str, narrow: bool = True) -> str:
    """Page frame: language switch in the site header, content column."""
    return layout.document(lang=L["lang"], head_html=head_html, body_html="".join(body),
                           switch_html=_switch(L, other_path), narrow=narrow)


def _top(crumbs_html: str, app_href: str, app_label: str) -> str:
    """Path line: breadcrumb on the left, a text link into the app screen on the right (no primary button, standard 4.7)."""
    return f'<div class="gx-top">{crumbs_html}{sheet_kit.go(app_href, app_label)}</div>'


def _head(L, title, desc, path, ld, other_path):
    return layout.head(lang=L["lang"], locale=L["locale"], title=title, description=desc, path=path, robots="index,follow",
                       ld=ld, alternates=layout.alternates(_ko(path, other_path), _en(path, other_path)))


def _ko(path, other):
    return other if path.startswith(config.EN_PREFIX) else path


def _en(path, other):
    return path if path.startswith(config.EN_PREFIX) else other


# ---- term page ----
def _calc_href(key: str, lang: str, calc_keys: dict) -> str:
    """The static calculator page when it exists (calc_pages.py), else the SPA calculator."""
    if key in calc_keys.get(lang, ()):
        return urls.calc_path(key, lang)
    return urls.with_lang(config.APP_PATH + "?view=calc&calc=" + key, lang)


def _summary(e: dict, s: dict, GL: dict) -> str:
    """Summary list under the definition: other names, unit, legal basis (external), reference, exams, definition source."""
    F = GL["field"]
    law = ""
    if s.get("law"):
        law = (f'<a class="ext" href="{esc(e["lawUrl"])}" rel="nofollow noopener">{esc(s["law"])}</a>' if e.get("lawUrl")
               else esc(s["law"]))
    return sheet_kit.summary([
        (F["alias"], esc(" · ".join(a for a in (s.get("alias") or []) if a))),
        (F["unit"], f'<span class="mono">{esc(s["unit"])}</span>' if s.get("unit") else ""),
        (F["law"], law),
        (F["ref"], esc(s.get("ref") or "")),
        (F["exams"], esc(" · ".join(GL["exams"].get(x, x) for x in e.get("exams") or []))),
        (F["src"], esc(GL["src"].get(e.get("src") or "", ""))),
    ])


def _related(e: dict, GL: dict, L: dict, by_key: dict, calc_names: dict, lang: str, calc_keys: dict) -> str:
    """'관련 항목' section: related terms, the term's calculator, the related app screen, each a text link row."""
    F = GL["field"]
    see = [(side(x, lang)["term"], term_href(x, lang)) for x in (by_key[k] for k in e.get("see") or [] if k in by_key)]
    calc = calc_names.get(e.get("calc") or "")
    calcs = [(calc[lang], _calc_href(e["calc"], lang, calc_keys))] if calc and calc.get(lang) else []
    view = e.get("view") if e.get("view") and GL["screens"].get(e["view"]) else ""
    views = [(GL["screens"][view], urls.with_lang(config.APP_PATH + "?view=" + view, lang))] if view else []
    body = sheet_kit.summary([(F["see"], sheet_kit.link_row(see)), (F["calc"], sheet_kit.link_row(calcs)),
                              (F["view"], sheet_kit.link_row(views))])
    return f'<h2 id="related">{esc(L["related"])}</h2>{body}' if body else ""


def _formulas(e: dict, ctx: dict, L: dict, lang: str) -> str:
    """Formulas of the calculators that use this term (its own calculator first), each linked to its calculator page.
    Calculator texts come from the SPA through calc_export.cjs (calc_pages.export), nothing is written here."""
    calcs = ctx["calcs"].get(lang, {})
    keys = ([e["calc"]] if e.get("calc") else []) + ctx["calc_by_term"].get(lang, {}).get(e["key"], [])
    keys = [k for i, k in enumerate(keys) if k in calcs and calcs[k]["formula"] and k not in keys[:i]]
    blocks = []
    for k in keys[:config.GLOSSARY_TERM_CALCS]:
        c, href = calcs[k], _calc_href(k, lang, ctx["calc_keys"])
        blocks.append(f'<div class="gx-calc"><h3><a href="{esc(href)}">{esc(c["title"])}</a></h3>'
                      + sheet_kit.fx(c["formula"]) + sheet_kit.go(href, L["formula_open"]) + "</div>")
    if not blocks:
        return ""
    return f'<h2 id="formulas">{esc(L["formulas"])}</h2><p class="note">{esc(L["formulas_intro"])}</p>' + "".join(blocks)


_SAFE_FX = re.compile(r"(?:[^<>&]|&(?:lt|gt|amp|quot|#x27);|</?su[bp]>)*")


def _kosha_guides(e: dict, ctx: dict, L: dict, lang: str) -> str:
    """"관련 KOSHA 기술지침" (2026-12-06): guides matched to this term by kosha_guides_export.py (title matches first).
    Licence unconfirmed, so only code, title, year, a short excerpt and verified formulas. No per-guide link: the
    data.go.kr file links (portal.kosha.or.kr/openapi/v1/file/down/…) answered "파일이 존재하지 않습니다" on 2026-12-06
    checks, so the note links the KOSHA portal once (config.KOSHA_PORTAL_URL) and the reader searches by guide number.
    English pages: no Korean title or excerpt (guides are Korean), only "KOSHA Guide <code>", the year and formulas."""
    guides = ctx.get("kosha", {}).get(e["key"]) or []
    items = []
    for g in guides[:config.GLOSSARY_KOSHA_GUIDES]:
        label = g["title"] if lang == "ko" else L["kosha_guide"].format(code=g["code"])
        sub = f'<span class="r-sub">{esc(g["excerpt"])}</span>' if lang == "ko" and g.get("excerpt") else ""
        fx = [f'<li><code class="mono">{f["html"]}</code>'
              + (f' <span class="sub">{esc(L["kosha_eq"].format(eq=f["eq"]))}</span>' if f.get("eq") else "") + "</li>"
              for f in g.get("formulas") or [] if _SAFE_FX.fullmatch(f.get("html") or "")]
        if fx:
            sub += f'<span class="r-sub">{esc(L["kosha_formulas"])}</span><ul class="fx">{"".join(fx)}</ul>'
        # the guide number ends with its revision year; a separate year (publication date) could disagree with it
        meta = [f'<span class="mono">{esc(g["code"])}</span>'] if lang == "ko" else []
        items.append(f'<li><div class="r-main"><strong>{esc(label)}</strong>{sub}</div>'
                     f'<div class="r-meta">{"".join(meta)}</div></li>')
    if not items:
        return ""
    return (f'<h2 id="kosha-guides">{esc(L["kosha"])}</h2><p class="note">{esc(L["kosha_intro"])}</p>'
            f'<ul class="rows">{"".join(items)}</ul><p class="gx-src">{esc(L["kosha_note"])} '
            f'<a class="ext" href="{esc(config.KOSHA_PORTAL_URL)}" rel="nofollow noopener">{esc(L["kosha_portal"])}</a></p>')


def _neighbours(e: dict, cat_sorted: list[dict], n: int) -> list[dict]:
    """Up to n other terms with pages from the same category, centred on this term's position."""
    pages = [x for x in cat_sorted if has_page(x)]
    i = next((j for j, x in enumerate(pages) if x["key"] == e["key"]), 0)
    lo = max(0, min(i - n // 2, len(pages) - n - 1))
    return [x for x in pages[lo: lo + n + 1] if x["key"] != e["key"]][:n]


def term_page(e: dict, data: dict, ctx: dict, lang: str, updated: str) -> str:
    L, GL = glossary_labels.get(lang), data["labels"][lang]
    s = side(e, lang)
    term, other = s["term"], other_name(e, lang)
    cat = GL["cats"].get(e["cat"], e["cat"])
    path = term_path(e["key"], lang)
    if ctx["dup_names"][lang][term.lower()] > 1:
        term_t = f"{term} ({cat})"
    else:
        term_t = term
    cands = ([L["term_title"].format(term=term_t, en=other)] if lang == "ko" and other else []) + [
        (L["term_title"] if lang == "en" else L["term_title_short"]).format(term=term_t, en=other),
        L["term_title_short"].format(term=term_t)]
    title = layout.fit(cands, config.TITLE_MAX)
    desc = layout.fit([L["term_desc_prefix"].format(term=term) + (s.get("def") or "")], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], hub_path(lang)), (cat, cat_path(e["cat"], lang)), (term, path)]
    near = _neighbours(e, ctx["by_cat"][lang][e["cat"]], config.GLOSSARY_SAME_CAT_LINKS)
    g = glossary_guide.get(e, lang)  # this language's notes only; empty -> no sections
    same = (f'<h2 id="same-cat">{esc(L["same_cat"])}</h2>'
            + sheet_kit.link_row([(side(x, lang)["term"], term_path(x["key"], lang)) for x in near])) if near else ""
    head = (f'<h1>{esc(term)}' + (f'<span class="en">{esc(other)}</span>' if other else "") + "</h1>"
            f'<p class="gx-lead">{esc(s.get("def") or "")}</p>' + _summary(e, s, GL))
    body = [
        _top(layout.crumbs([(a, b) for a, b in crumbs[:-1]] + [(term, None)]), app_term(e["key"], lang), L["open_app"]),
        sheet_kit.sheet(
            head
            + sheet_kit.sec(glossary_guide.practice_html(g, L))
            + sheet_kit.sec(glossary_guide.faq_html(g, L, urls.with_lang(config.app_assistant_link(f"{term} "), lang)), "gx-faq")
            + sheet_kit.sec(_formulas(e, ctx, L, lang))
            + sheet_kit.sec(_kosha_guides(e, ctx, L, lang))
            + sheet_kit.sec(_related(e, GL, L, ctx["by_key"], data.get("calc_names", {}), lang, ctx["calc_keys"]))
            + sheet_kit.sec(same)
            + _foot(L, GL, updated, lang)),
    ]
    alt = [a for a in (s.get("alias") or []) if a] + ([other] if other and lang == "ko" else [])
    ld = [{"@context": "https://schema.org", "@type": "DefinedTerm", "name": term, "description": s.get("def") or "",
           "termCode": e["key"], "url": layout.url(path), "inLanguage": lang, "inDefinedTermSet": _set_ld(L, lang),
           **({"alternateName": alt} if alt else {})},
          layout.breadcrumb_ld(crumbs)]
    faq = glossary_guide.faq_ld(g, lang, path)
    if faq:
        ld.append(faq)
    head = _head(L, title, desc, path, ld, term_path(e["key"], L["lang_other_code"]))
    return _doc(L, head, body, term_path(e["key"], L["lang_other_code"]))


# ---- category page ----
def cat_page(cat: str, entries: list[dict], data: dict, lang: str, updated: str) -> str:
    L, GL = glossary_labels.get(lang), data["labels"][lang]
    name = GL["cats"].get(cat, cat)
    n = len(entries)
    path = cat_path(cat, lang)
    title = layout.fit([L["cat_title"].format(cat=name, n=n)], config.TITLE_MAX)
    sample = ", ".join(side(e, lang)["term"] for e in entries[:12])
    desc = layout.fit([L["cat_desc"].format(cat=name, n=n, sample=sample)], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], hub_path(lang)), (name, path)]
    items = []
    for e in entries:
        s = side(e, lang)
        other = other_name(e, lang) if lang == "ko" else ""  # English pages carry Korean only in the h1 cue
        head = (f'<a href="{term_path(e["key"], lang)}">{esc(s["term"])}</a>' if has_page(e) else esc(s["term"]))
        items.append(f'<li><h3 id="t-{slug(e["key"])}">{head}' + (f' <span class="sub">{esc(other)}</span>' if other else "")
                     + f'</h3><p>{esc(s.get("def") or "")}</p></li>')
    body = [
        _top(layout.crumbs([(a, b) for a, b in crumbs[:-1]] + [(name, None)]),
             urls.with_lang(f"{config.APP_PATH}?view={config.GLOSSARY_VIEW}&cat={cat}", lang), L["open_app"]),
        sheet_kit.sheet(f'<h1>{esc(L["cat_h1"].format(cat=name))}</h1>'
                        f'<p class="gx-lead">{esc(L["cat_intro"].format(cat=name, n=n))}</p>'
                        f'<ul class="gx-entries">{"".join(items)}</ul>' + _foot(L, GL, updated, lang)),
    ]
    ld = [{"@context": "https://schema.org", "@type": "DefinedTermSet", "name": L["cat_h1"].format(cat=name),
           "description": desc, "url": layout.url(path), "inLanguage": lang,
           "hasDefinedTerm": [{"@type": "DefinedTerm", "name": side(e, lang)["term"], "url": layout.url(term_href(e, lang))}
                              for e in entries]},
          layout.breadcrumb_ld(crumbs)]
    h = _head(L, title, desc, path, ld, cat_path(cat, L["lang_other_code"]))
    return _doc(L, h, body, cat_path(cat, L["lang_other_code"]))


# ---- hub ----
def _initial(term: str, lang: str) -> str:
    return names.latin_initial(term) if lang == "en" else names.leading_initial(term)


def _initial_order(lang: str) -> list[str]:
    return names.LATIN_INITIALS + [names.OTHER_INITIAL] if lang == "en" else names.leading_initial_order()


def _all_terms(entries: list[dict], L: dict, lang: str) -> str:
    """가나다 / A-Z index of every term page, so each one is a single click from the hub: a sticky first-letter bar
    (jump links) over per-letter multi-column lists (no boxes). hub_filter.js hides non-matching items and empty letters."""
    groups: dict[str, list[dict]] = {}
    for e in sort_entries([x for x in entries if has_page(x)], lang):
        groups.setdefault(_initial(side(e, lang)["term"], lang), []).append(e)
    order = [i for i in _initial_order(lang) if i in groups]
    label = lambda i: L["other_initial"] if i == names.OTHER_INITIAL else i
    bar = "".join(f'<a href="#i-{i}">{esc(label(i))}</a>' for i in order)
    blocks = "".join(
        f'<div class="ini gx-ini"><h3 id="i-{i}">{esc(label(i))} <span class="sub">{len(groups[i])}</span></h3><ul class="gx-cols">'
        + "".join(f'<li><a href="{term_path(e["key"], lang)}">{esc(side(e, lang)["term"])}</a></li>' for e in groups[i])
        + "</ul></div>" for i in order)
    return (f'<h2 id="all">{esc(L["hub_all"])}</h2>'
            f'<p class="note">{esc(L["hub_all_intro"].format(n=sum(len(g) for g in groups.values())))} {esc(L["hub_all_hint"])}</p>'
            f'<nav class="jump gx-inibar" aria-label="{esc(L["hub_initials"])}">{bar}</nav>'
            f'<div id="hub-initials">{blocks}</div><script>{hub.FILTER_JS}</script>')


def _picks(by_key: dict, L: dict, lang: str) -> str:
    """'자주 찾는 용어' as a text link row."""
    es = [by_key[k] for k in config.GLOSSARY_HUB_PICKS if k in by_key and has_page(by_key[k])]
    if not es:
        return ""
    return (f'<h2 id="picks">{esc(L["hub_picks"])}</h2>'
            + sheet_kit.link_row([(side(e, lang)["term"], term_path(e["key"], lang)) for e in es]))


def _cat_list(data: dict, by_cat: dict, L: dict, GL: dict, lang: str) -> str:
    """Category list, 2-3 columns of 'name + count' (count = all terms in the category, as in the app)."""
    items = "".join(f'<li><a href="{cat_path(cat, lang)}">{esc(GL["cats"].get(cat, cat))}</a>'
                    f'<span class="n">{len(by_cat[cat]):,}</span></li>' for cat in data["cat_order"] if by_cat[cat])
    return (f'<h2 id="cats">{esc(L["hub_by_cat"])}</h2><ul class="gx-cats">{items}</ul>'
            f'<p class="note">{esc(L["hub_cat_note"])}</p>')


def hub_page(data: dict, by_cat: dict, by_key: dict, lang: str, updated: str) -> str:
    """Hub (design standard v1, 5.5): one sheet with title, labelled counts and the term filter, frequently looked-up
    terms (text link row), category list (name + count), then the full 가나다/A-Z index (sticky letter bar + lists)."""
    L, GL = glossary_labels.get(lang), data["labels"][lang]
    n = len(data["entries"])
    path = hub_path(lang)
    title = layout.fit([L["hub_title"].format(n=f"{n:,}")], config.TITLE_MAX)
    desc = layout.fit([L["hub_desc"].format(n=f"{n:,}")], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], path)]
    filt = (f'<div class="filter" id="hub-filter-box" hidden><label for="hub-filter">{esc(L["hub_filter"])}</label>'
            f'<input id="hub-filter" type="search" placeholder="{esc(L["hub_filter_ph"])}" autocomplete="off"></div>')
    pages = sum(has_page(e) for e in data["entries"])
    body = [
        _top(layout.crumbs([(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], None)]),
             urls.with_lang(config.APP_PATH + "?view=" + config.GLOSSARY_VIEW, lang), L["open_app"]),
        sheet_kit.sheet(
            f'<h1>{esc(L["hub_h1"])}</h1><p class="gx-lead">{esc(GL["sub"])}</p>'
            f'<p class="gx-counts">{esc(L["hub_counts"].format(pages=f"{pages:,}", n=f"{n:,}"))}</p>{filt}'
            + sheet_kit.sec(_picks(by_key, L, lang))
            + sheet_kit.sec(_cat_list(data, by_cat, L, GL, lang))
            + sheet_kit.sec(_all_terms(data["entries"], L, lang))
            + _foot(L, GL, updated, lang)),
    ]
    ld = [{"@context": "https://schema.org", **_set_ld(L, lang), "description": desc, "inLanguage": lang},
          layout.breadcrumb_ld(crumbs)]
    h = _head(L, title, desc, path, ld, hub_path(L["lang_other_code"]))
    return _doc(L, h, body, hub_path(L["lang_other_code"]), narrow=False)


# ---- build ----
def build(data: dict, updated: str, calc_keys: dict | None = None,
          calc_data: dict | None = None, kosha: dict | None = None) -> tuple[list[tuple[str, str]], list[tuple]]:
    """Returns ([(path, html)], sitemap entries with ko/en alternates). calc_keys: lang -> calculator keys that have a
    static page (calc_pages.calc_keys); a term's calculator row links there instead of the SPA. calc_data: the
    calculator export (calc_pages.load); term pages show the formulas of the calculators that use the term.
    kosha: term key -> KOSHA Guides (kosha_guides.load); None or {} = no "관련 KOSHA 기술지침" section."""
    entries = data["entries"]
    by_key = {e["key"]: e for e in entries}
    by_cat = {lang: {c: sort_entries([e for e in entries if e["cat"] == c], lang) for c in data["cat_order"]} for lang in ("ko", "en")}
    dup = {lang: Counter(side(e, lang)["term"].lower() for e in entries if has_page(e)) for lang in ("ko", "en")}
    calcs = {lang: {c["key"]: c for c in (calc_data or {}).get(lang, {}).get("calcs", [])} for lang in ("ko", "en")}
    by_term: dict = {lang: {} for lang in ("ko", "en")}
    for lang in ("ko", "en"):
        for c in calcs[lang].values():
            for t in c.get("terms") or []:
                by_term[lang].setdefault(t, []).append(c["key"])
    ctx = {"by_key": by_key, "by_cat": by_cat, "dup_names": dup, "calc_keys": calc_keys or {}, "calcs": calcs,
           "calc_by_term": by_term, "kosha": kosha or {}}
    pages, sm = [], []

    def add(ko_path, en_path, make):
        alts = layout.alternates(ko_path, en_path)
        for lang, p in (("ko", ko_path), ("en", en_path)):
            pages.append((p, make(lang)))
            sm.append((p, updated, alts))

    add(hub_path("ko"), hub_path("en"), lambda lang: hub_page(data, by_cat[lang], by_key, lang, updated))
    for c in data["cat_order"]:
        if by_cat["ko"][c]:
            add(cat_path(c, "ko"), cat_path(c, "en"), lambda lang, c=c: cat_page(c, by_cat[lang][c], data, lang, updated))
    for e in entries:
        if has_page(e):
            add(term_path(e["key"], "ko"), term_path(e["key"], "en"), lambda lang, e=e: term_page(e, data, ctx, lang, updated))
    return pages, sm


def counts(data: dict) -> dict:
    return {"terms": len(data["entries"]), "term_pages": sum(has_page(e) for e in data["entries"]),
            "categories": len(data["cat_order"])}


if __name__ == "__main__":
    print(counts(load(export())), os.path.isfile(config.GLOSSARY_EXPORT_JSON))
