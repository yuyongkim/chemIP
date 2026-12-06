"""질문하기 — 질문에 나온 용어의 ChemIP 용어사전 항목(정의·실무 활용·FAQ)을 근거로 더한다.

2026-12-06: "TWA와 STEL 차이" 같은 기본 용어 질문에 Chem_Eng 검색 자료만으로는 "찾지 못했습니다"가 나왔다. 용어사전 893개
(정의·실무 활용·FAQ, 법령·KOSHA 근거 표기)를 근거 맨 앞에 둔다. 자료: data/assistant/glossary.json
(scripts/assistant_glossary_export.py 가 SPA 용어 모듈에서 만든다). 매칭·변환은 순수 함수, 파일 읽기는 load() 하나.

같은 날 덧붙임: 용어 이름이 없는 질문("가연성 가스는 어느 수준까지 허용되나요?")도 자주 묻는 질문 1,835개(언어별)와
글자 겹침으로 맞춘다. 한국어는 두 글자 조각, 영어는 낱말(흔한 말 빼고 어미 다듬기). 흔한 조각("나요" 등)은 IDF 로 무게를
낮추고, 질문 쪽·FAQ 쪽 덮는 비율의 조화 평균이 FAQ_MIN_SCORE 이상이고 겹친 조각이 FAQ_MIN_SHARED 이상일 때만 쓴다.
"""
from __future__ import annotations

import json
import logging
import os
import math
import re
from collections import Counter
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
FAQ_MAX = 2
FAQ_MIN_SCORE = 0.5
FAQ_MIN_SHARED = {"ko": 4, "en": 2}
_EN_STOP = frozenset("the a an is are was be can do does did what when where which who why how should i we you it its of to in "
                     "on for if with and or at by from this that there any use used".split())
_NON_WORD = re.compile(r"[\W_]+")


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


def _stem(w: str) -> str:
    for suf in ("ing", "ed", "es", "s"):
        if len(w) > len(suf) + 3 and w.endswith(suf):
            return w[: -len(suf)]
    return w


def features(text: str, lang: str) -> frozenset[str]:
    """맞춤 조각: ko = 공백·문장부호를 뺀 두 글자 조각, en = 흔한 말을 뺀 3자 이상 낱말(어미 다듬음). 순수 함수."""
    if lang == "ko":
        n = _NON_WORD.sub("", (text or "").lower())
        return frozenset(n[i:i + 2] for i in range(len(n) - 1))
    return frozenset(_stem(w) for w in re.findall(r"[a-z0-9]+", (text or "").lower()) if len(w) > 2 and w not in _EN_STOP)


def faq_index(entries, lang: str) -> tuple[list[tuple[dict, dict, frozenset]], dict[str, float]]:
    """(항목, FAQ, 조각) 목록과 조각별 IDF. 순수 함수."""
    rows = [(e, f, features(f.get("q", ""), lang)) for e in entries for f in ((e.get(lang) or {}).get("faq") or [])
            if f.get("q") and f.get("a")]
    df = Counter(g for _, _, fs in rows for g in fs)
    n = len(rows)
    return rows, {g: math.log((n + 1) / (c + 1)) + 1.0 for g, c in df.items()}   # +1: smooth IDF (small corpora keep weight)


def faq_match(question: str, index, lang: str, limit: int = FAQ_MAX) -> list[tuple[float, dict, dict]]:
    """질문과 가장 비슷한 FAQ (점수, 항목, FAQ), 점수 높은 순. 용어 하나에 FAQ 하나. 순수 함수."""
    rows, idf = index
    qf = features(question, lang)
    qw = sum(idf.get(g, 0.0) for g in qf)
    if not qf or qw <= 0:
        return []
    best: dict[str, tuple[float, dict, dict]] = {}
    for e, f, ff in rows:
        shared = qf & ff
        if len(shared) < FAQ_MIN_SHARED.get(lang, 2):
            continue
        sw = sum(idf.get(g, 0.0) for g in shared)
        fw = sum(idf.get(g, 0.0) for g in ff)
        a, b = (sw / fw if fw else 0.0), sw / qw
        score = 2 * a * b / (a + b) if a + b else 0.0
        key = e.get("key", "")
        if score >= FAQ_MIN_SCORE and score > best.get(key, (0.0,))[0]:
            best[key] = (score, e, f)
    return sorted(best.values(), key=lambda t: -t[0])[:limit]


def to_evidence(entry: dict, lang: str, faq: dict | None = None) -> Evidence | None:
    """항목 → 근거 하나(그 언어 정의 + 실무 활용 + FAQ 답). faq 가 있으면(질문과 맞은 FAQ) 그 질문·답을 맨 앞에. 순수 함수."""
    s = entry.get(lang) or entry.get("ko") or {}
    if not s.get("def"):
        return None
    head = [f"{faq.get('q', '')} {faq.get('a', '')}"] if faq else []
    rest = [f"{f.get('q', '')} {f.get('a', '')}" for f in s.get("faq", []) if f is not faq][:2]
    parts = [*head, s["def"], *s.get("use", [])[:2], *rest]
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


_FAQ_INDEX: dict[tuple[int, str], tuple] = {}


def _faq_index(lang: str):
    """load() 결과가 바뀌면(시험의 바꿔 끼우기 포함) 다시 만든다."""
    entries = load()
    k = (id(entries), lang)
    if k not in _FAQ_INDEX:
        _FAQ_INDEX.clear() if len(_FAQ_INDEX) > 4 else None
        _FAQ_INDEX[k] = faq_index(entries, lang)
    return _FAQ_INDEX[k]


def glossary_evidence(question: str, lang: str) -> list[Evidence]:
    """질문과 비슷한 FAQ 의 용어(최대 FAQ_MAX, 그 FAQ 를 근거 맨 앞에) → 이름이 나온 용어(최대 GLOSSARY_MAX_TERMS) 순.
    같은 용어는 한 번. FAQ 맞춤을 앞에 두는 까닭: "안전밸브 시험 주기" 처럼 짧은 이름("밸브")이 엉뚱한 용어를 함께 맞춘다."""
    faqs = faq_match(question, _faq_index(lang), lang)
    picks = [(e, f) for _, e, f in faqs]
    seen = {e.get("key") for e, _ in picks}
    picks += [(e, None) for e in match(question, list(load())) if e.get("key") not in seen]
    return [ev for ev in (to_evidence(e, lang, f) for e, f in picks) if ev][:GLOSSARY_MAX_TERMS + 1]
