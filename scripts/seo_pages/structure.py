"""Drawn structures on substance pages: one SVG file per substance (/struct/<CAS>.svg) and the SMILES / InChIKey shown
next to it. Nothing is computed here; the drawings come from the structure-search build.

Sources (built by scripts/static_export/structures.mjs, see project README "구조식"):
  config.STRUCT_JSON    CAS -> {smiles, svg}  (no svg for very long SMILES)
  config.STRUCT_INDEX   rows [CAS, link, name_ko, name_en, smiles, inchikey, morgan] (gzip) -> InChIKey
Both missing = pages render without the section (the build does not fail).
"""
from __future__ import annotations

import gzip
import json
import os

import config


def _read_json(path: str):
    with open(path, "rb") as fh:
        raw = fh.read()
    if raw[:2] == b"\x1f\x8b":
        raw = gzip.decompress(raw)
    return json.loads(raw.decode("utf-8"))


def _inchikeys() -> dict[str, str]:
    if not os.path.exists(config.STRUCT_INDEX):
        return {}
    idx = _read_json(config.STRUCT_INDEX)
    f = idx["fields"]
    ci, ki = f.index("CAS"), f.index("inchikey")
    return {r[ci]: r[ki] for r in idx["rows"] if r[ki]}


def load() -> dict[str, dict]:
    """CAS -> {smiles, inchikey, svg}; only substances that have a drawing."""
    if not os.path.exists(config.STRUCT_JSON):
        return {}
    keys = _inchikeys()
    out = {}
    for cas, s in _read_json(config.STRUCT_JSON).items():
        if s.get("svg") and s.get("smiles"):
            out[cas] = {"smiles": s["smiles"], "inchikey": keys.get(cas, ""), "svg": s["svg"]}
    return out


def svg_path(cas: str) -> str:
    """URL path of the drawing (served from the Pages root)."""
    return f"{config.STRUCT_BASE}{cas}.svg"


def svg_file(cas: str) -> str:
    return os.path.join(config.OUT, config.STRUCT_DIR, f"{cas}.svg")
