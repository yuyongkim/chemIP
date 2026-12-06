"""Glossary terms -> related KOSHA Guides, written to config.KOSHA_GUIDES_JSON (2026-12-06).

Reads the EPC project's KOSHA Guide full-text DB (config.KOSHA_GUIDE_DB, opened mode=ro) and the data.go.kr API index
(config.KOSHA_GUIDE_INDEX, for the public KOSHA file link). Nothing is written outside the reports folder.

Per term (names and word-boundary rules: kosha_match.py):
1. title matches (strong): a name in a guide title. A name in more than config.KOSHA_TITLE_BROAD titles counts only
   where it is most of the title's subject (config.KOSHA_TITLE_BROAD_COVERAGE).
2. text matches (weaker, FTS prefilter + boundary count): a guide counts with >= KOSHA_FTS_MIN_HITS mentions; the term
   needs >= KOSHA_FTS_MIN_GUIDES such guides or one with >= KOSHA_FTS_STRONG_HITS. Names found in more than
   KOSHA_FTS_MAX_DF guides are common words and are not text-matched.
Up to config.GLOSSARY_KOSHA_GUIDES guides, title matches first; a guide whose subject equals a newer guide's is dropped.
Formulas: only validation = 'glyph_match' (LaTeX checked against the PDF glyphs), only from title-matched guides, only
when latex_plain converts them completely; at most config.KOSHA_FORMULAS per term.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import sqlite3
import sys
import time
from pathlib import Path
from urllib.parse import urlparse

import config
import kosha_match as km
import latex_plain

MATCH_VERSION = 2   # bump when the matching or formula rules change, so a stored JSON is rebuilt


# ---- source ----
def connect(path: str) -> sqlite3.Connection:
    return sqlite3.connect(Path(path).as_uri() + "?mode=ro", uri=True)


def _public_url(url: str) -> str:
    u = urlparse(url or "")
    return url if u.scheme == "https" and u.hostname in config.KOSHA_GUIDE_URL_HOSTS else ""


def guides(con: sqlite3.Connection, index_path: str) -> dict[str, dict]:
    """guide_no -> code, title, date, year, public link (guides without a public KOSHA link are left out)."""
    with open(index_path, encoding="utf-8") as fh:
        links = {r.get("techGdlnNo"): _public_url(r.get("fileDownloadUrl") or "") for r in json.load(fh)}
    out = {}
    for no, title, ymd, status in con.execute("SELECT guide_no, title, ofanc_ymd, status FROM documents"):
        if status == "ok" and links.get(no):
            out[no] = {"code": no, "title": km.collapse(title), "date": ymd or "", "year": (ymd or "")[:4],
                       "url": links[no]}
    return _latest_per_subject(out)


def _latest_per_subject(gs: dict[str, dict]) -> dict[str, dict]:
    """Old and new series of the same guide (e.g. P-… 2012 and C-C-… 2026 with the same subject): keep the newest."""
    best: dict[str, dict] = {}
    for g in gs.values():
        k = re.sub(r"[\s,·()\-]", "", km.title_core(g["title"]))
        if k not in best or g["date"] > best[k]["date"]:
            best[k] = g
    return {g["code"]: g for g in best.values()}


def texts(con: sqlite3.Connection, keep: set[str]) -> dict[str, str]:
    parts: dict[str, list[str]] = {}
    for no, text in con.execute("SELECT guide_no, text FROM pages ORDER BY guide_no, page_no"):
        if no in keep:
            parts.setdefault(no, []).append(text or "")
    return {no: km.collapse(" ".join(p)) for no, p in parts.items()}


def _fts_candidates(con: sqlite3.Connection, name: str) -> set[str] | None:
    """Guides whose chunks may contain the name (None = no usable FTS query, scan everything)."""
    if km.HANGUL.search(name):
        words = sorted((w for w in name.split(" ") if len(w) >= 3), key=len, reverse=True)
        if not words:
            return None
        sql, q = "chunks_fts_trigram", words[0]
    else:
        sql, q = "chunks_fts", name
    q = '"' + q.replace('"', '""') + '"'
    rows = con.execute(f"SELECT DISTINCT c.guide_no FROM {sql} f JOIN chunks c ON c.rowid = f.rowid "
                       f"WHERE {sql} MATCH ?", (q,))
    return {r[0] for r in rows}


# ---- matching ----
def _title_hits(names: list[tuple[str, bool]], gs: dict[str, dict]) -> dict[str, tuple[float, str]]:
    """guide_no -> (coverage, name). Alias matches count config.KOSHA_ALIAS_WEIGHT of their coverage."""
    hits: dict[str, tuple[float, str]] = {}
    for n, primary in names:
        if not km.usable(n, config.KOSHA_GENERIC_NAMES, config.KOSHA_MIN_HANGUL, config.KOSHA_MIN_LATIN):
            continue
        pat = km.pattern(n)
        for no, g in gs.items():
            if pat.search(km.title_for(n, g["title"])):
                cov = km.coverage(n, g["title"]) * (1 if primary else config.KOSHA_ALIAS_WEIGHT)
                if cov > hits.get(no, (0, ""))[0]:
                    hits[no] = (cov, n)
    if len(hits) > config.KOSHA_TITLE_BROAD:
        hits = {no: h for no, h in hits.items() if h[0] >= config.KOSHA_TITLE_BROAD_COVERAGE}
    return hits


def _counts(n: str, con, txt: dict[str, str], cache: dict) -> dict[str, int]:
    """guide_no -> mentions of one name (cached; {} for a name in more than KOSHA_FTS_MAX_DF guides)."""
    if n not in cache:
        cand = _fts_candidates(con, n)
        pat = km.pattern(n)
        counts = {}
        for no in (cand if cand is not None else txt):
            c = len(pat.findall(txt.get(no, "")))
            if c:
                counts[no] = c
        cache[n] = {} if len(counts) > config.KOSHA_FTS_MAX_DF else counts
    return cache[n]


def _text_hits(names: list[tuple[str, bool]], con, txt: dict[str, str], cache: dict) -> dict[str, tuple[int, str]]:
    best: dict[str, tuple[int, str]] = {}
    for n, primary in names:
        if not km.usable(n, config.KOSHA_GENERIC_NAMES, config.KOSHA_FTS_MIN_HANGUL, config.KOSHA_MIN_LATIN):
            continue
        need = config.KOSHA_FTS_MIN_HITS if primary else config.KOSHA_FTS_MIN_HITS * 2
        for no, c in _counts(n, con, txt, cache).items():
            if c >= need and c > best.get(no, (0, ""))[0]:
                best[no] = (c, n)
    if len(best) < config.KOSHA_FTS_MIN_GUIDES and not any(c >= config.KOSHA_FTS_STRONG_HITS for c, _ in best.values()):
        return {}
    return best


def _confirmed(no: str, name: str, names: list[tuple[str, bool]], txt: dict[str, str]) -> bool:
    """An abbreviation match counts only if the guide also writes out the term ("PFD" in a guide about process flow
    diagrams is not 요구 시 고장확률). Other names always count."""
    if not km.is_abbr(name):
        return True
    text = txt.get(no, "")
    return any(km.pattern(n).search(text) for n, _ in names
               if not km.is_abbr(n) and km.usable(n, config.KOSHA_GENERIC_NAMES, config.KOSHA_MIN_HANGUL,
                                                    config.KOSHA_MIN_LATIN))


def _readable(html: str) -> bool:
    """A defining formula worth showing: one '=', a symbol (not a number) on the left, letters on the right, no worked
    numbers ("0.99×0.997 = 0.984"), no unit tails or arrows, no Hangul, short."""
    text = latex_plain.plain(html)
    lhs, _, rhs = text.partition(" = ")
    return (text.count(" = ") == 1 and bool(re.match(r"[A-Za-zΑ-Ωα-ωΔ√]", lhs)) and len(lhs) <= 12
            and bool(re.search(r"[A-Za-zΑ-Ωα-ω]", rhs)) and re.search(r"[+−×·/√Σ]|<su", html.partition(" = ")[2])
            is not None and not re.search(r"[,→;:]", text) and not km.HANGUL.search(text)
            and len(text) <= config.KOSHA_FORMULA_MAX)


def _formulas(con, no: str, names: list[str]) -> list[dict]:
    """Readable verified formulas of one guide, best first: context names the term, numbered, page order."""
    pats = [km.pattern(n) for n in names]
    out = []
    for page, eq, latex, ctx in con.execute(
            "SELECT page_no, eq_no, latex, context FROM formulas WHERE guide_no = ? AND validation = 'glyph_match' "
            "AND latex IS NOT NULL ORDER BY page_no, y0", (no,)):
        html = latex_plain.to_html(latex)
        if not html:
            continue
        if not _readable(html):
            continue
        named = any(p.search(ctx or "") for p in pats)
        out.append({"html": html, "eq": eq or "", "page": page, "_rank": (not named, not eq, page)})
    out.sort(key=lambda f: f["_rank"])
    seen, res = set(), []
    for f in out:
        k = latex_plain.plain(f["html"]).replace(" ", "")
        if k not in seen:
            seen.add(k)
            res.append({x: f[x] for x in ("html", "eq", "page")})
    return res


def match_term(entry: dict, taken: dict, con, gs: dict, txt: dict, cache: dict) -> list[dict]:
    names = km.names(entry, taken)
    th = {no: h for no, h in _title_hits(names, gs).items() if _confirmed(no, h[1], names, txt)}
    xh = {no: h for no, h in _text_hits(names, con, txt, cache).items()
          if no not in th and _confirmed(no, h[1], names, txt)}
    # title matches first (closest subject, then newest), then text matches (most mentions, then newest)
    order = (sorted(th, key=lambda no: (-round(th[no][0], 1), -_day(gs[no]["date"]), no))
             + sorted(xh, key=lambda no: (-xh[no][0], -_day(gs[no]["date"]), no)))
    plain_names = [n for n, _ in names]
    out, n_fx = [], 0
    for no in order[:config.GLOSSARY_KOSHA_GUIDES]:
        g = gs[no]
        kind, name = ("title", th[no][1]) if no in th else ("text", xh[no][1])
        pats = [km.pattern(name)] + [km.pattern(n) for n in plain_names if n != name and km.usable(
            n, config.KOSHA_GENERIC_NAMES, config.KOSHA_FTS_MIN_HANGUL, config.KOSHA_MIN_LATIN)]
        ex = next((e for e in (km.excerpt(txt.get(no, ""), p, config.KOSHA_EXCERPT_MAX) for p in pats) if e), "")
        fx = []
        if kind == "title" and n_fx < config.KOSHA_FORMULAS:
            fx = _formulas(con, no, plain_names)[:config.KOSHA_FORMULAS - n_fx]
            n_fx += len(fx)
        out.append({**g, "match": kind, "name": name,
                    "score": round(th[no][0], 2) if kind == "title" else xh[no][0], "excerpt": ex, "formulas": fx})
    return out


def _day(d: str) -> int:
    return int(re.sub(r"\D", "", d)[:8] or 0)


# ---- freshness ----
def source_stamp() -> dict:
    st = {}
    for k, p in (("db", config.KOSHA_GUIDE_DB), ("index", config.KOSHA_GUIDE_INDEX)):
        s = os.stat(p)
        st[k] = [int(s.st_mtime), s.st_size]
    return st


def names_hash(entries: list[dict]) -> str:
    taken = km.primary_index(entries)
    rows = [[e["key"], km.names(e, taken)] for e in sorted(entries, key=lambda e: e["key"])]
    rows.append([MATCH_VERSION, sorted(config.KOSHA_GENERIC_NAMES)] + [
        getattr(config, k) for k in sorted(dir(config)) if k.startswith(("KOSHA_", "GLOSSARY_KOSHA"))
        and isinstance(getattr(config, k), (int, float))])
    return hashlib.sha256(json.dumps(rows, ensure_ascii=False).encode("utf-8")).hexdigest()[:16]


# ---- run ----
def export(entries: list[dict], out_path: str = config.KOSHA_GUIDES_JSON) -> dict:
    """Match every entry and write the JSON. Returns the written document."""
    t0 = time.time()
    con = connect(config.KOSHA_GUIDE_DB)
    try:
        gs = guides(con, config.KOSHA_GUIDE_INDEX)
        txt = texts(con, set(gs))
        cache: dict = {}
        taken = km.primary_index(entries)
        terms = {}
        for e in entries:
            m = match_term(e, taken, con, gs, txt, cache)
            if m:
                terms[e["key"]] = m
    finally:
        con.close()
    doc = {"version": MATCH_VERSION, "names_hash": names_hash(entries), "source": source_stamp(),
           "generated": time.strftime("%Y-%m-%dT%H:%M:%S"),
           "stats": {"entries": len(entries), "guides": len(gs), "terms_with_guides": len(terms),
                     "title_matched_terms": sum(any(g["match"] == "title" for g in v) for v in terms.values()),
                     "guide_links": sum(len(v) for v in terms.values()),
                     "formulas": sum(len(g["formulas"]) for v in terms.values() for g in v),
                     "seconds": round(time.time() - t0, 1)},
           "terms": terms}
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    tmp = out_path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(doc, fh, ensure_ascii=False, indent=1)
    os.replace(tmp, out_path)
    return doc


if __name__ == "__main__":
    with open(config.GLOSSARY_EXPORT_JSON, encoding="utf-8") as fh:
        ents = json.load(fh)["entries"]
    d = export(ents, sys.argv[1] if len(sys.argv) > 1 else config.KOSHA_GUIDES_JSON)
    print(json.dumps(d["stats"], ensure_ascii=False))
