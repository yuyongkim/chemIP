#!/usr/bin/env python
"""업계 화학물질 약어(EMC·DMC·DEC 등)를 chemical_aliases 에 별칭으로 넣는다 — 약어 검색 복구.

데이터: scripts/data/chemical_abbreviations.json. 약어 1개 → 후보 N개(다중 후보 + 우선순위 + 도메인).
  { "abbr": "AA", "aliases": ["대체표기"...], "candidates": [ {cas, name, domain, priority, note?}, ... ] }
  모호한 약어(EC/PC/BA/AA/AN/TEA)는 후보를 여러 개 두어 전부 검색되게 하고, priority 로 랭킹한다.
  cas 가 null 인 후보(예: polycarbonate)는 문서/배너용이라 별칭으로 넣지 않는다.

방식(가벼움): TerminologyDB() 안 씀(create_tables 교착 회피). 직접 연결 + busy_timeout, INSERT OR REPLACE 한 트랜잭션. 재실행 안전.
우선순위 → confidence: 1=0.98, 2=0.90, 3=0.82. 검색 랭킹에서 priority 1 후보가 위로 온다.

    python scripts/add_chem_abbreviations.py
"""
from __future__ import annotations
import json
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from backend.core.chemical_aliases import (  # noqa: E402
    clean_alias_value,
    normalize_alias,
    pick_canonical_chem_id,
)

DB = ROOT / "data" / "terminology.db"
DATA = ROOT / "scripts" / "data" / "chemical_abbreviations.json"
CONF = {1: 0.98, 2: 0.90, 3: 0.82}


def main() -> int:
    entries = json.loads(DATA.read_text(encoding="utf-8"))
    con = sqlite3.connect(str(DB), timeout=60)
    con.execute("PRAGMA busy_timeout=60000")
    cur = con.cursor()

    rows, skipped_null, missing = 0, 0, []
    for e in entries:
        abbrs = [e["abbr"], *(e.get("aliases") or [])]
        for cand in e["candidates"]:
            cas = cand.get("cas")
            if not cas:
                skipped_null += 1
                continue
            meta = cur.execute(
                "SELECT id, cas_no, description, source FROM chemical_terms WHERE cas_no=? LIMIT 1", (cas,)
            ).fetchone()
            if not meta:
                missing.append((cas, cand.get("name"), e["abbr"]))
                continue
            row_id, cas_no, description, source = meta
            canonical_id = pick_canonical_chem_id(row_id=int(row_id or 0), description=description, cas_no=cas_no, source=source)
            conf = CONF.get(int(cand.get("priority", 1)), 0.9)
            for abbr in abbrs:
                alias_clean = clean_alias_value(abbr)
                alias_norm = normalize_alias(alias_clean)
                if not alias_norm:
                    continue
                cur.execute(
                    """INSERT OR REPLACE INTO chemical_aliases
                       (canonical_id, alias, alias_norm, alias_type, chem_name, name_en, cas_no, source, confidence, updated_at)
                       VALUES (?, ?, ?, 'abbreviation', ?, '', ?, 'abbr', ?, CURRENT_TIMESTAMP)""",
                    (canonical_id, alias_clean, alias_norm, cand.get("name", ""), cas_no or cas, conf),
                )
                rows += 1
    con.commit()
    con.close()
    print(f"약어 {len(entries)} · 별칭 행 {rows} 삽입 · null후보 스킵 {skipped_null} · 물질 못찾음 {len(missing)}")
    for m in missing:
        print("  미발견:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
