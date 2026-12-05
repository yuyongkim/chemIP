"""Fetch structure strings (SMILES) from PubChem for the CIDs ChemIP shows, into a local cache file.

    python -B G:\\MSDS\\scripts\\portal_build\\pubchem_smiles.py [--limit N] [--batch 200]

Input:  data/pubchem_cache/cas_cid_map.json (CAS -> CID), restricted to the CAS universe (identifiers.cas_universe).
Output: data/pubchem_cache/cid_smiles.json  {cid: {"smiles": isomeric, "conn": connectivity, "inchikey": key}}.
        Read by scripts/static_export/structures.mjs (RDKit.js drawing + fingerprints) -> data/struct_cache/structures.json
        -> portal_facts.py f/<CAS>.json "structure", and g/struct_index.json / g/struct_pat.json (CONTRACT.md).

PubChem PUG REST property table (POST, comma-separated CIDs). PubChem's usage policy: at most 5 requests per second;
this script sleeps between requests (REQ_GAP) and resumes: CIDs already in the cache are not asked again.
"SMILES" = isomeric (stereo kept) and "ConnectivitySMILES" = no stereo, the 2025 PubChem names
(the older CanonicalSMILES/IsomericSMILES names are still accepted as aliases).
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import portal_db  # noqa: E402
from identifiers import PUBCHEM_MAP, cas_universe  # noqa: E402
from cas_utils import is_cas  # noqa: E402

CACHE = os.path.join(portal_db.PROJECT, "data", "pubchem_cache", "cid_smiles.json")
URL = "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/property/SMILES,ConnectivitySMILES,InChIKey/JSON"
UA = "ChemIP-structure-cache/1.0 (static export; contact via chemip.org)"
REQ_GAP = 0.35      # seconds between requests (< 3 per second)
RETRIES = 4


def wanted_cids() -> list[str]:
    with open(PUBCHEM_MAP, encoding="utf-8") as fh:
        cmap = json.load(fh)
    universe = cas_universe()
    return sorted({str(cid) for cas, cid in cmap.items() if cid and is_cas(cas) and cas in universe}, key=int)


def load_cache(path: str = CACHE) -> dict:
    if not os.path.exists(path):
        return {}
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def save_cache(data: dict, path: str = CACHE) -> None:
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    os.replace(tmp, path)


def fetch_batch(cids: list[str]) -> dict:
    body = urllib.parse.urlencode({"cid": ",".join(cids)}).encode()
    for attempt in range(RETRIES):
        req = urllib.request.Request(URL, data=body, headers={"User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded"})
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                rows = json.load(r).get("PropertyTable", {}).get("Properties", [])
            out = {}
            for p in rows:
                smi = p.get("SMILES") or p.get("IsomericSMILES") or ""
                conn = p.get("ConnectivitySMILES") or p.get("CanonicalSMILES") or smi
                if p.get("CID") and smi:
                    out[str(p["CID"])] = {"smiles": smi, "conn": conn, "inchikey": p.get("InChIKey", "")}
            return out
        except urllib.error.HTTPError as e:
            if e.code in (400, 404) and len(cids) > 1:   # one bad CID fails the batch: split it
                half = len(cids) // 2
                return {**fetch_batch(cids[:half]), **fetch_batch(cids[half:])}
            if e.code in (400, 404):
                return {}
            wait = 5 * (attempt + 1)
        except (urllib.error.URLError, TimeoutError):
            wait = 5 * (attempt + 1)
        time.sleep(wait)
    raise SystemExit(f"PubChem failed {RETRIES} times for a batch starting at CID {cids[0]}")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--batch", type=int, default=200)
    ap.add_argument("--limit", type=int, default=0, help="only this many missing CIDs (trial run)")
    a = ap.parse_args()
    cids = wanted_cids()
    cache = load_cache()
    todo = [c for c in cids if c not in cache]
    if a.limit:
        todo = todo[: a.limit]
    print(f"CIDs in universe {len(cids)}, cached {len(cids) - len([c for c in cids if c not in cache])}, to fetch {len(todo)}")
    for i in range(0, len(todo), a.batch):
        cache.update(fetch_batch(todo[i:i + a.batch]))
        if (i // a.batch) % 10 == 9:
            save_cache(cache)
        time.sleep(REQ_GAP)
    save_cache(cache)
    got = sum(1 for c in cids if c in cache)
    print(f"done: {got}/{len(cids)} CIDs have SMILES -> {CACHE}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
