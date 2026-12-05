"""Related accident cases on substance pages: for each page CAS, a few incident records from the Chem_Eng incident DB
(US CSB, EU eMARS, KOSHA 국내재해사례, 화학물질안전원 화학사고, US EPA RMP), text kept as recorded (only whitespace and
cut length change). Same tables and CAS join as backend/integrations/incident_store.py (the live app's panel).

Source: config.INCIDENTS_DB, opened read-only (mode=ro). Missing file = no section (the build does not fail).
Choice per page and language: written accounts before one-liners before structured records
(config.INCIDENT_SOURCE_RANK), newest first, at most config.INCIDENTS_PER_PAGE. English pages get only records with no
Hangul in any shown text (CSB, eMARS, RMP), so en_check.py stays clean.
"""
from __future__ import annotations

import datetime as dt
import os
import re
import sqlite3
from collections import Counter, defaultdict

import config
import localize

_LOST_MIDDOT = re.compile(r"(?<=[가-힣])\?(?=[가-힣])")  # NICS source lost its middle dots as '?' (incident_store.py)
_SPACE_COMMA = re.compile(r"\s+,")
_SENTENCE_END = re.compile(r"[.!?。](?=\s|$)")
_DATE = re.compile(r"^(\d{4})(-\d{2}){0,2}$")


# ---- pure helpers ----

def clean(text: str | None) -> str:
    """Whitespace collapsed, lost middle dots restored; nothing else changes."""
    return _SPACE_COMMA.sub(",", _LOST_MIDDOT.sub("·", " ".join((text or "").split())))


def shorten(text: str, limit: int) -> str:
    """Text cut to at most `limit` characters (+ "…") at the last sentence end in the second half, else at a word."""
    if len(text) <= limit:
        return text
    cut = text[:limit]
    ends = [m.end() for m in _SENTENCE_END.finditer(cut)]
    if ends and ends[-1] >= limit // 2:
        return cut[:ends[-1]] + " …"
    space = cut.rfind(" ")
    if space >= limit // 2:
        cut = cut[:space]
    return cut.rstrip(" ,;:·-") + "…"


def valid_date(value: str | None, year_max: int) -> str:
    """The date if it looks like YYYY[-MM[-DD]] with a plausible year, else '' (RMP has typos such as 2202)."""
    v = (value or "").strip()
    m = _DATE.match(v)
    return v if m and 1900 <= int(m.group(1)) <= year_max else ""


def case(row: dict, causes: list[str], url_shares: Counter, year_max: int) -> dict | None:
    """One incident row -> the fields a page shows; None when there is nothing safe to show."""
    title, summary = clean(row["title"]), clean(row["summary"])
    if not (title or summary) or "�" in title + summary:
        return None
    date, kind = valid_date(row["date"], year_max), "event"
    if not date and not row["date"]:
        date, kind = valid_date(row["report_date"], year_max), "report"
    if row["date"] and not date:
        return None  # a recorded but impossible event date: the record text repeats it, so leave the record out
    url = row["url"] or row["report_url"] or ""
    if url_shares[url] > config.INCIDENT_URL_SHARED_MAX:
        url = ""
    return {
        "id": row["id"], "source": row["source"], "title": title or shorten(summary, 80),
        "date": date, "date_kind": kind if date else "",
        "place": clean(row["location"]) if row["source"] in config.INCIDENT_PLACE_SOURCES else "",
        "summary": shorten(summary, config.INCIDENT_SUMMARY_MAX) if summary and summary != title else "",
        "causes": [shorten(c, config.INCIDENT_CAUSE_MAX) for c in causes], "url": url,
        "rank": config.INCIDENT_SOURCE_RANK.get(row["source"], 9) if summary else 9,
    }


def is_english(c: dict) -> bool:
    return not localize.has_hangul(" ".join([c["title"], c["summary"], c["place"], *c["causes"]]))


def pick(cases: list[dict], limit: int) -> list[dict]:
    """Preferred records first (rank), newest first inside a rank; ids break ties so builds are stable."""
    ordered = sorted(cases, key=lambda c: c["id"])
    ordered.sort(key=lambda c: c["date"], reverse=True)
    ordered.sort(key=lambda c: c["rank"])
    return ordered[:limit]


def per_language(cases: list[dict], limit: int) -> dict:
    """{'ko': {total, items}, 'en': {total, items}}; a language with no record is left out."""
    out = {}
    for lang, pool in (("ko", cases), ("en", [c for c in cases if is_english(c)])):
        if pool:
            out[lang] = {"total": len(pool), "items": [{k: v for k, v in c.items() if k != "rank"} for c in pick(pool, limit)]}
    return out


# ---- reading (read-only) ----

def _connect() -> sqlite3.Connection | None:
    if not os.path.exists(config.INCIDENTS_DB):
        return None
    conn = sqlite3.connect(f"file:{config.INCIDENTS_DB.replace(os.sep, '/')}?mode=ro", uri=True)
    conn.row_factory = sqlite3.Row
    return conn


def _incident_ids(conn: sqlite3.Connection, cas_set: set[str]) -> dict[str, set[str]]:
    out: dict[str, set[str]] = defaultdict(set)
    # text-matched links (method "text") only for sources without reported substances (config.INCIDENT_TEXT_LINK_SOURCES):
    # eMARS/NICS/RMP records list their substances, so a name found in their text is usually a passing mention.
    for cas, iid, method, src in conn.execute("SELECT ch.cas, ic.incident_id, ic.method, i.source FROM incident_chemical ic "
                                              "JOIN chemical ch ON ch.id = ic.chemical_id JOIN incident i ON i.id = ic.incident_id "
                                              "WHERE ch.cas <> ''"):
        if cas in cas_set and (method != "text" or src in config.INCIDENT_TEXT_LINK_SOURCES):
            out[cas].add(iid)
    return out


def _causes(conn: sqlite3.Connection, ids: set[str]) -> dict[str, list[str]]:
    """incident id -> up to config.INCIDENT_CAUSES distinct short cause lines, best kind first."""
    order = {kc: i for i, kc in enumerate(config.INCIDENT_CAUSE_KINDS)}
    found: dict[str, list[tuple[int, int, str]]] = defaultdict(list)
    for iid, kind, cat, cid, text in conn.execute("SELECT incident_id, kind, category, id, text FROM cause WHERE text <> ''"):
        if iid in ids and (kind, cat) in order:
            t = clean(text)
            if t and t.lower() not in config.INCIDENT_CAUSE_SKIP:
                found[iid].append((order[(kind, cat)], cid, t))
    out = {}
    for iid, rows in found.items():
        seen, lines = set(), []
        for _, _, t in sorted(rows):
            if t.lower() not in seen:
                seen.add(t.lower())
                lines.append(t)
        out[iid] = lines[:config.INCIDENT_CAUSES]
    return out


def _sources(conn: sqlite3.Connection) -> dict[str, str]:
    """source name -> homepage (the DB's own source table)."""
    return {r["name"]: r["homepage"] or "" for r in conn.execute("SELECT name, homepage FROM source")}


def load(cas_set: set[str]) -> dict[str, dict]:
    """CAS -> {'ko': {total, items}, 'en': {total, items}, 'sources': {name: homepage}}; only CAS with a case to show."""
    conn = _connect()
    if conn is None:
        return {}
    try:
        by_cas = _incident_ids(conn, set(cas_set))
        ids = set().union(*by_cas.values()) if by_cas else set()
        rows = {r["id"]: dict(r) for r in conn.execute(
            "SELECT id, source, title, date, report_date, location, summary, url, report_url FROM incident") if r["id"] in ids}
        url_shares = Counter(r["url"] or r["report_url"] or "" for r in conn.execute("SELECT url, report_url FROM incident"))
        url_shares[""] = 0
        causes = _causes(conn, ids)
        homepages = _sources(conn)
    finally:
        conn.close()
    year_max = dt.date.today().year
    out = {}
    for cas, iids in by_cas.items():
        cases = [c for c in (case(rows[i], causes.get(i, []), url_shares, year_max) for i in sorted(iids) if i in rows) if c]
        langs = per_language(cases, config.INCIDENTS_PER_PAGE)
        if langs:
            used = {c["source"] for v in langs.values() for c in v["items"]}
            out[cas] = {**langs, "sources": {s: homepages.get(s, "") for s in sorted(used)}}
    return out
