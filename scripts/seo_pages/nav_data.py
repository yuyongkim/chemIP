"""Site menu of the static pages (header groups, mobile sheet, footer columns), read from the app's single source
frontend/public/chemip/nav_data.jsx (NAV_DATA, design standard 4.8): the strict JSON between the NAV-JSON-BEGIN and
NAV-JSON-END comment markers is parsed read-only, never imported as code (same idea as sources.jurisdiction_names).

Link rule of the static pages: an item with a static path links there (crawlable page in the page's language); otherwise
the app screen ?view=<view> (+ ?lang=en on English pages). The app does the opposite (nav_core.jsx navAppHref).
check() lists problems (unknown app screen, static path the build does not generate); nav_check() runs it from the CLI.
"""
from __future__ import annotations

import functools
import json
import re

import config
import urls

_BLOCK = re.compile(r"/\*NAV-JSON-BEGIN\*/(.*?)/\*NAV-JSON-END\*/", re.S)


@functools.lru_cache(maxsize=1)
def data() -> dict:
    with open(config.NAV_DATA_JSX, encoding="utf-8") as fh:
        m = _BLOCK.search(fh.read())
    if not m:
        raise SystemExit(f"nav_data: no NAV-JSON block in {config.NAV_DATA_JSX}")
    return json.loads(m.group(1))


def text(pair: dict, lang: str) -> str:
    return pair.get(lang) or pair.get("ko", "")


def href(item: dict, lang: str) -> str:
    static = item.get("static")
    if static:
        return static[lang]
    query = f"&{item['query']}" if item.get("query") else ""
    return urls.with_lang(config.app_view_link(item["view"]) + query, lang)


def _link(item: dict, lang: str) -> dict:
    return {"k": item["k"], "label": text(item["label"], lang), "href": href(item, lang),
            "desc": text(item.get("desc") or {}, lang)}


def groups(lang: str) -> list[dict]:
    """[{k, label, items: [{k, label, href, desc}], related: [...]}] in menu order."""
    d = data()
    by_key = {it["k"]: it for g in d["groups"] for it in g["items"]}
    return [{"k": g["k"], "label": text(g["label"], lang),
             "items": [_link(it, lang) for it in g["items"]],
             "related": [_link(by_key[k], lang) for k in g.get("related", []) if k in by_key]} for g in d["groups"]]


def utility(lang: str) -> list[dict]:
    """Footer secondary links (requests board, data sources, R&D) — app screens."""
    return [_link(it, lang) for it in data()["utility"]]


def sources(lang: str) -> list[dict]:
    """Footer "data sources" column [{k, label, href}] — the same list the app footer draws (nav_core.jsx navFooterSources)."""
    return [{"k": s["k"], "label": text(s["label"], lang), "href": s["url"]} for s in data().get("sources", []) if s.get("url")]


def check() -> list[str]:
    """Problems of the shared menu data as the static pages use it ([] = fine): every view must be a registered app
    screen (app.jsx APP_SCREENS); every static path must be a hub this build writes, in the right language."""
    import tool_pages  # local import: tool_pages imports the page layout, which imports this module

    with open(config.APP_JSX, encoding="utf-8") as fh:
        screens = tool_pages.registered_views(fh.read())
    built = {lang: {urls.hub_path(lang), urls.glossary_path(lang), urls.calc_hub_path(lang), urls.tools_hub_path(lang)}
             for lang in ("ko", "en")}
    d = data()
    items = [it for g in d["groups"] for it in g["items"]] + d["utility"] + [d["home"]]
    out = [f"view {it['view']!r} is not an app screen" for it in items if it.get("view") and it["view"] not in screens]
    for s in d.get("sources", []):
        if not (s.get("k") and s.get("url", "").startswith("https://") and (s.get("label") or {}).get("ko") and s["label"].get("en")):
            out.append(f"footer source {s.get('k')!r} needs k, https url and ko/en label")
    for it in items:
        for lang, path in (it.get("static") or {}).items():
            if path not in built.get(lang, ()):
                out.append(f"static {it['k']}.{lang} {path!r} is not a generated hub")
    return out


def nav_check() -> None:
    problems = check()
    if problems:
        raise SystemExit("nav_data: " + "; ".join(problems))


if __name__ == "__main__":
    nav_check()
    print("nav_data: ok -", ", ".join(f"{g['k']} {len(g['items'])}" for g in groups("ko")))
