"""Static calculator pages, Korean and English: hub /calc/ and one page per calculator /calc/<slug>/
(English under /en/calc/; urls.calc_path / calc_hub_path).

Why static: every calculator lives at /?view=calc&calc=<key>, whose canonical is the SPA root, so Google sees one page.
The data is the SPA's own: calc_export.cjs runs the calculator definitions (calc_registry.jsx) and writes JSON; nothing is
copied. A calculator missing from one language in the export gets no page in that language (and no hreflang pair).
Strings of the page shell: calc_tools_labels; shared shell: catalog_kit; reading sheet: sheet_kit.

Look (design standard v1, design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.4-4.10, 5.7): one reading sheet per page with flat
sections in the calculator order description -> inputs -> results -> formula (numbered, mono) -> notes -> references,
the group as a plain label, one primary button with its note beside it (not inside), text link rows for related pages.
Hub: a counts line instead of stat tiles, a text link row of groups, hairline lists per group.
"""
from __future__ import annotations

import json
import re
import subprocess

import calc_tools_labels
import catalog_kit
import components
import config
import glossary_pages
import hub
import layout
import sheet_kit
import urls
from layout import esc

SENTENCE_END = re.compile(r"(?<=[.!?])\s+")


# ---- data ----
def export() -> tuple[str, dict]:
    """Run the SPA exporter (node); returns (JSON path, its one-line report)."""
    res = subprocess.run(["node", config.CALC_EXPORT_JS, config.CALC_EXPORT_JSON], check=True,
                         capture_output=True, text=True, encoding="utf-8")
    return config.CALC_EXPORT_JSON, json.loads(res.stdout.strip().splitlines()[-1])


def load(path: str) -> dict:
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def app_href(c: dict, lang: str) -> str:
    """The SPA calculator with this page's example defaults (calc_link.jsx format) in the page language."""
    return urls.with_lang(config.app_calc_link(c["href"]), lang)


# ---- context (pure) ----
def context(data: dict, gl_data: dict, tools_by_calc: dict[str, list[tuple[str, str]]]) -> dict:
    """by_key / by_group per language, both-language keys, glossary term links per language, tools per calculator."""
    ctx = {"both": {c["key"] for c in data["ko"]["calcs"]} & {c["key"] for c in data["en"]["calcs"]},
           "tools": tools_by_calc, "by_key": {}, "by_group": {}, "terms": {}, "term_of_calc": {}}
    for lang in ("ko", "en"):
        calcs = data[lang]["calcs"]
        ctx["by_key"][lang] = {c["key"]: c for c in calcs}
        ctx["by_group"][lang] = {g: [c for c in calcs if c["group"] == g] for g in data["group_order"]}
        ctx["terms"][lang] = {e["key"]: (glossary_pages.side(e, lang)["term"], glossary_pages.term_path(e["key"], lang))
                              for e in gl_data["entries"] if glossary_pages.has_page(e)}
    rev: dict[str, list[str]] = {}
    for e in gl_data["entries"]:
        if e.get("calc") and glossary_pages.has_page(e):
            rev.setdefault(e["calc"], []).append(e["key"])
    ctx["term_of_calc"] = rev
    return ctx


def term_links(c: dict, ctx: dict, lang: str) -> list[tuple[str, str]]:
    """Glossary pages of the terms this calculator uses (its term keys first, then terms that name it)."""
    keys = list(dict.fromkeys(c["terms"] + ctx["term_of_calc"].get(c["key"], [])))
    have = ctx["terms"][lang]
    return [have[k] for k in keys if k in have][: config.CALC_TERM_LINKS]


def same_group(c: dict, ctx: dict, lang: str) -> list[tuple[str, str]]:
    others = [x for x in ctx["by_group"][lang][c["group"]] if x["key"] != c["key"]]
    return [(x["title"], urls.calc_path(x["key"], lang)) for x in others][: config.CALC_SAME_GROUP_LINKS]


def page_langs(key: str, ctx: dict) -> tuple[str, ...]:
    return tuple(lang for lang in ("ko", "en") if key in ctx["by_key"][lang])


# ---- title / description (pure) ----
def title(c: dict, L: dict) -> str:
    cands = [L["calc_title"].format(title=c["title"]), L["calc_title_short"].format(title=c["title"]),
             L["calc_title_min"].format(title=c["title"])]
    t = layout.fit(cands[:2], config.TITLE_MAX)
    if len(t) <= config.TITLE_MAX and not t.endswith("…"):
        return t
    if len(cands[2]) <= config.TITLE_MAX:
        return cands[2]
    return layout.fit_name(L["calc_title_min"].replace("{title}", "{name}"), c["title"], config.TITLE_MAX)


def description(summary: str, tail: str) -> str:
    first = SENTENCE_END.split(summary.strip(), 1)[0]
    return layout.fit([summary + tail, summary, first + tail, first], config.DESC_MAX)


# ---- calculator page ----
def _num(v) -> str:
    return "" if v is None else str(v)


def _input_row(i: dict, L: dict) -> str:
    if not i["label"]:
        return ""
    tags = []
    if not i["shown"]:
        tags.append(L["conditional"])
    if i.get("optional"):
        tags.append(L["optional"])
    head = (esc(i["label"]) + "".join(f' {components.badge(t)}' for t in tags)
            + (f'<span class="r-sub">{esc(i["hint"])}</span>' if i["hint"] else ""))
    if i["type"] == "choice":
        opts = "".join(f'<li>{esc(o["label"])}' + (f' {components.badge(L["default_choice"], accent=True)}' if o["default"] else "")
                       + "</li>" for o in i["choices"] if o["label"])
        return f'<tr><th scope="row">{head}</th><td>—</td><td><ul class="opts">{opts}</ul></td></tr>'
    if i["type"] == "table":
        cols = ", ".join(esc(x["label"]) + (f' <span class="mono">({esc(x["unit"])})</span>' if x["unit"] and x["unit"] != "—" else "")
                         for x in i["columns"] if x["label"])
        return (f'<tr><th scope="row">{head}</th><td>—</td><td>{esc(L["table_input"].format(n=i["rows"]))}'
                f'<span class="r-sub">{cols}</span></td></tr>')
    return (f'<tr><th scope="row">{head}</th><td class="mono">{esc(i["unit"] or "—")}</td>'
            f'<td class="mono">{esc(_num(i["default"])) or "—"}</td></tr>')


def _inputs(c: dict, L: dict, S: dict) -> str:
    rows = "".join(_input_row(i, L) for i in c["inputs"])
    return (f'<h2 id="inputs">{esc(S["inputs"])}</h2><table class="spec"><thead><tr><th>{esc(L["col_input"])}</th>'
            f'<th>{esc(L["col_unit"])}</th><th>{esc(L["col_default"])}</th></tr></thead><tbody>{rows}</tbody></table>')


def _outputs(c: dict, L: dict, S: dict) -> str:
    kind = {"text": L["text_output"], "table": L["table_output"]}
    rows = "".join(f'<tr><th scope="row">{esc(o["label"])}</th><td class="mono">{esc(o["unit"] or kind.get(o["type"], "—"))}</td></tr>'
                   for o in c["outputs"] if o["label"])
    return (f'<h2 id="outputs">{esc(S["results"])}</h2><table class="spec"><thead><tr><th>{esc(L["col_output"])}</th>'
            f'<th>{esc(L["col_unit"])}</th></tr></thead><tbody>{rows}</tbody></table>') if rows else ""


def _list_section(sid: str, heading: str, items: list[str], cls: str, tag: str = "ul") -> str:
    if not items:
        return ""
    return f'<h2 id="{sid}">{esc(heading)}</h2><{tag} class="{cls}">' + "".join(f"<li>{esc(x)}</li>" for x in items) + f"</{tag}>"


def _formula_date(c: dict, L: dict) -> str:
    """'식 수정일 YYYY-MM-DD' line: last change of the calculator's definition file (the SPA's CALC_DATES via calc_export)."""
    d = c.get("formula_date") or ""
    return f'<p class="note"><time datetime="{esc(d)}">{esc(L["formula_date"].format(date=d))}</time></p>' if d else ""


def _related(c: dict, ctx: dict, L: dict, lang: str) -> str:
    """Same-group calculators, tools and glossary terms as a summary list of text link rows."""
    body = sheet_kit.summary([(L["rel_same_group"], sheet_kit.link_row(same_group(c, ctx, lang))),
                              (L["rel_tools"], sheet_kit.link_row(ctx["tools"].get(c["key"], {}).get(lang, []))),
                              (L["rel_terms"], sheet_kit.link_row(term_links(c, ctx, lang)))])
    return f'<h2 id="related">{esc(L["sec_related"])}</h2>{body}' if body else ""


def calc_page(c: dict, data: dict, ctx: dict, lang: str, updated: str) -> str:
    L, S = calc_tools_labels.get(lang), data[lang]["labels"]["sections"]
    other = L["lang_other_code"]
    path, other_path = urls.calc_path(c["key"], lang), urls.calc_path(c["key"], other)
    t, d = title(c, L), description(c["summary"], L["calc_desc_tail"])
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_calc"], urls.calc_hub_path(lang)), (c["title"], path)]
    href = app_href(c, lang)
    head = (f'<h1>{esc(c["title"])}</h1><p class="gx-meta">{esc(c["group_name"])}</p>'
            f'<p class="gx-lead">{esc(c["summary"])}</p>'
            f'<div class="ctas">{components.button(href, L["calc_open"], primary=True)}'
            f'<span class="gx-btnnote">{esc(L["calc_open_note"])}</span>'
            f'{components.button(urls.calc_hub_path(lang) + "#g-" + c["group"], L["calc_all"])}</div>'
            f'<p class="note">{esc(L["calc_how"])}</p>')
    formula = f'<h2 id="formula">{esc(S["formula"])}</h2>{sheet_kit.fx(c["formula"])}' if c["formula"] else ""
    refs = _list_section("refs", S["refs"], c["reference"], "refs", "ol")
    # formula date closes the references (as the SPA's source line does); without references it closes the formula
    if refs:
        refs += _formula_date(c, L)
    elif formula:
        formula += _formula_date(c, L)
    sections = [("inputs", S["inputs"], _inputs(c, L, S)), ("outputs", S["results"], _outputs(c, L, S)),
                ("formula", S["formula"], formula),
                ("notes", S["notes"], _list_section("notes", S["notes"], c["notes"], "bul")),
                ("refs", S["refs"], refs),
                ("related", L["toc_related"], _related(c, ctx, L, lang))]
    sections = [s for s in sections if s[2]]
    toc = components.toc([(sid, label, None) for sid, label, _ in sections], L["calc_toc_title"], L["toc_label"], sheet=True)
    content = sheet_kit.sheet(head + "".join(sheet_kit.sec(html) for _, _, html in sections)
                              + catalog_kit.pagefoot(L, updated, [(L["calc_all"], urls.calc_hub_path(lang))], L["calc_disclaimer"]))
    body = [layout.crumbs(crumbs[:-1] + [(c["title"], None)]),
            f'<div class="cols">{toc}<div class="content">{content}</div></div>']
    ld = [catalog_kit.app_ld(name=c["title"], desc=d, path=path, app_href=href, lang=lang, category=c["group_name"],
                             keywords=c["keywords"]), layout.breadcrumb_ld(crumbs)]
    if c["key"] in ctx["both"]:
        h = catalog_kit.head(L, title=t, desc=d, path=path, ld=ld, ko_path=urls.calc_path(c["key"], "ko"),
                             en_path=urls.calc_path(c["key"], "en"))
        return catalog_kit.doc(L, h, body, other_path)
    h = layout.head(lang=L["lang"], locale=L["locale"], title=t, description=d, path=path, robots="index,follow", ld=ld)
    return layout.document(lang=L["lang"], head_html=h, body_html="".join(body))


# ---- hub ----
def _group_block(g: str, calcs: list[dict], name: str, L: dict, lang: str) -> str:
    items = "".join(f'<li><a href="{urls.calc_path(c["key"], lang)}">{esc(c["title"])}</a>'
                    f'<span class="r-sub">{esc(SENTENCE_END.split(c["summary"], 1)[0])}</span></li>' for c in calcs)
    return (f'<div class="ini cgrp"><h3 id="g-{g}">{esc(name)} <span class="sub">{esc(L["group_count"].format(n=len(calcs)))}</span>'
            f'</h3><ul class="clist">{items}</ul></div>')


def hub_page(data: dict, ctx: dict, tools: list[tuple[str, str]], lang: str, updated: str) -> str:
    L, AL = calc_tools_labels.get(lang), data[lang]["labels"]
    path = urls.calc_hub_path(lang)
    groups = [(g, ctx["by_group"][lang][g]) for g in data["group_order"] if ctx["by_group"][lang][g]]
    n = sum(len(cs) for _, cs in groups)
    t = layout.fit([L["calc_hub_title"].format(n=n)], config.TITLE_MAX)
    d = layout.fit([L["calc_hub_desc"].format(n=n)], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_calc"], path)]
    hero = (f'<h1>{esc(L["calc_hub_h1"])}</h1><p class="gx-lead">{esc(AL["lede"])}</p>'
            f'<p class="gx-counts">{esc(L["calc_hub_counts"].format(calcs=n, groups=len(groups), tools=len(tools)))}</p>'
            f'<div class="ctas">{components.button(urls.with_lang(config.app_view_link("calc"), lang), L["calc_hub_open"], primary=True)}</div>')
    jump = sheet_kit.link_row([(AL["groups"].get(g, g), f"#g-{g}") for g, _ in groups])
    filt = (f'<div class="filter" id="hub-filter-box" hidden><label for="hub-filter">{esc(L["calc_hub_filter"])}</label>'
            f'<input id="hub-filter" type="search" placeholder="{esc(L["calc_hub_filter_ph"])}" autocomplete="off"></div>')
    blocks = "".join(_group_block(g, cs, AL["groups"].get(g, g), L, lang) for g, cs in groups)
    body = [
        layout.crumbs([(L["crumb_home"], urls.app_path(lang)), (L["crumb_calc"], None)]),
        sheet_kit.sheet(
            hero
            + sheet_kit.sec(f'<h2 id="by-group">{esc(L["calc_hub_by_group"])}</h2>{filt}'
                            f'<nav class="jump gx-jump" aria-label="{esc(L["calc_groups_nav"])}">{jump}</nav>'
                            f'<div id="hub-initials">{blocks}</div><script>{hub.FILTER_JS}</script>')
            + sheet_kit.sec(f'<h2 id="tools">{esc(L["calc_hub_tools"])}</h2>{sheet_kit.link_row(tools)}'
                            f'<p class="note">{sheet_kit.go(urls.tools_hub_path(lang), L["calc_hub_tools_all"])}</p>')
            + catalog_kit.pagefoot(L, updated, [(L["crumb_tools"], urls.tools_hub_path(lang))], L["calc_disclaimer"])),
    ]
    items = [(c["title"], urls.calc_path(c["key"], lang)) for _, cs in groups for c in cs]
    ld = [catalog_kit.collection_ld(name=L["calc_hub_h1"], desc=d, path=path, lang=lang, items=items), layout.breadcrumb_ld(crumbs)]
    h = catalog_kit.head(L, title=t, desc=d, path=path, ld=ld, ko_path=urls.calc_hub_path("ko"), en_path=urls.calc_hub_path("en"))
    return catalog_kit.doc(L, h, body, urls.calc_hub_path(L["lang_other_code"]))


# ---- build ----
def build(data: dict, gl_data: dict, tools_by_calc: dict, tools_hub_links: dict, updated: str) -> tuple[list, list, dict]:
    """Returns ([(path, html)], sitemap entries with ko/en alternates where both exist, counts).
    tools_by_calc: calc key -> {lang: [(tool name, path)]}; tools_hub_links: lang -> [(tool name, path)]."""
    ctx = context(data, gl_data, tools_by_calc)
    pages, sm = [], []
    hub_alts = layout.alternates(urls.calc_hub_path("ko"), urls.calc_hub_path("en"))
    for lang in ("ko", "en"):
        pages.append((urls.calc_hub_path(lang), hub_page(data, ctx, tools_hub_links[lang], lang, updated)))
        sm.append((urls.calc_hub_path(lang), updated, hub_alts))
    for lang in ("ko", "en"):
        for c in data[lang]["calcs"]:
            p = urls.calc_path(c["key"], lang)
            pages.append((p, calc_page(c, data, ctx, lang, updated)))
            alts = layout.alternates(urls.calc_path(c["key"], "ko"), urls.calc_path(c["key"], "en")) if c["key"] in ctx["both"] else None
            sm.append((p, updated, alts) if alts else (p, updated))
    stats = {"calculators": data["total"], "pages_ko": len(data["ko"]["calcs"]), "pages_en": len(data["en"]["calcs"]),
             "skipped_ko": data["ko"]["skipped"], "skipped_en": data["en"]["skipped"],
             "dropped_en_strings": data["en"]["dropped_strings"], "hubs": 2}
    return pages, sm, stats


def calc_keys(data: dict) -> dict[str, set[str]]:
    """lang -> calculator keys that have a page (glossary term pages link to them)."""
    return {lang: {c["key"] for c in data[lang]["calcs"]} for lang in ("ko", "en")}


def calc_names(data: dict) -> dict[str, dict[str, str]]:
    """lang -> {key: title} (tool pages name the calculators they link to)."""
    return {lang: {c["key"]: c["title"] for c in data[lang]["calcs"]} for lang in ("ko", "en")}
