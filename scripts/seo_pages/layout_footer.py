"""Site footer of every static page, modelled on the SPA footer (landing_footer.jsx): brand blurb; link groups
Use / Key data sources / Open source; bottom line with licence, paper citation (config.PAPER_DOI) and "not legal advice".
Strings: labels.KO / labels.EN; source names and URLs: labels.SOURCES; external URLs: config."""
from __future__ import annotations

from html import escape as esc

import config
import labels
import layout_header
import urls


def _col(title: str, links: list[tuple[str, str]], rel: str = "") -> str:
    rel = f' rel="{rel}"' if rel else ""
    return (f'<div><p class="f-h">{esc(title)}</p>'
            + "".join(f'<a href="{esc(h)}"{rel}>{esc(t)}</a>' for t, h in links) + "</div>")


def footer(lang: str) -> str:
    L = labels.EN if lang == "en" else labels.KO
    use = layout_header.nav_links(lang) + [(L["nav_home"], urls.app_path(lang))]
    sources = [(s["short"][lang], s["url"]) for s in labels.SOURCES]
    repo = config.REPO_URL
    open_src = [(L["foot_repo"], repo), (L["foot_license"], f"{repo}/blob/main/LICENSE"),
                (L["foot_readme"], f"{repo}/blob/main/README.md")]
    return (
        '<footer class="site-f"><div class="site-f-in">'
        f'<div class="f-brand">{layout_header.brand(lang)}<p class="f-about">{esc(L["foot_about"])}</p></div>'
        + _col(L["foot_use"], use) + _col(L["foot_sources"], sources, "nofollow noopener") + _col(L["foot_open"], open_src, "noopener")
        + '</div><div class="site-f-line"></div><div class="site-f-bot">'
        f'<span>{esc(L["foot_bottom"])} · {esc(L["foot_cite"])} '
        f'<a href="{esc(config.PAPER_URL)}" rel="noopener">{esc(config.PAPER_DOI)}</a></span>'
        f'<span>{esc(L["foot_not_advice"])}</span></div></footer>'
    )
