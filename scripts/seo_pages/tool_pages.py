"""Static tool pages, Korean and English: hub /tools/ and one page per SPA tool screen /tools/<slug>/
(English under /en/tools/; urls.tool_path / tools_hub_path). Screens: config.TOOL_VIEWS; copy: tools_data.TOOLS.

Each page: h1, what the screen does, the steps, its data sources, limits, a button to /?view=<key>, related tools and
calculators. The build stops if a TOOL_VIEWS key is not a registered screen of app.jsx (APP_SCREENS) or has no copy.
Strings of the page shell: calc_tools_labels; shared shell: catalog_kit.
"""
from __future__ import annotations

import re

import calc_tools_labels
import catalog_kit
import components
import config
import layout
import tools_data
import urls
from layout import esc

# second-button targets a tool entry may name (tools_data "second": {"to": ...})
SECOND_TARGETS = {"cas_hub": urls.hub_path}


def registered_views(app_jsx_text: str) -> set[str]:
    """Screen keys of app.jsx APP_SCREENS ({ k: "<key>", ...}). Pure."""
    block = app_jsx_text.split("const APP_SCREENS", 1)[-1].split("];", 1)[0]
    return set(re.findall(r'\{\s*k:\s*"([a-z0-9_]+)"', block))


def check_views() -> None:
    with open(config.APP_JSX, encoding="utf-8") as fh:
        have = registered_views(fh.read())
    missing = [v for v in config.TOOL_VIEWS if v not in have]
    no_copy = [v for v in config.TOOL_VIEWS if v not in tools_data.TOOLS]
    if missing or no_copy:
        raise SystemExit(f"tool pages: not an app screen {missing}, no copy in tools_data {no_copy}")


def name(view: str, lang: str) -> str:
    return tools_data.TOOLS[view][lang]["name"]


def app_href(view: str, lang: str) -> str:
    return urls.with_lang(config.app_view_link(view), lang)


def hub_links(lang: str) -> list[tuple[str, str]]:
    return [(name(v, lang), urls.tool_path(v, lang)) for v in config.TOOL_VIEWS]


def by_calc(calc_keys: dict[str, set[str]]) -> dict[str, dict[str, list[tuple[str, str]]]]:
    """calc key -> {lang: [(tool name, tool page)]} for the tools that name that calculator (reverse of "calcs")."""
    out: dict[str, dict[str, list]] = {}
    for v in config.TOOL_VIEWS:
        for k in tools_data.TOOLS[v]["calcs"]:
            for lang in ("ko", "en"):
                if k in calc_keys[lang]:
                    out.setdefault(k, {}).setdefault(lang, []).append((name(v, lang), urls.tool_path(v, lang)))
    return out


def _ul(items: list[str], cls: str = "bul", tag: str = "ul") -> str:
    return f'<{tag} class="{cls}">' + "".join(f"<li>{esc(x)}</li>" for x in items) + f"</{tag}>"


def tool_page(view: str, calc_names: dict[str, dict[str, str]], lang: str, updated: str) -> str:
    L, T = calc_tools_labels.get(lang), tools_data.TOOLS[view]
    C = T[lang]
    other = L["lang_other_code"]
    path = urls.tool_path(view, lang)
    title = layout.fit([C["title"], L["tool_title"].format(name=C["name"]), L["tool_title_short"].format(name=C["name"])],
                       config.TITLE_MAX)
    desc = layout.fit([C["desc"]], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_tools"], urls.tools_hub_path(lang)), (C["name"], path)]
    href = app_href(view, lang)
    buttons = components.button(href, C["cta"], C["cta_note"], primary=True)
    if T.get("second"):
        buttons += components.button(SECOND_TARGETS[T["second"]["to"]](lang), T["second"][lang])
    hero = (f'<p class="eyebrow">{esc(L["tool_eyebrow"])}</p><h1>{esc(C["name"])}</h1><p class="lead">{esc(C["lead"])}</p>'
            f'<div class="ctas">{buttons}</div>')
    tools = [(name(v, lang), urls.tool_path(v, lang)) for v in T["tools"]]
    calcs = [(calc_names[lang][k], urls.calc_path(k, lang)) for k in T["calcs"] if k in calc_names[lang]]
    rel = (f'<h3>{esc(L["rel_other_tools"])}</h3>{catalog_kit.link_grid(tools)}'
           + (f'<h3>{esc(L["rel_calcs"])}</h3>{catalog_kit.link_grid(calcs)}' if calcs else ""))
    sections = [("what", L["tool_what"], _ul(C["what"])), ("steps", L["tool_steps"], _ul(C["steps"], "steps", "ol")),
                ("data", L["tool_data"], _ul(C["data"])), ("limits", L["tool_limits"], _ul(C["limits"])),
                ("related", L["tool_related"], rel)]
    toc = components.toc([(sid, label, None) for sid, label, _ in sections], L["toc_title"], L["toc_label"], sheet=True)
    content = "".join(components.card(f'<h2 id="{sid}">{esc(label)}</h2>{html}') for sid, label, html in sections)
    content += catalog_kit.pagefoot(L, updated, [(L["crumb_tools"], urls.tools_hub_path(lang)),
                                                 (L["crumb_calc"], urls.calc_hub_path(lang))])
    body = [layout.crumbs(crumbs[:-1] + [(C["name"], None)]), components.card(hero, "hero"),
            f'<div class="cols">{toc}<div class="content">{content}</div></div>']
    ld = [catalog_kit.app_ld(name=C["name"], desc=desc, path=path, app_href=href, lang=lang), layout.breadcrumb_ld(crumbs)]
    h = catalog_kit.head(L, title=title, desc=desc, path=path, ld=ld, ko_path=urls.tool_path(view, "ko"),
                         en_path=urls.tool_path(view, "en"))
    return catalog_kit.doc(L, h, body, urls.tool_path(view, other))


def hub_page(n_calcs: int, lang: str, updated: str) -> str:
    L = calc_tools_labels.get(lang)
    path = urls.tools_hub_path(lang)
    n = len(config.TOOL_VIEWS)
    title = layout.fit([L["tools_hub_title"].format(n=n)], config.TITLE_MAX)
    desc = layout.fit([L["tools_hub_desc"].format(n=n)], config.DESC_MAX)
    crumbs = [(L["crumb_home"], urls.app_path(lang)), (L["crumb_tools"], path)]
    rows = "".join(f'<li><a href="{urls.tool_path(v, lang)}">{esc(name(v, lang))}</a>'
                   f'<span class="r-sub">{esc(tools_data.TOOLS[v][lang]["lead"])}</span></li>' for v in config.TOOL_VIEWS)
    hero = (f'<p class="eyebrow">{esc(L["tools_hub_eyebrow"])}</p><h1>{esc(L["tools_hub_h1"])}</h1>'
            f'<p class="lead">{esc(L["tools_hub_intro"].format(n=n))}</p>'
            f'<div class="ctas">{components.button(urls.calc_hub_path(lang), L["tools_hub_calcs"].format(n=n_calcs))}</div>')
    body = [layout.crumbs([(L["crumb_home"], urls.app_path(lang)), (L["crumb_tools"], None)]),
            components.card(hero, "hero"), components.card(f'<ul class="clist">{rows}</ul>'),
            catalog_kit.pagefoot(L, updated, [(L["crumb_calc"], urls.calc_hub_path(lang))])]
    ld = [catalog_kit.collection_ld(name=L["tools_hub_h1"], desc=desc, path=path, lang=lang, items=hub_links(lang)),
          layout.breadcrumb_ld(crumbs)]
    h = catalog_kit.head(L, title=title, desc=desc, path=path, ld=ld, ko_path=urls.tools_hub_path("ko"),
                         en_path=urls.tools_hub_path("en"))
    return catalog_kit.doc(L, h, body, urls.tools_hub_path(L["lang_other_code"]), narrow=True)


def build(calc_names: dict[str, dict[str, str]], n_calcs: int, updated: str) -> tuple[list, list, dict]:
    """Returns ([(path, html)], sitemap entries with ko/en alternates, counts)."""
    check_views()
    pages, sm = [], []

    def add(ko_path, en_path, make):
        alts = layout.alternates(ko_path, en_path)
        for lang, p in (("ko", ko_path), ("en", en_path)):
            pages.append((p, make(lang)))
            sm.append((p, updated, alts))

    add(urls.tools_hub_path("ko"), urls.tools_hub_path("en"), lambda lang: hub_page(n_calcs, lang, updated))
    for v in config.TOOL_VIEWS:
        add(urls.tool_path(v, "ko"), urls.tool_path(v, "en"), lambda lang, v=v: tool_page(v, calc_names, lang, updated))
    return pages, sm, {"tools": len(config.TOOL_VIEWS), "pages": len(pages)}
