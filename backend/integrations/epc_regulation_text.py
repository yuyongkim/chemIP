"""EPC engineering 의 관할별 규제 본문 검색(127.0.0.1:15412)으로 물질의 근거 조문을 찾는다.

ChemIP 목록은 "등재되어 있다"까지만 알려 준다. 여기서는 그 나라 법령 본문 중 해당 물질을 다루는 조문을
하이브리드 검색으로 찾아 원문 발췌·출처 URL 과 함께 돌려준다. 서비스가 꺼져 있으면 available=False.

나라마다 여러 색인(법령 본문·KOSHA·eCFR·기술기준·인허가)을 한 번의 요청으로 묻는다. 어느 색인을 묻는지는
`epc_sources.EPC_SOURCES`, 합치는 규칙은 `epc_provision_merge.merge_hits`.
"""
from __future__ import annotations

import logging
from functools import lru_cache
from typing import Any, Mapping

from backend.api.http_client import get_http_session
from backend.integrations.epc_provision_merge import merge_hits
from backend.integrations.epc_sources import (
    EPC_SOURCES, REQUEST_TOP_K, SEARCH_VERSION, TOTAL_CAP, codes_for, sources_for,
)
from backend.integrations.sources import EPC_QUERY_URL

logger = logging.getLogger(__name__)

TIMEOUT_SECONDS = 40   # below the UI's 45 s wait (api_integrations.jsx useProvisions)

__all__ = ["EPC_SOURCES", "find_provisions", "is_current_answer"]


@lru_cache(maxsize=512)
def _search(query: str, codes: tuple[str, ...], top_k: int) -> tuple[tuple[str, tuple[dict[str, Any], ...]], ...]:
    resp = get_http_session(max_retries=0).post(
        f"{EPC_QUERY_URL}/jurisdictions/query",
        json={"query": query, "jurisdictions": list(codes), "top_k": top_k, "mode": "hybrid"},
        timeout=TIMEOUT_SECONDS,
    )
    resp.raise_for_status()
    results = resp.json().get("results", {}) or {}
    return tuple((code, tuple(results.get(code) or ())) for code in codes)


def is_current_answer(country: str, body: Mapping[str, Any]) -> bool:
    """True when a stored answer was made with today's index list and merge rules (pv/ export reuse)."""
    return body.get("search_version") == SEARCH_VERSION and body.get("indexes") == codes_for(country)


def find_provisions(country: str, cas: str, name: str = "", top_k: int = TOTAL_CAP) -> dict[str, Any]:
    sources = sources_for(country)
    if not sources:
        return {"country": country, "available": False, "reason": "no_epc_index", "hits": []}
    codes = [s.code for s in sources]
    query = " ".join(p for p in (name.strip(), cas.strip()) if p)
    try:
        results = dict(_search(query, tuple(codes), REQUEST_TOP_K))
    except Exception as exc:  # 서비스 미기동·시간 초과: 화면은 안내만 하고 나머지 패널은 계속 보인다
        logger.warning("EPC regulation text query failed: %s", exc)
        return {"country": country, "available": False, "reason": "service_unavailable", "hits": []}
    hits = merge_hits(sources, results, query, min(top_k, TOTAL_CAP))
    return {"country": country, "jurisdiction": codes[0], "indexes": codes, "search_version": SEARCH_VERSION,
            "query": query, "available": True, "hits": hits}
