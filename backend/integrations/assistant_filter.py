"""질문하기: Chem_Eng 검색 응답 → 허용 출처 근거만(순수 함수).

응답의 모든 `*_sources` 목록과 `auxiliary_sources` 를 모아, (source, source_type) 이 허용 표
(assistant_policy.ALLOWED_SOURCES)에 있는 것만 남긴다. 어느 키로 왔는지는 믿지 않고 항목 자체의 출처를 본다.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Any, Iterable, Mapping
from urllib.parse import urlparse

from backend.integrations.assistant_policy import (
    ALLOWED_SOURCES, MAX_CITATIONS, SNIPPET_MAX_CHARS, TITLE_MAX_CHARS, URL_MAX_CHARS, AllowedSource,
)

_POLICY = {(s.source, s.source_type): (i, s) for i, s in enumerate(ALLOWED_SOURCES)}
_DOT_LEADERS = re.compile(r"[·.…ㆍ・]{4,}")
_SPACES = re.compile(r"\s+")


@dataclass(frozen=True)
class Evidence:
    source: str
    source_type: str
    title: str
    snippet: str
    reference: str
    url: str
    policy: AllowedSource


def _text(value: Any, limit: int) -> str:
    text = _SPACES.sub(" ", _DOT_LEADERS.sub(" … ", str(value or ""))).strip()
    return text if len(text) <= limit else text[: limit - 1].rstrip() + "…"


def safe_url(value: Any) -> str:
    """절대 http(s) 주소만. 상대 주소(Chem_Eng 내부 /api/source/...)·계정 포함·너무 긴 주소는 버린다."""
    url = str(value or "").strip()
    if not url or len(url) > URL_MAX_CHARS:
        return ""
    try:
        parsed = urlparse(url)
    except ValueError:
        return ""
    if parsed.scheme not in {"http", "https"} or not parsed.hostname or parsed.username or parsed.password:
        return ""
    return url


def raw_hits(response: Mapping[str, Any]) -> list[Mapping[str, Any]]:
    """응답 속 근거 항목 전부(허용 여부와 무관), Chem_Eng 가 준 순서대로."""
    out: list[Mapping[str, Any]] = []
    for key, value in response.items():
        if key.endswith("_sources") and isinstance(value, list):
            out.extend(h for h in value if isinstance(h, Mapping))
    aux = response.get("auxiliary_sources")
    if isinstance(aux, Mapping):
        for value in aux.values():
            if isinstance(value, list):
                out.extend(h for h in value if isinstance(h, Mapping))
    return out


def is_allowed(hit: Mapping[str, Any]) -> bool:
    return (str(hit.get("source") or ""), str(hit.get("source_type") or "")) in _POLICY


def allowed_hits(response: Mapping[str, Any], limit: int = MAX_CITATIONS) -> list[Evidence]:
    """허용 출처만, 표 순서(법령 → 기준 → 물질 → 사고) 다음 원래 순서로, 같은 항목 한 번, 최대 limit 건."""
    ranked: list[tuple[int, int, Evidence]] = []
    seen: set[tuple[str, str, str]] = set()
    for order, hit in enumerate(raw_hits(response)):
        if not is_allowed(hit):
            continue
        rank, policy = _POLICY[(str(hit["source"]), str(hit["source_type"]))]
        ev = Evidence(
            source=policy.source, source_type=policy.source_type,
            title=_text(hit.get("title"), TITLE_MAX_CHARS),
            snippet=_text(hit.get("snippet"), SNIPPET_MAX_CHARS),
            reference=_text(hit.get("reference"), TITLE_MAX_CHARS),
            url=safe_url(hit.get("url")),
            policy=policy,
        )
        if not ev.snippet and not ev.title:
            continue
        key = (ev.source, ev.reference, ev.title)
        if key in seen:
            continue
        seen.add(key)
        ranked.append((rank, order, ev))
    ranked.sort(key=lambda r: (r[0], r[1]))
    return [ev for _, _, ev in ranked[:limit]]


def dropped_count(response: Mapping[str, Any]) -> int:
    """허용 표 밖이라 버린 항목 수(로그용 숫자만)."""
    return sum(1 for h in raw_hits(response) if not is_allowed(h))


def citations(evidence: Iterable[Evidence], lang: str, cited: Iterable[int] = ()) -> list[dict[str, Any]]:
    """화면에 보일 인용 목록. n 은 프롬프트의 [n] 번호와 같다."""
    cited_set = set(cited)
    en = lang == "en"
    out = []
    for n, ev in enumerate(evidence, 1):
        p = ev.policy
        out.append({
            "n": n,
            "title": ev.title,
            "source": ev.source,
            "source_type": ev.source_type,
            "source_label": p.label_en if en else p.label_ko,
            "reference": ev.reference,
            "url": ev.url or None,
            "credit": p.credit_en if en else p.credit_ko,
            "licence": p.licence,
            "cited": n in cited_set,
        })
    return out
