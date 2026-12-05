"""KOSHA Guides per glossary term for the term pages (2026-12-06): reads config.KOSHA_GUIDES_JSON, refreshing it first
when the EPC KOSHA Guide DB is there and the stored file is missing or out of date (kosha_guides_export.py).

- DB and JSON present: the JSON is reused while its source stamp (DB and index size/mtime) and names hash (term names,
  matching rules and limits) still match; otherwise it is rebuilt (~2 minutes).
- DB missing: the stored JSON is reused as it is.
- both missing: no guides, so no "관련 KOSHA 기술지침" section.
"""
from __future__ import annotations

import json
import os

import config
import kosha_guides_export


def _read(path: str) -> dict | None:
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return None


def _sources_present() -> bool:
    return os.path.isfile(config.KOSHA_GUIDE_DB) and os.path.isfile(config.KOSHA_GUIDE_INDEX)


def load(entries: list[dict], path: str = config.KOSHA_GUIDES_JSON, log=None) -> dict[str, list[dict]]:
    """Term key -> guides (code, title, year, url, match, excerpt, formulas), best first."""
    doc = _read(path)
    if _sources_present():
        fresh = (doc is not None and doc.get("version") == kosha_guides_export.MATCH_VERSION
                 and doc.get("source") == kosha_guides_export.source_stamp()
                 and doc.get("names_hash") == kosha_guides_export.names_hash(entries))
        if not fresh:
            doc = kosha_guides_export.export(entries, path)
            if log:
                log(f"kosha guides re-exported {doc['stats']}")
    elif log:
        log("kosha guides: EPC DB missing, " + ("stored JSON reused" if doc else "no section"))
    return (doc or {}).get("terms", {})
