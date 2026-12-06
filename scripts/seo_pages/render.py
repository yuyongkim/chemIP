"""Substance page template: facts (facts.build) + labels -> one static HTML document. Korean default, English optional.

Each section's <h2> carries data-count so validators can compare the rendered numbers with the live API.

2026-12-06 design standard (design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.4-4.7): one reading surface (<div class="sp">) holding the
head block (render_hero.py), the table of contents and the sections; sections are title + 1px rule (components.section), not
cards, in the order hazards -> Korean lists -> permits -> import/export duties -> foreign lists -> trade controls -> HS ->
structure -> incidents -> related -> sources. Sections with a fixed source end with a source line (labels.SECTION_SOURCES).
"""
from __future__ import annotations

import components
import config
import labels
import layout
import localize
import render_hero
import structure
import urls
from layout import esc


def _L(lang: str) -> dict:
    return labels.EN if lang == "en" else labels.KO


def _counts(f: dict) -> dict:
    c = f["counts"]
    return {"laws": c["kr_laws"], "kr": c["kr_lists"], "permits": c["permits"], "oblig": c["obligations"],
            "juris": c["foreign_juris"], "foreign": c["foreign_lists"]}


def _clauses(f: dict, L: dict, with_oblig: bool = True) -> str:
    """Non-zero count phrases only, e.g. '국내 13개 법령 28개 목록, 인허가·신고 25건'."""
    n = _counts(f)
    parts = [("cl_kr", n["kr"]), ("cl_permits", n["permits"]), ("cl_oblig", n["oblig"] if with_oblig else 0),
             ("cl_foreign", n["foreign"])]
    return L["cl_join"].join(L[key].format(**n) for key, v in parts if v)


def title(f: dict, lang: str = "ko") -> str:
    L = _L(lang)
    sfx = "" if f["has_msds"] else "_nomsds"
    name = f["name_ko"] if lang == "ko" else (f["name_en"] or f["name_ko"])
    en = f["name_en"] if lang == "ko" and f["name_en"] and f["name_en"].lower() != name.lower() else ""
    keys = ("title", "title_noen", "title_short") if en else ("title_noen", "title_short")
    for key in keys:
        t = L[key + sfx].format(name=name, en=en, cas=f["cas"])
        if len(t) <= config.TITLE_MAX:
            return t
    t = layout.fit_name(L["title_short" + sfx], name, config.TITLE_MAX, cas=f["cas"])
    return t if len(t) <= config.TITLE_MAX else L["title_min" + sfx].format(cas=f["cas"])


def title_full(f: dict, lang: str = "ko") -> str:
    """The page title with the whole name (never shortened): JSON-LD `name`, which has no length limit."""
    L = _L(lang)
    sfx = "" if f["has_msds"] else "_nomsds"
    name = f["name_ko"] if lang == "ko" else (f["name_en"] or f["name_ko"])
    en = f["name_en"] if lang == "ko" and f["name_en"] and f["name_en"].lower() != name.lower() else ""
    return L[("title" if en else "title_noen") + sfx].format(name=name, en=en, cas=f["cas"])


def app_link(f: dict, lang: str = "ko") -> tuple[str, str]:
    """(href, label key): the SPA substance view for KOSHA substances, the SPA search by CAS otherwise."""
    if f["chem_id"]:
        return urls.with_lang(config.app_link(f["chem_id"]), lang), "cta"
    return urls.with_lang(config.app_search_link(f["cas"]), lang), "cta_search"


def description(f: dict, lang: str = "ko") -> str:
    L = _L(lang)
    name = f["name_ko"] if lang == "ko" else (f["name_en"] or f["name_ko"])
    hz = f["hazards"]
    clauses = _clauses(f, L, with_oblig=False)
    base = (L["desc"].format(name="{name}", cas=f["cas"], clauses=clauses) if clauses
            else L["desc_none"].format(name="{name}", cas=f["cas"]))
    extras = []
    if hz["signal_word"]:
        extras.append(L["desc_msds"].format(signal=hz["signal_word"], h=len(hz["h_statements"])))
    if f["hs"]:
        extras.append(L["desc_hs"].format(hs6=f["hs"][0]["hs6"]))
    # drop extras from the end until it fits, then shorten the name if still needed
    for n in range(len(extras), -1, -1):
        tpl = base + "".join(extras[:n])
        if len(tpl.format(name=name)) <= config.DESC_MAX:
            return tpl.format(name=name)
    return layout.fit_name(base, name, config.DESC_MAX)


def _summary(f: dict, L: dict, name: str) -> str:
    clauses = _clauses(f, L)
    text = (L["summary"].format(name=name, cas=f["cas"], clauses=clauses) if clauses
            else L["summary_none"].format(name=name, cas=f["cas"]))
    if f["counts"]["controlled"]:
        text += L["summary_ctl"].format(n=f["counts"]["controlled"])
    hz = f["hazards"]
    if hz["signal_word"]:
        text += L["summary_msds"].format(signal=hz["signal_word"], h=len(hz["h_statements"]))
    return f'<p class="lead" id="summary">{esc(text)}</p>'


def _srcline(f: dict, L: dict, lang: str, ids: tuple[str, ...]) -> str:
    """'출처: KOSHA MSDS ↗ · 국가법령정보센터 ↗ · 자료 기준일 …' for the given labels.SOURCES ids."""
    by_id = {s.get("id"): s for s in labels.SOURCES}
    links = [(by_id[i]["short"][lang], by_id[i]["url"]) for i in ids if i in by_id]
    date = L["data_date"].format(date=f["lastmod"]) if f["lastmod"] else ""
    return components.srcline(L["src"], links, date)


def _section_src(f: dict, L: dict, lang: str, key: str) -> str:
    ids = labels.SECTION_SOURCES.get(key, ())
    if key == "kr" and not (f["ncis_categories"] or f["ncis_inventory"]):
        ids = tuple(i for i in ids if i != "ncis")  # name NCIS only when its data is on the page
    return _srcline(f, L, lang, ids)


def _h2(sid: str, text: str, count: int | None = None, sub: str = "") -> str:
    dc = f' data-count="{count}"' if count is not None else ""
    s = f' <span class="sub">{esc(sub)}</span>' if sub else ""
    return f'<h2 id="{sid}"{dc}>{esc(text)}{s}</h2>'


def _structure(f: dict, L: dict, name: str) -> str:
    """Drawn structure (file /struct/<CAS>.svg), SMILES, InChIKey and a link into the SPA structure search."""
    s = f.get("structure")
    if not s:
        return ""
    rows = f'<dt>SMILES</dt><dd class="mono" id="smiles">{esc(s["smiles"])}</dd>'
    if s["inchikey"]:
        rows += f'<dt>InChIKey</dt><dd class="mono" id="inchikey">{esc(s["inchikey"])}</dd>'
    find = (f'<a class="srclink" href="{esc(urls.with_lang(config.app_struct_link(s["smiles"]), f["_lang"]))}" rel="nofollow" '
            f'title="{esc(L["struct_find_note"])}">{esc(L["struct_find"])}</a>')
    return (_h2("structure", L["sec_struct"])
            + f'<div class="struct"><img src="{structure.svg_path(f["cas"])}" width="240" height="200" '
            f'alt="{esc(L["struct_alt"].format(name=name))}" loading="lazy">'
            f'<div class="struct-ids"><dl>{rows}</dl><p>{find}</p></div></div>'
            f'<p class="sp-src">{esc(L["struct_note"])}</p>')


def _msds(f: dict, L: dict, lang: str) -> str:
    hz = f["hazards"]
    out = [_h2("msds", L["sec_msds"], len(hz["h_statements"]), L["msds_src"])]
    if not f["has_msds"]:
        return "".join(out) + f'<p class="note" id="msds-absent">{esc(L["msds_absent"].format(cas=f["cas"]))}</p>'
    if hz["signal_word"]:
        kind = labels.SIGNAL_KIND.get(hz["signal_word"], "")
        out.append(f'<p>{esc(L["signal"])}: <span class="sig {kind}">{esc(hz["signal_word"])}</span></p>')
    if hz["pictograms"]:
        idx = 1 if lang == "en" else 0
        tiles = "".join(f'<li><img src="{config.GHS_PICTOGRAM.format(code=p)}" width="40" height="40" alt="" loading="lazy">'
                        f'<span><span class="mono">{p}</span> {esc(labels.PICTOGRAMS.get(p, ("", ""))[idx])}</span></li>'
                        for p in hz["pictograms"])
        out.append(f'<h3>{esc(L["pictograms"])}</h3><ul class="picto" id="pictograms">{tiles}</ul>')
    if hz["h_statements"]:
        items = "".join(f'<li><span class="mono">{esc(h["code"])}</span><span>{esc(h["text"])}</span></li>'
                        for h in hz["h_statements"])
        out.append(f'<h3>{esc(L["h_statements"])}</h3><ul class="hlist" id="h-statements">{items}</ul>')
    else:
        out.append(f'<p class="note">{esc(L["msds_none"])}</p>')
    if hz["classes"]:
        out.append(f'<h3>{esc(L["hazard_classes"])}</h3><ul class="chips">'
                   + "".join(f"<li>{esc(c)}</li>" for c in hz["classes"]) + "</ul>")
    out.append(_section_src(f, L, lang, "msds"))
    return "".join(out)


def _incident_cases(f: dict) -> dict | None:
    """This page language's incident block {total, items} (incidents.load), or None."""
    return (f.get("incidents") or {}).get(f["_lang"])


def _incident_item(c: dict, L: dict, lang: str) -> str:
    """One case: title (linked to the record when it has its own URL), date · place · source, summary, causes."""
    title = esc(c["title"])
    if c["url"]:
        title = f'<a href="{esc(c["url"])}" rel="nofollow noopener">{title}</a>'
    date = ""
    if c["date"]:
        date = (f'{esc(L["inc_reported"])} ' if c["date_kind"] == "report" else "") + f'<span class="mono">{esc(c["date"])}</span>'
    src = labels.INCIDENT_SOURCES.get(c["source"], {}).get("short", {}).get(lang, c["source"])
    body = f'<span class="r-sub">{" · ".join(x for x in (date, esc(c["place"]), esc(src)) if x)}</span>'
    if c["summary"]:
        body += f'<span class="r-sub inc-sum">{esc(c["summary"])}</span>'
    if c["causes"]:
        body += f'<span class="r-sub">{esc(L["inc_causes"])}: {esc("; ".join(c["causes"]))}</span>'
    return f'<li data-incident="{esc(c["id"])}"><span class="r-main"><strong>{title}</strong>{body}</span></li>'


def _incident_credits(sources: list[str], homepages: dict, lang: str) -> str:
    """'name (licence[, changes])' per source on the list, name linked to the source, licence to its licence text."""
    out = []
    for s in sources:
        lab = labels.INCIDENT_SOURCES.get(s)
        if not lab:
            continue
        name = esc(lab["credit"][lang])
        if homepages.get(s):
            name = f'<a href="{esc(homepages[s])}" rel="nofollow noopener">{name}</a>'
        lic = esc(lab["licence"][lang])
        if config.INCIDENT_LICENCE_URL.get(s):
            lic = f'<a href="{esc(config.INCIDENT_LICENCE_URL[s])}" rel="license nofollow noopener">{lic}</a>'
        changes = f', {esc(lab["changes"][lang])}' if lab.get("changes") else ""
        out.append(f"{name} ({lic}{changes})")
    return " · ".join(out)


def _incidents(f: dict, L: dict, lang: str) -> str:
    """Related accident cases (incidents.py): only when this language has a case to show."""
    inc = _incident_cases(f)
    if not inc:
        return ""
    shown, total = len(inc["items"]), inc["total"]
    sub = (L["inc_count_part"] if total > shown else L["inc_count"]).format(total=total, shown=shown)
    items = "".join(_incident_item(c, L, lang) for c in inc["items"])
    used = sorted({c["source"] for c in inc["items"]})
    out = [_h2("incidents", L["sec_incidents"], total, sub), f'<ul class="rows incidents">{items}</ul>',
           f'<p class="sp-src">{esc(L["inc_sources"])}: {_incident_credits(used, f["incidents"].get("sources", {}), lang)}</p>',
           f'<p class="note">{esc(L["inc_order"])} {esc(L["inc_note"])}</p>']
    ko_total = (f["incidents"].get("ko") or {}).get("total", 0)
    if lang == "en" and ko_total > total and L["inc_en_only"]:
        out.append(f'<p class="note">{esc(L["inc_en_only"])}</p>')
    return "".join(out)


def _group(title_html: str, rows: str, attrs: str = "") -> str:
    """One titled block of rows (a law, a jurisdiction)."""
    return f'<div class="grp"><h3{attrs}>{title_html}</h3><ul class="rows">{rows}</ul></div>'


def _tags(values: list[str], names: dict) -> str:
    return "".join(f'<span class="tag">{esc(names.get(d, d))}</span>' for d in values)


def _kr(f: dict, L: dict, list_pages: set[str], lang: str) -> str:
    c = f["counts"]
    out = [_h2("kr", L["sec_kr"], c["kr_lists"], L["kr_count"].format(laws=c["kr_laws"], lists=c["kr_lists"]))]
    for g in f["kr_groups"]:
        items = []
        for x in g["lists"]:
            name = esc(x["title"])
            if x["list_id"] in list_pages:
                name = f'<a href="{urls.list_path(x["list_id"], lang)}">{name}</a>'
            amended = (f'<span class="date">{esc(L["amended"])} <span class="mono">{esc(x["amended_on"])}</span></span>'
                       if x["amended_on"] else "")
            src = (f'<a class="srclink" href="{esc(x["source_url"])}" rel="nofollow noopener">{esc(L["list_source"])}</a>'
                   if x["source_url"] else "")
            meta = f'<span class="r-meta">{amended}{src}</span>' if amended or src else ""
            items.append(f'<li data-list="{esc(x["list_id"])}"><span class="r-main">{name}</span>{meta}</li>')
        out.append(_group(esc(g["law"]), "".join(items)))
    if f["ncis_categories"]:
        out.append(f'<h3>{esc(L["ncis"])}</h3><ul class="chips" id="ncis">'
                   + "".join(f"<li>{esc(x)}</li>" for x in f["ncis_categories"]) + "</ul>")
    if f["ncis_inventory"]:
        out.append(f'<p class="note">{esc(L["ncis_inventory"])}: {esc(", ".join(f["ncis_inventory"]))}</p>')
    out.append(_section_src(f, L, lang, "kr"))
    return "".join(out)


def _permits(f: dict, L: dict, lang: str) -> str:
    if not f["permits"]:
        return ""
    rows = "".join(
        f'<li data-permit="{esc(p["permit_id"])}"><span class="r-main"><strong>{esc(p["name"])}</strong>'
        + components.badge(p["kind"], accent=True)
        + f'<span class="r-sub">{esc(p["law"])} · {esc(p["legal_basis"])}'
        + (f' · {esc(p["authority"])}' if p["authority"] else "") + "</span></span></li>"
        for p in f["permits"])
    return (_h2("permits", L["sec_permits"], len(f["permits"])) + f'<ul class="rows">{rows}</ul>'
            + f'<p class="note">{esc(L["permits_note"])}</p>' + _section_src(f, L, lang, "permits"))


def _obligations(f: dict, L: dict, lang: str) -> str:
    out = [_h2("obligations", L["sec_oblig"], len(f["obligations"]))]
    if f["obligations"]:
        dirs = labels.KR_DIRECTION[lang]
        items = "".join(
            f'<li data-rule="{esc(o["rule_id"])}"><span class="r-main">{_tags([o["direction"]], dirs)} '
            f'{esc(o["obligation"])}<span class="r-sub">{esc(o["legal_basis"])}'
            + (f' · {esc(o["agency"])}' if o["agency"] else "")
            + (f' · {esc(L["customs"])}' if o["customs"] else "") + "</span></span></li>"
            for o in f["obligations"])
        out.append(f'<ul class="rows">{items}</ul>')
    else:
        out.append(f'<p class="note">{esc(L["oblig_none"])}</p>')
    if f["obligations_generic"]:
        gen = "; ".join(o["obligation"].split("(")[0].split(".")[0].strip() for o in f["obligations_generic"])
        out.append(f'<p class="note">{esc(L["oblig_generic"].format(items=gen))}</p>')
    if f["obligations"] or f["obligations_generic"]:
        out.append(_section_src(f, L, lang, "obligations"))
    return "".join(out)


def _controlled(f: dict, L: dict, lang: str) -> str:
    out = [_h2("controlled", L["sec_controlled"], len(f["controlled"]))]
    if not f["controlled"]:
        return "".join(out) + f'<p class="note">{esc(L["controlled_none"])}</p>'
    dirs = labels.KR_DIRECTION[lang]
    items = "".join(
        f'<li data-list="{esc(x["list_id"])}"><span class="r-main">{esc(x["title"])}'
        + (f'<span class="r-sub">{esc(x["kr_obligation"])}</span>' if isinstance(x["kr_obligation"], str) and x["kr_obligation"] else "")
        + f'</span><span class="r-meta">{_tags(x["directions"], dirs)}</span></li>' for x in f["controlled"])
    return "".join(out) + f'<ul class="rows">{items}</ul>'


def _intl(f: dict, L: dict, lang: str) -> str:
    c = f["counts"]
    out = [_h2("intl", L["sec_intl"], c["foreign_lists"], L["intl_count"].format(juris=c["foreign_juris"], lists=c["foreign_lists"]))]
    dirs = labels.INTL_DIRECTION[lang]
    inventories = []
    for g in f["intl_groups"]:
        regs = [x for x in g["lists"] if not x["inventory"]]
        inventories += [(g, x) for x in g["lists"] if x["inventory"]]
        if not regs:
            continue
        name = g["en"] if lang == "en" else f'{g["ko"]} · {g["en"]}'
        items = "".join(
            f'<li data-list="{esc(x["list_id"])}"><span class="r-main">'
            + (f'<a href="{esc(x["source_url"])}" rel="nofollow noopener">{esc(x["title"])}</a>' if x["source_url"] else esc(x["title"]))
            + f'</span><span class="r-meta">{_tags(x["directions"], dirs)}</span></li>' for x in regs)
        out.append(_group(f'<span class="jc">{esc(g["code"])}</span>{esc(name)}', items, f' data-jur="{esc(g["code"])}"'))
    if not c["foreign_lists"]:
        out.append(f'<p class="note">{esc(L["intl_none"])}</p>')
    if inventories:
        inv = ", ".join(f'{(g["en"] if lang == "en" else g["ko"])} {x["list_id"].split("_", 1)[1].replace("_", " ")}' for g, x in inventories)
        out.append(f'<p class="note" id="inventories">{esc(L["inventories"])}: {esc(inv)}</p>')
    return "".join(out)


def _hs(f: dict, L: dict, lang: str) -> str:
    out = [_h2("hs", L["sec_hs"], len(f["hs"]))]
    if not f["hs"]:
        return "".join(out) + f'<p class="note">{esc(L["hs_none"])}</p>'
    pick = (lambda h: h["title_en"] or h["title_ko"]) if lang == "en" else (lambda h: h["title_ko"] or h["title_en"])
    items = "".join(f'<li><span class="r-main"><span class="mono">{esc(h["hs6"])}</span> {esc(pick(h))}'
                    + (f' <span class="sub">({esc(h["description"])})</span>' if h["description"] else "") + "</span></li>"
                    for h in f["hs"])
    return ("".join(out) + f'<ul class="rows hs">{items}</ul><p class="note">{esc(L["hs_note"])}</p>'
            + _section_src(f, L, lang, "hs"))


def _related(rel: list[dict], L: dict, lang: str) -> str:
    if not rel:
        return ""
    items = "".join(f'<li><a href="{urls.cas_path(r["cas"], lang)}">{esc(r["name_ko"] if lang == "ko" else (r["name_en"] or r["name_ko"]))}</a>'
                    f' <span class="sub mono">{esc(r["cas"])}</span></li>' for r in rel)
    return _h2("related", L["sec_related"]) + f'<ul class="relgrid">{items}</ul>'


def _sources(f: dict, L: dict, lang: str, updated: str) -> str:
    """Quiet block at the end of the content: sources, data date, disclaimer, update date."""
    items = "".join(f'<li><a href="{esc(s["url"])}" rel="nofollow noopener">{esc(s[lang])}</a></li>' for s in labels.SOURCES)
    return ('<section class="sec sp-sources">' + _h2("sources", L["sec_sources"]) + f'<ul>{items}</ul>'
            + (f'<p class="note">{esc(L["data_date"].format(date=f["lastmod"]))}</p>' if f["lastmod"] else "")
            + f'<footer class="pagefoot"><p>{esc(L["disclaimer"])}</p><p>{esc(L["updated"].format(date=updated))} · '
            f'<a href="{urls.app_path(lang)}">ChemIP</a> · <a href="{urls.hub_path(lang)}">{esc(L["crumb_hub"])}</a></p></footer>'
            "</section>")


def _toc(f: dict, L: dict, related: list[dict]) -> str:
    """Section anchors in page order (only sections that are rendered), with their counts."""
    c = f["counts"]
    items = [("msds", L["toc_msds"], len(f["hazards"]["h_statements"]) if f["has_msds"] else None),
             ("kr", L["toc_kr"], c["kr_lists"])]
    if f["permits"]:
        items.append(("permits", L["toc_permits"], len(f["permits"])))
    items += [("obligations", L["toc_oblig"], len(f["obligations"])), ("intl", L["toc_intl"], c["foreign_lists"]),
              ("controlled", L["toc_controlled"], len(f["controlled"])), ("hs", L["toc_hs"], len(f["hs"]))]
    if f.get("structure"):
        items.append(("structure", L["toc_struct"], None))
    if _incident_cases(f):
        items.append(("incidents", L["toc_incidents"], _incident_cases(f)["total"]))
    if related:
        items.append(("related", L["toc_related"], None))
    items.append(("sources", L["toc_sources"], None))
    return components.toc(items, L["toc_title"], L["toc_label"], sheet=True)


def _ld(f: dict, L: dict, lang: str, desc: str, path: str, crumbs: list[tuple[str, str]]) -> list[dict]:
    page_title = title_full(f, lang)  # untruncated: the visible <title> is length-fitted, structured data is not
    name = f["name_ko"] if lang == "ko" else (f["name_en"] or f["name_ko"])
    alt = [x for x in [f["name_en"] if lang == "ko" else f["name_ko"], *f["alt_names"]] if x and x != name]
    about = {"@type": "ChemicalSubstance", "name": name,
             "identifier": {"@type": "PropertyValue", "propertyID": "CAS", "value": f["cas"]}}
    if alt:
        about["alternateName"] = alt
    page = {"@context": "https://schema.org", "@type": "WebPage", "name": page_title, "description": desc,
            "url": layout.url(path), "inLanguage": lang, "about": about,
            "isPartOf": {"@type": "WebSite", "name": config.SITE_NAME, "url": layout.url(config.APP_PATH)}}
    if f["lastmod"]:
        page["dateModified"] = f["lastmod"]
    if f.get("structure"):
        page["image"] = layout.url(structure.svg_path(f["cas"]))
    return [page, layout.breadcrumb_ld(crumbs)]


def page(f: dict, *, lang: str, indexable: bool, related: list[dict], list_pages: set[str], updated: str,
         has_en: bool) -> str:
    L = _L(lang)
    if lang == "en":
        f = localize.to_en(f)
    path = urls.cas_path(f["cas"], lang)
    name = f["name_ko"] if lang == "ko" else (f["name_en"] or f["name_ko"])
    t, d = title(f, lang), description(f, lang)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_hub"], urls.hub_path(lang)), (name, path)]
    alternates = layout.alternates(urls.cas_path(f["cas"], "ko"), urls.cas_path(f["cas"], "en")) if has_en else None
    head = layout.head(lang=L["lang"], locale=L["locale"], title=t, description=d, path=path,
                       robots="index,follow" if indexable else "noindex,follow",
                       ld=_ld(f, L, lang, d, path, crumbs), alternates=alternates)
    other = f["name_en"] if lang == "ko" else (f["name_ko"] if f["name_en"] else "")
    href, cta = app_link(f, lang)
    switch = (layout.lang_switch(L["lang_other"], L["lang_other_code"], urls.cas_path(f["cas"], L["lang_other_code"]))
              if has_en else "")
    f = {**f, "_lang": lang}
    # design standard 4.7 order: hazards, Korean regulation (lists -> permits -> duties), foreign, trade controls + HS,
    # structure and identifiers, incidents, related, sources
    sections = [_msds(f, L, lang), _kr(f, L, list_pages, lang), _permits(f, L, lang), _obligations(f, L, lang),
                _intl(f, L, lang), _controlled(f, L, lang), _hs(f, L, lang), _structure(f, L, name), _incidents(f, L, lang),
                _related(related, L, lang)]
    content = "".join(components.section(s) for s in sections) + _sources(f, L, lang, updated)
    summary_src = _srcline(f, L, lang, ("kosha", "law") if f["has_msds"] else ("law",))
    head_html = render_hero.hero(f, L, lang, name=name, other=other, summary_html=_summary(f, L, name), href=href,
                                 cta_key=cta, source_html=summary_src)
    body = [
        layout.crumbs([(a, b) for a, b in crumbs[:-1]] + [(crumbs[-1][0], None)]),
        f'<div class="sp">{head_html}<div class="cols">{_toc(f, L, related)}<div class="content">{content}</div></div></div>',
    ]
    return layout.document(lang=L["lang"], head_html=head, body_html="".join(body), switch_html=switch)
