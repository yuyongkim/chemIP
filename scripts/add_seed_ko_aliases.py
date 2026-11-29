#!/usr/bin/env python
"""시드(frontend/lib/chemip-seed.ts)의 한글명을 chemical_aliases 에 별칭으로 넣는다 — 한글 검색 복구.

배경: KOSHA 원본 이름이 영문(예: Ethanol)인 물질은 한글명이 DB name 에 없어 "에탄올" 로 검색해도 안 잡힌다.
방식(가벼움): TerminologyDB() 를 쓰지 않는다(그 초기화가 2.5GB DB 에 create_tables 를 돌려 백엔드와 교착한다).
  대신 직접 연결 + busy_timeout 으로, 정규화 함수만 빌려 INSERT OR REPLACE 를 한 트랜잭션으로 넣는다. 재실행 안전.

    python scripts/add_seed_ko_aliases.py
"""
from __future__ import annotations
import re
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
SEED_TS = ROOT / "frontend" / "lib" / "chemip-seed.ts"


def load_seed() -> list[tuple[str, str]]:
    return re.findall(r'cas:\s*"([^"]+)",\s*ko:\s*"([^"]+)"', SEED_TS.read_text(encoding="utf-8"))


def main() -> int:
    seed = load_seed()
    con = sqlite3.connect(str(DB), timeout=60)  # busy_timeout 60s: 백엔드의 짧은 쓰기 락을 기다린다
    con.execute("PRAGMA busy_timeout=60000")
    cur = con.cursor()

    rows = 0
    missing = []
    skipped = 0
    for cas, ko in seed:
        meta = cur.execute(
            "SELECT id, cas_no, description, source FROM chemical_terms WHERE cas_no=? LIMIT 1", (cas,)
        ).fetchone()
        if not meta:
            missing.append((cas, ko))
            continue
        row_id, cas_no, description, source = meta
        canonical_id = pick_canonical_chem_id(row_id=int(row_id or 0), description=description, cas_no=cas_no, source=source)

        variants = {ko.strip(), ko.split("(")[0].strip()}
        variants = {v for v in variants if v and re.search(r"[가-힣]", v)}
        if not variants:
            skipped += 1
            continue
        for alias in sorted(variants):
            alias_clean = clean_alias_value(alias)
            alias_norm = normalize_alias(alias_clean)
            if not alias_norm:
                continue
            cur.execute(
                """INSERT OR REPLACE INTO chemical_aliases
                   (canonical_id, alias, alias_norm, alias_type, chem_name, name_en, cas_no, source, confidence, updated_at)
                   VALUES (?, ?, ?, 'common', '', '', ?, 'seed_ko', 0.99, CURRENT_TIMESTAMP)""",
                (canonical_id, alias_clean, alias_norm, cas_no or cas),
            )
            rows += 1
    con.commit()
    con.close()
    print(f"시드 {len(seed)}종 · 별칭 행 {rows} 삽입 · 한글없음 {skipped} · 물질 못찾음 {len(missing)}")
    for m in missing[:20]:
        print("  미발견:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
