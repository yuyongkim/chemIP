"""Head block of a substance page (2026-12-06 design standard, design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.7 #0-#3):
h1 (name + other-language name) and the CAS chip | on the right the signal-word badge, small GHS pictograms and a 120px
structure drawing; then the summary sentence, its source line, the one-line tally (each item links to its section) and one
primary + one secondary button with the description beside them (not inside). No English eyebrow, no stat tiles.

The h1 keeps the exact form <h1>name<span class="en">other</span></h1> (en_check.py allows the Korean name there).
"""
from __future__ import annotations

from html import escape as esc

import components
import config
import labels
import structure
import urls


def _side(f: dict, L: dict, lang: str, name: str) -> str:
    """Signal-word badge + small pictograms + small structure drawing (only what exists)."""
    hz = f["hazards"]
    marks = []
    if hz["signal_word"]:
        kind = labels.SIGNAL_KIND.get(hz["signal_word"], "")
        marks.append(f'<span class="sig {kind}">{esc(hz["signal_word"])}</span>')
    if hz["pictograms"]:
        idx = 1 if lang == "en" else 0
        imgs = "".join(
            f'<li><img src="{config.GHS_PICTOGRAM.format(code=p)}" width="40" height="40" '
            f'alt="{esc(labels.PICTOGRAMS.get(p, ("", ""))[idx] or p)}" title="{p}"></li>' for p in hz["pictograms"])
        marks.append(f'<ul class="pics">{imgs}</ul>')
    out = f'<div class="sp-hz">{"".join(marks)}</div>' if marks else ""
    if f.get("structure"):
        out += (f'<img class="sp-struct" src="{structure.svg_path(f["cas"])}" width="120" height="100" '
                f'alt="{esc(L["struct_alt"].format(name=name))}">')
    return f'<div class="sp-side">{out}</div>' if out else ""


def _tally(f: dict, L: dict) -> str:
    c = f["counts"]
    return components.tally([
        (L["tally_laws"], c["kr_laws"], "kr"),
        (L["tally_lists"], c["kr_lists"], "kr"),
        (L["tally_permits"], c["permits"], "permits" if f["permits"] else None),
        (L["tally_oblig"], c["obligations"], "obligations"),
        (L["tally_foreign"].format(juris=c["foreign_juris"]), c["foreign_lists"], "intl"),
        (L["tally_hs"], len(f["hs"]), "hs"),
    ], L["tally_label"])


def _buttons(f: dict, L: dict, lang: str, href: str, cta_key: str) -> str:
    primary = components.button(href, L[cta_key], primary=True)
    if f["chem_id"]:
        second = components.button(urls.with_lang(config.app_ghslabel_link(f["chem_id"]), lang), L["cta2_label"])
    else:
        second = components.button(urls.with_lang(config.app_usearch_link(f["cas"]), lang), L["cta2_search"])
    return f'<div class="ctas">{primary}{second}<span class="cta-note">{esc(L[cta_key + "_note"])}</span></div>'


def hero(f: dict, L: dict, lang: str, *, name: str, other: str, summary_html: str, href: str, cta_key: str,
         source_html: str = "") -> str:
    en = f'<span class="en">{esc(other)}</span>' if other else ""
    h1 = f"<h1>{esc(name)}{en}</h1>"
    top = (f'<div class="sp-top"><div class="sp-id">{h1}'
           f'<p class="meta">{esc(L["cas"])} <span class="mono" id="cas">{esc(f["cas"])}</span></p></div>'
           f'{_side(f, L, lang, name)}</div>')
    return (f'<header class="sp-head">{top}{summary_html}{source_html}{_tally(f, L)}'
            f'{_buttons(f, L, lang, href, cta_key)}</header>')
