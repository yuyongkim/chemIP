"""Small HTML building blocks shared by the page templates (substance, hub, list, glossary): card, section, table of contents,
stat tiles, tally line, source line, buttons, badges. Pure functions: arguments in, HTML string out. No page text here
(callers pass labels).

2026-12-06 design standard (design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.4, 4.5, 4.7): substance pages use one reading surface with
`section` blocks (title + 1px rule) instead of `card`, a one-line `tally` instead of `stats` tiles, a `srcline` at the end of a
section, and `toc(..., sheet=True)` (plain title, mobile "이 페이지 ▾" <details> sheet). The older blocks stay for the other pages."""
from __future__ import annotations

from html import escape as esc


def card(inner: str, cls: str = "") -> str:
    """White content card. Empty inner -> nothing (sections that render nothing stay absent)."""
    return f'<section class="card{(" " + cls) if cls else ""}">{inner}</section>' if inner else ""


def section(inner: str, cls: str = "") -> str:
    """One section of a reading surface (title + top rule, no card). Empty inner -> nothing."""
    return f'<section class="sec{(" " + cls) if cls else ""}">{inner}</section>' if inner else ""


def badge(text: str, accent: bool = False) -> str:
    return f'<span class="badge{" acc" if accent else ""}">{esc(text)}</span>' if text else ""


def button(href: str, label: str, note: str = "", primary: bool = False) -> str:
    n = f' <span class="btn-note">{esc(note)}</span>' if note else ""
    return f'<a class="btn{" primary" if primary else ""}" href="{esc(href)}">{esc(label)}{n}</a>'


def _toc_items(items: list[tuple[str, str, int | None]]) -> str:
    return "".join(f'<li><a href="#{sid}"><span>{esc(label)}</span>'
                   + (f'<span class="n">{n}</span>' if n is not None else "") + "</a></li>" for sid, label, n in items)


def toc(items: list[tuple[str, str, int | None]], title: str, aria: str, sheet: bool = False) -> str:
    """Sticky table of contents (desktop) / horizontal anchor bar (mobile). items: (anchor id, label, count or None).
    sheet=True: plain-text title and, for narrow screens, a separate <details class="toc-m"> sheet opened by "title ▾"
    (no script needed); the page CSS shows one of the two."""
    lis = _toc_items(items)
    if not sheet:
        return f'<nav class="toc" aria-label="{esc(aria)}"><p class="eyebrow">{esc(title)}</p><ol>{lis}</ol></nav>'
    return (f'<nav class="toc toc-d" aria-label="{esc(aria)}"><p class="toc-h">{esc(title)}</p><ol>{lis}</ol></nav>'
            f'<details class="toc-m"><summary>{esc(title)} <span aria-hidden="true">▾</span></summary>'
            f'<nav aria-label="{esc(aria)}"><ol>{lis}</ol></nav></details>')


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


def tally(items: list[tuple[str, int, str | None]], aria: str) -> str:
    """One-line summary 'label n · label n …' (design standard 4.7 #2). items: (label, number, anchor or None);
    an item with an anchor links to its section."""
    out = []
    for label, n, anchor in items:
        inner = f'<span class="l">{esc(label)}</span> <b>{n:,}</b>'
        body = f'<a href="#{anchor}">{inner}</a>' if anchor else f'<span class="t">{inner}</span>'
        zero = ' class="zero"' if not n else ""
        out.append(f"<li{zero}>{body}</li>")
    return f'<ul class="sp-tally" aria-label="{esc(aria)}">{"".join(out)}</ul>'


def srcline(label: str, links: list[tuple[str, str]], date_text: str = "") -> str:
    """Source line at the end of a section: 'label: name ↗ · name ↗ · date_text'. links: (name, url). Nothing to say -> ''."""
    parts = [f'<a href="{esc(url)}" rel="nofollow noopener">{esc(name)} ↗</a>' for name, url in links]
    if date_text:
        parts.append(esc(date_text))
    return f'<p class="sp-src">{esc(label)}: {" · ".join(parts)}</p>' if parts else ""
