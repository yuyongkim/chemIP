"""질문하기(assistant)용 용어사전 자료를 만든다 — ChemIP 용어사전(정의·실무 활용·FAQ)을 답변 근거로 쓰기 위해.

    python -I -B -X utf8 G:\\MSDS\\scripts\\assistant_glossary_export.py

SPA 용어 모듈을 돌려 내보내는 scripts/seo_pages/glossary_export.cjs 결과를 읽어 data/assistant/glossary.json 으로 줄여 쓴다
(백엔드 backend/integrations/assistant_glossary.py 가 읽는다). 용어 자료가 바뀌면 다시 돌리고 백엔드를 재시작한다.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEO = os.path.join(ROOT, "scripts", "seo_pages")
sys.path.insert(0, SEO)  # -I does not add script dirs

import config  # noqa: E402  (scripts/seo_pages/config.py: page threshold, site URL)
import glossary_pages  # noqa: E402  (slug, has_page)

OUT = os.path.join(ROOT, "data", "assistant", "glossary.json")


def side(e: dict, lang: str) -> dict:
    s, g = e.get(lang) or {}, ((e.get("guide") or {}).get(lang) or {})
    return {"term": s.get("term") or "", "alias": [a for a in (s.get("alias") or []) if a], "def": s.get("def") or "",
            "use": g.get("use") or [], "faq": g.get("faq") or []}


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, "glossary.json")
        subprocess.run(["node", os.path.join(SEO, "glossary_export.cjs"), path], check=True, capture_output=True)
        data = json.load(open(path, encoding="utf-8"))
    rows = []
    for e in data["entries"]:
        page = glossary_pages.has_page(e)
        rows.append({"key": e["key"], "abbr": e.get("abbr") or "", "ko": side(e, "ko"), "en": side(e, "en"),
                     "url_ko": config.SITE + glossary_pages.term_path(e["key"], "ko") if page
                     else f"{config.SITE}/?view=glossary&term={e['key']}",
                     "url_en": config.SITE + glossary_pages.term_path(e["key"], "en") if page
                     else f"{config.SITE}/?view=glossary&term={e['key']}&lang=en"})
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump({"v": 1, "entries": rows}, fh, ensure_ascii=False)
    print(json.dumps({"entries": len(rows), "out": OUT}))


if __name__ == "__main__":
    main()
