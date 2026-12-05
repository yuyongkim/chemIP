"""질문하기 — 질문에 나온 용어의 ChemIP 용어사전 항목(정의·실무 활용·FAQ)을 근거로 더한다.

2026-12-06: "TWA와 STEL 차이" 같은 기본 용어 질문에 Chem_Eng 검색 자료만으로는 "찾지 못했습니다"가 나왔다. 용어사전 893개
(정의·실무 활용·FAQ, 법령·KOSHA 근거 표기)를 근거 맨 앞에 둔다. 자료: data/assistant/glossary.json
(scripts/assistant_glossary_export.py 가 SPA 용어 모듈에서 만든다). 매칭·변환은 순수 함수, 파일 읽기는 load() 하나.
"""
from __future__ import annotations

import json
import logging
import os
import re
from functools import lru_cache

from backend.integrations.assistant_filter import Evidence
from backend.integrations.assistant_policy import ALLOWED_SOURCES, SNIPPET_MAX_CHARS

logger = logging.getLogger(__name__)

GLOSSARY_FILE = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
                             "data", "assistant", "glossary.json")
GLOSSARY_POLICY = next(s for s in ALLOWED_SOURCES if s.source == "chemip" and s.source_type == "glossary")
GLOSSARY_MAX_TERMS = 3
NAME_MIN_CHARS = 2          # 한 글자 이름은 맞추지 않는다
LATIN_MIN_CHARS = 3         # 영문 이름·약어는 3자 이상, 단어 경계로만
_PAREN = re.compile(r"\s*\(([^()]*)\)")


def names(entry: dict) -> set[str]:
    """한 항목의 찾을 이름들: 용어(괄호 앞·괄호 안 약어), 별칭, 영어 용어, 약어. 소문자."""
    out: set[str] = set()
    for lang in ("ko", "en"):
        s = entry.get(lang) or {}
        for raw in [s.get("term") or "", *(s.get("alias") or [])]:
            base = _PAREN.sub("", raw).strip()
            out.add(base)
            out.update(m.strip() for m in _PAREN.findall(raw))
    if entry.get("abbr"):
        out.add(entry["abbr"])
    return {n.lower() for n in out if n and len(n) >= NAME_MIN_CHARS}


def _hit(name: str, q: str) -> bool:
    if re.fullmatch(r"[a-z0-9 .\-/]+", name):
        return len(name) >= LATIN_MIN_CHARS and re.search(rf"(?<![a-z0-9]){re.escape(name)}(?![a-z0-9])", q) is not None
    return name in q


def match(question: str, entries: list[dict], limit: int = GLOSSARY_MAX_TERMS) -> list[dict]:
    """질문에 이름이 나온 항목, 맞은 이름이 긴 것부터, 최대 limit 개. 순수 함수."""
    q = (question or "").lower()
    scored = []
    for e in entries:
        hits = [n for n in names(e) if _hit(n, q)]
        if hits:
            scored.append((max(len(n) for n in hits), e))
    scored.sort(key=lambda t: -t[0])
    return [e for _, e in scored[:limit]]


def to_evidence(entry: dict, lang: str) -> Evidence | None:
    """항목 → 근거 하나(그 언어 정의 + 실무 활용 + FAQ 답). 순수 함수."""
    s = entry.get(lang) or entry.get("ko") or {}
    if not s.get("def"):
        return None
    parts = [s["def"], *s.get("use", [])[:2], *(f"{f.get('q', '')} {f.get('a', '')}" for f in s.get("faq", [])[:2])]
    title = ("ChemIP glossary: " if lang == "en" else "ChemIP 용어사전: ") + (s.get("term") or entry.get("key", ""))
    return Evidence(source=GLOSSARY_POLICY.source, source_type=GLOSSARY_POLICY.source_type, title=title,
                    snippet=" ".join(p.strip() for p in parts if p and p.strip())[:SNIPPET_MAX_CHARS],
                    reference=entry.get("key", ""), url=entry.get("url_en" if lang == "en" else "url_ko") or "",
                    policy=GLOSSARY_POLICY)


@lru_cache(maxsize=1)
def load() -> tuple[dict, ...]:
    try:
        with open(GLOSSARY_FILE, encoding="utf-8") as fh:
            return tuple(json.load(fh).get("entries") or [])
    except (OSError, ValueError):
        logger.warning("assistant: glossary file missing or unreadable (%s) — run scripts/assistant_glossary_export.py", GLOSSARY_FILE)
        return ()


def glossary_evidence(question: str, lang: str) -> list[Evidence]:
    return [ev for ev in (to_evidence(e, lang) for e in match(question, list(load()))) if ev]
