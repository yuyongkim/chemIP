"""Glossary term pages: "실무 활용" (in practice) and "자주 묻는 질문" (FAQ) sections and the FAQPage JSON-LD (pure).
The sections sit on the page's one reading sheet (sheet_kit.sec); FAQ questions are numbered Q1, Q2 … by CSS (.gx-faq),
so the visible question text stays identical to the FAQPage "name".

The notes are the SPA's own (frontend/public/chemip/glossary_guide_<cat>.jsx + _en.jsx), exported per entry by
glossary_export.cjs as guide = {ko: {use, faq: [{q, a}], src} | None, en: … | None}. Nothing is written here.
A language uses only its own notes: no English notes -> no sections on the English page (never Korean text there).
"""
from __future__ import annotations

import config
import layout
import localize
from layout import esc


def get(e: dict, lang: str) -> dict | None:
    """The entry's notes in one language, or None. English items with Hangul are dropped (en_check would fail)."""
    g = (e.get("guide") or {}).get(lang)
    if not g:
        return None
    keep = (lambda t: not localize.has_hangul(t)) if lang == "en" else (lambda t: True)
    use = [u for u in g.get("use") or [] if u and keep(u)]
    faq = [x for x in g.get("faq") or [] if x.get("q") and x.get("a") and keep(x["q"]) and keep(x["a"])]
    src = [s for s in g.get("src") or [] if s and keep(s)]
    return {"use": use, "faq": faq, "src": src} if use or faq else None


def practice_html(g: dict | None, L: dict) -> str:
    """'실무 활용' section body (id="practice"): bullet list of uses + a sources line. Empty -> ''."""
    if not g or not g["use"]:
        return ""
    src = f'<p class="gx-src">{esc(L["guide_src"].format(src=", ".join(g["src"])))}</p>' if g["src"] else ""
    return (f'<h2 id="practice">{esc(L["practice"])}</h2><ul class="bul">'
            + "".join(f"<li>{esc(u)}</li>" for u in g["use"]) + "</ul>" + src)


def faq_html(g: dict | None, L: dict, ask_href: str = "") -> str:
    """'자주 묻는 질문' section body (id="faq"): each question an <h3>, its answer a <p>, then the "ask more" link to the
    app assistant (ask_href, question box seeded with the term) when given. Empty -> ''."""
    if not g or not g["faq"]:
        return ""
    return (f'<h2 id="faq">{esc(L["faq"])}</h2>'
            + "".join(f'<h3>{esc(x["q"])}</h3><p>{esc(x["a"])}</p>' for x in g["faq"])
            + (f'<p class="gx-ask"><a href="{esc(ask_href)}" rel="nofollow">{esc(L["ask_more"])}</a></p>' if ask_href else ""))


def faq_ld(g: dict | None, lang: str, path: str) -> dict | None:
    """schema.org FAQPage for the visible FAQ, only with at least config.GLOSSARY_FAQ_LD_MIN questions."""
    if not g or len(g["faq"]) < config.GLOSSARY_FAQ_LD_MIN:
        return None
    return {"@context": "https://schema.org", "@type": "FAQPage", "url": layout.url(path), "inLanguage": lang,
            "mainEntity": [{"@type": "Question", "name": x["q"], "acceptedAnswer": {"@type": "Answer", "text": x["a"]}}
                           for x in g["faq"]]}
