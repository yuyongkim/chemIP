r"""MSDS 드문 문장 영어표 → 물질별 조각 파일(frontend/public/chemip/assets/msds/tail/XX.json).

입력: data/msds_en/tail_en_v1.json  {"<KOSHA 원문 한 줄>": "<영어>"} (5종 미만에서 나오는 줄, 2026-11-20 번역)
      정적 물질 파일 p/<chem_id>.json (scripts/static_export/config.PAGES_DIR) — 어느 물질에 어느 줄이 있는지
출력: tail/XX.json  { "<chem_id>": { "<원문 줄>": "<영어>" } }, XX = chem_id 의 FNV-1a 32비트 해시 하위 8비트(16진 두 자리).
      같은 해시를 api_msds_en.jsx 의 msdsTailBucket 이 계산한다 — 둘을 같이 고칠 것.
실행: python -I -B -X utf8 scripts/msds_en/build_tail_shards.py   (G:\MSDS 에서)
"""
import gzip
import json
import os
import sys
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, "scripts", "static_export"))
import config  # noqa: E402

TAIL_SRC = os.path.join(ROOT, "data", "msds_en", "tail_en_v1.json")
OUT_DIR = os.path.join(ROOT, "frontend", "public", "chemip", "assets", "msds", "tail")
BUCKETS = 256


def bucket(chem_id: str) -> str:
    h = 0x811C9DC5
    for ch in chem_id:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h & (BUCKETS - 1):02x}"


def read_page(path: str):
    raw = open(path, "rb").read()
    if raw[:2] == b"\x1f\x8b":
        raw = gzip.decompress(raw)
    return json.loads(raw)


def page_lines(path: str):
    page = read_page(path)
    detail = page.get("detail") if page.get("detail_status") == 200 else None
    if not detail:
        return None, []
    lines = []
    for sec in detail.get("sections") or []:
        for it in sec.get("content") or []:
            v = it.get("itemDetail")
            if v:
                lines.extend(p.strip() for p in str(v).split("|"))
    return page.get("chem_id"), lines


def main() -> None:
    tail = json.load(open(TAIL_SRC, encoding="utf-8"))
    files = [os.path.join(config.PAGES_DIR, f) for f in os.listdir(config.PAGES_DIR)
             if f.endswith(".json") and not f.endswith(".x.json")]
    shards = {f"{i:02x}": {} for i in range(BUCKETS)}
    with ThreadPoolExecutor(16) as ex:
        for chem_id, lines in ex.map(page_lines, files, chunksize=200):
            hit = {l: tail[l] for l in lines if l in tail}
            if chem_id and hit:
                shards[bucket(chem_id)][chem_id] = hit
    os.makedirs(OUT_DIR, exist_ok=True)
    total = 0
    for key, body in shards.items():
        with open(os.path.join(OUT_DIR, f"{key}.json"), "w", encoding="utf-8") as fh:
            json.dump(body, fh, ensure_ascii=False, separators=(",", ":"))
        total += os.path.getsize(os.path.join(OUT_DIR, f"{key}.json"))
    n_chem = sum(len(b) for b in shards.values())
    print(json.dumps({"tail_lines": len(tail), "substances": n_chem, "bytes": total,
                      "max_shard": max(os.path.getsize(os.path.join(OUT_DIR, f"{k}.json")) for k in shards)}))


if __name__ == "__main__":
    main()
