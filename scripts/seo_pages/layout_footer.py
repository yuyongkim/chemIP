"""Site footer of every static page, same columns and look as the app footer (design standard 4.9; app: site_footer.jsx).

Columns: brand blurb | the 4 menu groups (shared data: nav_data.py ← frontend/public/chemip/nav_data.jsx) | data sources
(the same shared file's "sources" list, nav_data.sources — the app footer draws the same list).
Below: secondary links (requests board, data sources, R&D from the shared data; app home; source code, licence, README),
then licence · paper citation (config.PAPER_DOI) · "not legal advice". A data-update status line is not shown yet (there is
no single source of per-source update dates). Strings: labels.KO / labels.EN; footer source names and URLs: nav_data.sources
(labels.SOURCES is the substance page's own "sources" section, a different list); external URLs: config. CSS: styles.py (.site-ft*).
"""
from __future__ import annotations

from html import escape as esc

import config
import labels
import nav_data
import urls


def _col(title: str, links: list[tuple[str, str]], rel: str = "") -> str:
    rel = f' rel="{rel}"' if rel else ""
    return (f'<div><p class="site-ft-h">{esc(title)}</p><ul class="site-ft-list">'
            + "".join(f'<li><a href="{esc(h)}"{rel}>{esc(t)}</a></li>' for t, h in links) + "</ul></div>")


def _inline(links: list[tuple[str, str, str]], aria: str) -> str:
    """(label, href, rel) links on one wrapping line."""
    return (f'<ul class="site-ft-inline" aria-label="{esc(aria)}">'
            + "".join(f'<li><a href="{esc(h)}"' + (f' rel="{r}"' if r else "") + f'>{esc(t)}</a></li>' for t, h, r in links)
            + "</ul>")


def footer(lang: str) -> str:
    L = labels.EN if lang == "en" else labels.KO
    groups = "".join(_col(g["label"], [(it["label"], it["href"]) for it in g["items"]]) for g in nav_data.groups(lang))
    sources = _col(L["foot_sources"], [(s["label"] + " ↗", s["href"]) for s in nav_data.sources(lang)], "nofollow noopener")
    repo = config.REPO_URL
    util = ([(it["label"], it["href"], "") for it in nav_data.utility(lang)]
            + [(L["nav_home"], urls.app_path(lang), ""), (L["foot_repo"] + " ↗", repo, "noopener"),
               (L["foot_license"] + " ↗", f"{repo}/blob/main/LICENSE", "noopener"),
               (L["foot_readme"] + " ↗", f"{repo}/blob/main/README.md", "noopener")])
    return (
        f'<footer class="site-ft" aria-label="{esc(L["foot_aria"])}"><div class="site-ft-in"><div class="site-ft-cols">'
        f'<div class="site-ft-about-col"><p class="site-ft-brand">{config.SITE_NAME}</p>'
        f'<p class="site-ft-about">{esc(L["foot_about"])}</p></div>{groups}{sources}</div>'
        f'<div class="site-ft-row">{_inline(util, L["foot_util"])}</div>'
        f'<div class="site-ft-row site-ft-legal"><span>{esc(L["foot_bottom"])} · {esc(L["foot_cite"])} '
        f'<a href="{esc(config.PAPER_URL)}" rel="noopener">{esc(config.PAPER_DOI)}</a></span>'
        f'<span>{esc(L["foot_not_advice"])}</span></div></div></footer>'
    )
