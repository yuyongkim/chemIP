"""Small HTML building blocks shared by the page templates (substance, hub, list, glossary): card, table of contents,
stat tiles, buttons, badges. Pure functions: arguments in, HTML string out. No page text here (callers pass labels)."""
from __future__ import annotations

from html import escape as esc


def card(inner: str, cls: str = "") -> str:
    """White content card. Empty inner -> nothing (sections that render nothing stay absent)."""
    return f'<section class="card{(" " + cls) if cls else ""}">{inner}</section>' if inner else ""


def badge(text: str, accent: bool = False) -> str:
    return f'<span class="badge{" acc" if accent else ""}">{esc(text)}</span>' if text else ""


def button(href: str, label: str, note: str = "", primary: bool = False) -> str:
    n = f' <span class="btn-note">{esc(note)}</span>' if note else ""
    return f'<a class="btn{" primary" if primary else ""}" href="{esc(href)}">{esc(label)}{n}</a>'


def toc(items: list[tuple[str, str, int | None]], title: str, aria: str) -> str:
    """Sticky table of contents (desktop) / horizontal anchor bar (mobile). items: (anchor id, label, count or None)."""
    lis = "".join(f'<li><a href="#{sid}"><span>{esc(label)}</span>'
                  + (f'<span class="n">{n}</span>' if n is not None else "") + "</a></li>" for sid, label, n in items)
    return f'<nav class="toc" aria-label="{esc(aria)}"><p class="eyebrow">{esc(title)}</p><ol>{lis}</ol></nav>'


def stats(tiles: list[tuple[list[int], str, str | None]], aria: str) -> str:
    """Stat tiles. tiles: (values, label, anchor or None); several values are shown as 'a · b'."""
    out = []
    for values, label, anchor in tiles:
        v = '<i> · </i>'.join(f"{x:,}" for x in values)
        inner = f'<span class="stat-v">{v}</span><span class="stat-l">{esc(label)}</span>'
        body = f'<a href="#{anchor}">{inner}</a>' if anchor else f'<span class="t">{inner}</span>'
        zero = ' class="zero"' if not any(values) else ""
        out.append(f"<li{zero}>{body}</li>")
    return f'<ul class="stats" aria-label="{esc(aria)}">{"".join(out)}</ul>'
