"""Reading-sheet building blocks of the static glossary and calculator pages (design standard v1,
design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.4-4.10): one white reading sheet per page, flat sections split by a 1px line,
text link rows instead of pill/tile grids, a summary list (label | value), numbered mono formula blocks and text links.
Pure: arguments in, HTML out. Styles: styles.py (.gx-*). Used by glossary_pages.py and calc_pages.py.
"""
from __future__ import annotations

from layout import esc


def sheet(inner: str, cls: str = "") -> str:
    """The page's one white reading surface. Empty inner -> nothing."""
    return f'<article class="gx-sheet{(" " + cls) if cls else ""}">{inner}</article>' if inner else ""


def sec(inner: str, cls: str = "") -> str:
    """A flat section (its own h2 inside, a 1px line above). Empty inner -> nothing, so absent data leaves no gap."""
    return f'<section class="gx-sec{(" " + cls) if cls else ""}">{inner}</section>' if inner else ""


def link_row(items: list[tuple[str, str]], cls: str = "") -> str:
    """Text links joined by a middle dot, wrapping (label, href). Empty -> ''."""
    if not items:
        return ""
    return (f'<ul class="gx-linkrow{(" " + cls) if cls else ""}">'
            + "".join(f'<li><a href="{esc(h)}">{esc(t)}</a></li>' for t, h in items) + "</ul>")


def summary(rows: list[tuple[str, str]]) -> str:
    """Summary list (GOV.UK style): (label, value HTML already escaped); rows with an empty value are left out."""
    body = "".join(f'<div><dt>{esc(k)}</dt><dd>{v}</dd></div>' for k, v in rows if v)
    return f'<dl class="gx-sum">{body}</dl>' if body else ""


def fx(lines: list[str]) -> str:
    """Numbered formula block (mono, sunken surface). Empty -> ''."""
    if not lines:
        return ""
    return '<ol class="gx-fx">' + "".join(f"<li>{esc(x)}</li>" for x in lines) + "</ol>"


def go(href: str, label: str, ext: bool = False) -> str:
    """Text link ending in an arrow (CSS adds → for internal, ↗ for external)."""
    rel = ' rel="nofollow noopener"' if ext else ""
    return f'<a class="gx-go{" ext" if ext else ""}" href="{esc(href)}"{rel}>{esc(label)}</a>'
