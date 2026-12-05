"""Which EPC engineering indexes the "근거 조문" panel searches per ChemIP country (data table, defined only here).

EPC's own site picks indexes per country in `frontend/lib/jurisdictions/codes.ts` `codesForCountry`: the country's own
corpus, its supplement pack, `permit_<iso3>` and `deep_<iso3>`. ChemIP uses the same codes (the service drops codes it has
no index for). EU-regime countries do not add `eu` here: ChemIP has a separate EU jurisdiction.

Each source: code (as POST /jurisdictions/query takes it), layer (screen label key, product_labels.jsx
`intl.provisions.layers`), cap (hits kept from it), needs_match (drop hits only the dense model found and whose
excerpt does not name the substance — keeps large guidance/permit corpora from adding unrelated text).
The first source of a country is its statutory text: shown first, and kept unfiltered as before.
"""
from __future__ import annotations

from typing import NamedTuple


class Source(NamedTuple):
    code: str
    layer: str
    cap: int
    needs_match: bool


# bump when the merge rules or the table change: pv/<CAS>.json answers with another version are asked again
SEARCH_VERSION = 2
REQUEST_TOP_K = 6      # hits asked per index; the caps below then trim
TOTAL_CAP = 10         # hits per answer after merging all indexes of a country


def _statute(code: str) -> Source:
    return Source(code, "statute", 4, False)


def _statute_extra(code: str) -> Source:
    return Source(code, "statute", 3, True)


def _technical(code: str) -> Source:
    return Source(code, "technical", 2, True)


def _permit(code: str) -> Source:
    return Source(code, "permit", 2, True)


# ChemIP jurisdiction (intl_regions.jsx INTL_JURISDICTIONS) -> indexes, in screen order
EPC_SOURCES: dict[str, tuple[Source, ...]] = {
    "KR": (_statute("kor"), Source("kr", "kosha", 3, True), _technical("deep_kor"), _permit("permit_kor")),
    "US": (_statute("usa"), Source("us", "ecfr", 3, True), _technical("deep_usa"), _permit("permit_usa")),
    "EU": (_statute("eu"), _technical("deep_eu")),
    "NL": (_statute("nld"), _technical("deep_nld"), _permit("permit_nld")),
    "MX": (_statute("mex"), _permit("permit_mex")),
    "IN": (_statute("india"), _permit("permit_ind")),
    "PK": (_statute("pak"), _permit("permit_pak")),
    "VN": (_statute("vnm"), _permit("permit_vnm")),
    "CN": (_statute("cn"), _permit("permit_chn")),
    "JP": (_statute("jp"), _statute_extra("jpn"), _technical("deep_jpn"), _permit("permit_jpn")),
    "AU": (_statute("aus"), _technical("deep_aus"), _permit("permit_aus")),
    "TW": (_statute("twn"), _permit("permit_twn")),
    "SG": (_statute("sgp"), _permit("permit_sgp")),
    "CA": (_statute("can"), _technical("deep_can"), _permit("permit_can")),
    "GB": (_statute("gbr"), _technical("deep_gbr"), _permit("permit_gbr")),
    "CH": (_statute("che"), _permit("permit_che")),
    "TR": (_statute("tur"), _permit("permit_tur")),
    "SA": (_statute("sau"), _permit("permit_sau")),
}


def sources_for(country: str) -> tuple[Source, ...]:
    return EPC_SOURCES.get((country or "").upper(), ())


def codes_for(country: str) -> list[str]:
    return [s.code for s in sources_for(country)]
