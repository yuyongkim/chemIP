"""Hero card of a substance page: eyebrow, h1 (name + other-language name), CAS, signal word and GHS pictograms,
the summary sentence, stat tiles linking to the sections, primary and secondary buttons to the SPA.

The h1 keeps the exact form <h1>name<span class="en">other</span></h1> (en_check.py allows the Korean name there).
"""
from __future__ import annotations

from html import escape as esc

import components
import config
import labels
import urls


def _hazards(f: dict, lang: str) -> str:
    hz = f["hazards"]
    if not (hz["signal_word"] or hz["pictograms"]):
        return ""
    out = []
    if hz["signal_word"]:
        kind = labels.SIGNAL_KIND.get(hz["signal_word"], "")
        out.append(f'<span class="sig {kind}">{esc(hz["signal_word"])}</span>')
    if hz["pictograms"]:
        idx = 1 if lang == "en" else 0
        imgs = "".join(
            f'<li><img src="{config.GHS_PICTOGRAM.format(code=p)}" width="52" height="52" '
            f'alt="{esc(labels.PICTOGRAMS.get(p, ("", ""))[idx] or p)}" title="{p}"></li>' for p in hz["pictograms"])
        out.append(f'<ul class="pics">{imgs}</ul>')
    return f'<div class="hz">{"".join(out)}</div>'


def _stats(f: dict, L: dict) -> str:
    c = f["counts"]
    return components.stats([
        ([c["kr_laws"], c["kr_lists"]], L["stat_kr"], "kr"),
        ([c["permits"]], L["stat_permits"], "permits" if f["permits"] else None),
        ([c["obligations"]], L["stat_oblig"], "obligations"),
        ([c["foreign_juris"], c["foreign_lists"]], L["stat_foreign"], "intl"),
        ([len(f["hs"])], L["stat_hs"], "hs"),
    ], L["stats_label"])


def _buttons(f: dict, L: dict, lang: str, href: str, cta_key: str) -> str:
    primary = components.button(href, L[cta_key], L[cta_key + "_note"], primary=True)
    if f["chem_id"]:
        second = components.button(urls.with_lang(config.app_ghslabel_link(f["chem_id"]), lang), L["cta2_label"])
    else:
        second = components.button(urls.with_lang(config.app_usearch_link(f["cas"]), lang), L["cta2_search"])
    return f'<div class="ctas">{primary}{second}</div>'


def hero(f: dict, L: dict, lang: str, *, name: str, other: str, summary_html: str, href: str, cta_key: str) -> str:
    en = f'<span class="en">{esc(other)}</span>' if other else ""
    h1 = f"<h1>{esc(name)}{en}</h1>"
    top = (f'<div class="hero-top"><div><p class="eyebrow">{esc(L["eyebrow"])}</p>{h1}'
           f'<p class="meta">{esc(L["cas"])} <span class="mono" id="cas">{esc(f["cas"])}</span></p></div>'
           f'{_hazards(f, lang)}</div>')
    return components.card(top + summary_html + _stats(f, L) + _buttons(f, L, lang, href, cta_key), "hero")
