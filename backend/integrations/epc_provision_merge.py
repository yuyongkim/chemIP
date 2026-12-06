"""Merges EPC per-index hits into one ranked provision list (pure functions, no network).

Scores are not comparable across indexes (EPC ranks within each index only), so the order comes from the source
table (`epc_sources.EPC_SOURCES`: statutory text first), and inside one source matched hits come before dense-only
ones in the service's order. One hit per provision reference across all sources; per-source and total caps.
"""
from __future__ import annotations

import re
from typing import Any, Iterable, Mapping, Sequence

from backend.integrations.epc_sources import Source

SNIPPET_CHARS = 600
_MIN_TERM = 3
_ECFR_SECTION = re.compile(r"^(\d+)\s+CFR\s+(\d+)\.(\d+[A-Za-z0-9-]*)")
_ECFR_PART = re.compile(r"^(\d+)\s+CFR\s+(?:Part\s+)?(\d+)\b")
_KOSHA_INTERNAL_ID = re.compile(r"^KOSHA\d+_")


def _squash(text: Any) -> str:
    return " ".join(str(text or "").split())


def query_terms(query: str) -> list[str]:
    """Casefolded words of the search query long enough to count as naming the substance."""
    return [t.casefold() for t in query.split() if len(t) >= _MIN_TERM]


def is_match(raw: Mapping[str, Any], terms: Sequence[str]) -> bool:
    """True when the lexical index found the hit, or its excerpt/title/reference names a query term.

    Hybrid hits carry lexical_rank (None = only the dense model returned it); a hit without the key came from
    lexical search and matched by definition."""
    if raw.get("lexical_rank", 0) is not None:
        return True
    text = " ".join(_squash(raw.get(k)) for k in ("snippet", "instrument_title", "reference_code")).casefold()
    return any(t in text for t in terms)


def ecfr_url(reference: str) -> str:
    """eCFR page for a legacy eCFR reference ("40 CFR 302.4 [table]", "29 CFR 1910.1000(a)"), else ""."""
    m = _ECFR_SECTION.match(reference or "")
    if m:
        return f"https://www.ecfr.gov/current/title-{m.group(1)}/section-{m.group(2)}.{m.group(3)}"
    m = _ECFR_PART.match(reference or "")
    return f"https://www.ecfr.gov/current/title-{m.group(1)}/part-{m.group(2)}" if m else ""


def normalize_hit(source: Source, raw: Mapping[str, Any]) -> dict[str, Any]:
    """Service hit -> panel hit (same keys as before, plus source code and layer)."""
    reference, instrument = _squash(raw.get("reference_code")), _squash(raw.get("instrument_title"))
    if _KOSHA_INTERNAL_ID.match(reference):     # KOSHA law rows: internal id, the title is the readable reference
        reference, instrument = instrument, ""
    url = raw.get("source_url") or (ecfr_url(reference) if source.code == "us" else "")
    return {
        "reference": reference, "instrument": instrument,
        "amended_on": raw.get("amended_on") or "", "language": raw.get("language") or "",
        "authoritative": raw.get("authoritative"),
        "snippet": _squash(raw.get("snippet"))[:SNIPPET_CHARS],
        "source_url": url or "",
        "source": source.code, "layer": source.layer,
    }


def _ordered(source: Source, raws: Iterable[Mapping[str, Any]], terms: Sequence[str]) -> list[Mapping[str, Any]]:
    matched, unmatched = [], []
    for raw in raws:
        (matched if is_match(raw, terms) else unmatched).append(raw)
    return matched if source.needs_match else matched + unmatched


def _dedupe_key(hit: Mapping[str, Any]) -> str:
    return (hit["reference"] or hit["snippet"][:120]).casefold()


def merge_hits(sources: Sequence[Source], results: Mapping[str, Sequence[Mapping[str, Any]]],
               query: str, total_cap: int) -> list[dict[str, Any]]:
    """Hits of all sources in table order: per-source cap, one per reference/excerpt, at most total_cap."""
    terms, seen, out = query_terms(query), set(), []
    for source in sources:
        kept = 0
        for raw in _ordered(source, results.get(source.code) or (), terms):
            if kept >= source.cap or len(out) >= total_cap:
                break
            hit = normalize_hit(source, raw)
            keys = {k for k in (_dedupe_key(hit), hit["snippet"][:120].casefold()) if k}
            if seen & keys:
                continue
            seen |= keys
            out.append(hit)
            kept += 1
    return out
