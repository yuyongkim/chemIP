"""질문하기 한 건 처리: 검색(Chem_Eng) → 허용 출처만 → (없으면 '찾지 못함') → 답변 합성(Ollama) → 인용·고지 문구.

바깥 호출은 생성자로 받는다(rag.retrieve, llm.chat). 같은 질문은 CACHE_TTL_S 동안 다시 묻지 않고, 동시에
MAX_CONCURRENT 건까지만 처리한다. 질문 글은 로그에 남기지 않는다(건수·시간만).
"""
from __future__ import annotations

import copy
import logging
import threading
import time
from collections import OrderedDict
from typing import Any, Callable, Protocol

from backend.integrations import assistant_filter as F
from backend.integrations import assistant_msds as M
from backend.integrations import assistant_glossary as G
from backend.integrations import assistant_policy as POLICY
from backend.integrations import assistant_prompt as P
from backend.integrations.assistant_errors import AssistantBusy
from backend.integrations.assistant_policy import (
    ASSISTANT_MODEL, CACHE_MAX_ENTRIES, CACHE_TTL_S, MAX_CONCURRENT, TOTAL_BUDGET_S,
)

logger = logging.getLogger(__name__)


class RagClient(Protocol):
    def retrieve(self, query: str) -> Any: ...
    def healthy(self) -> bool: ...


class LlmClient(Protocol):
    def chat(self, messages: list[dict[str, str]], timeout: float | None = None) -> str: ...
    def healthy(self) -> bool: ...


class AnswerCache:
    """질문·언어·물질 → 답(TTL, 최대 개수). 스레드 안전."""

    def __init__(self, ttl_s: float = CACHE_TTL_S, max_entries: int = CACHE_MAX_ENTRIES, clock: Callable[[], float] = time.monotonic):
        self.ttl_s, self.max_entries, self.clock = ttl_s, max_entries, clock
        self._items: OrderedDict[tuple, tuple[float, dict]] = OrderedDict()
        self._lock = threading.Lock()

    def get(self, key: tuple) -> dict | None:
        with self._lock:
            item = self._items.get(key)
            if not item:
                return None
            if self.clock() - item[0] > self.ttl_s:
                self._items.pop(key, None)
                return None
            self._items.move_to_end(key)
            return copy.deepcopy(item[1])

    def put(self, key: tuple, value: dict) -> None:
        with self._lock:
            self._items[key] = (self.clock(), copy.deepcopy(value))
            self._items.move_to_end(key)
            while len(self._items) > self.max_entries:
                self._items.popitem(last=False)


def _result(answer: str, lang: str, found: bool, citations: list[dict], **extra: Any) -> dict[str, Any]:
    return {"answer": answer, "found": found, "lang": lang, "citations": citations,
            "disclaimer": P.DISCLAIMER[lang], "offline": False, **extra}


class AssistantService:
    def __init__(self, rag: RagClient, llm: LlmClient, cache: AnswerCache | None = None,
                 max_concurrent: int = MAX_CONCURRENT, model: str = ASSISTANT_MODEL):
        self.rag, self.llm, self.model = rag, llm, model
        self.cache = cache if cache is not None else AnswerCache()
        self._slots = threading.BoundedSemaphore(max_concurrent)

    def status(self, clock: Callable[[], float] = time.monotonic) -> dict[str, Any]:
        now = clock()
        if now - getattr(self, "_status_ok_at", float("-inf")) < POLICY.STATUS_OK_TTL_S:
            return {"available": True, "offline": False}
        rag_ok = self.rag.healthy()
        llm_ok = rag_ok and self.llm.healthy()
        if rag_ok and llm_ok:
            self._status_ok_at = now
        return {"available": rag_ok and llm_ok, "offline": not (rag_ok and llm_ok)}

    def ask(self, question: str, ui_lang: str = "ko", cas: str = "", name: str = "") -> dict[str, Any]:
        q = P.clean_question(question)
        name = P.clean_name(name)
        lang = P.answer_language(q, ui_lang)
        key = (" ".join(q.lower().split()), lang, cas, name.lower())
        hit = self.cache.get(key)
        if hit is not None:
            hit["cached"] = True
            return hit
        if not self._slots.acquire(blocking=False):
            raise AssistantBusy()
        try:
            result = self._answer(q, lang, cas, name)
        finally:
            self._slots.release()
        self.cache.put(key, result)
        return result

    def _answer(self, q: str, lang: str, cas: str, name: str) -> dict[str, Any]:
        started = time.monotonic()
        response = self.rag.retrieve(P.retrieval_query(q, name, cas))
        evidence = F.allowed_hits(response)
        if not (cas or name or any(w in q.lower() for w in POLICY.INCIDENT_QUESTION_WORDS)):
            evidence = [ev for ev in evidence if ev.source != POLICY.INCIDENT_SOURCE]
        # terms named in the question: ChemIP glossary entries first (definition, practice notes, FAQ; assistant_glossary.py)
        evidence = (G.glossary_evidence(q, lang) + evidence)[:POLICY.MAX_CITATIONS]
        if cas:  # the substance's own KOSHA MSDS first; other substances' MSDS dropped (assistant_msds.py)
            evidence = M.merge_for_substance(cas, M.msds_evidence(cas), evidence, POLICY.MAX_CITATIONS)
        dropped = F.dropped_count(response)
        if not evidence:
            logger.info("assistant: no allowed evidence (dropped=%d)", dropped)
            return _result(P.NOT_FOUND[lang], lang, False, [], cached=False,
                           elapsed_ms=int((time.monotonic() - started) * 1000))
        remaining = TOTAL_BUDGET_S - (time.monotonic() - started)
        answer = P.clean_answer(self.llm.chat(P.build_messages(q, evidence, lang, name, cas), timeout=remaining), lang)
        found = answer != P.NOT_FOUND[lang]
        cited = P.cited_numbers(answer, len(evidence)) if found else []
        elapsed = int((time.monotonic() - started) * 1000)
        logger.info("assistant: evidence=%d dropped=%d found=%s elapsed_ms=%d", len(evidence), dropped, found, elapsed)
        # cited documents only; nothing listed when the answer is "not found" (2026-12-06)
        shown = [c for c in F.citations(evidence, lang, cited) if c["n"] in cited] if found and cited else             (F.citations(evidence, lang, cited) if found else [])
        return _result(answer, lang, found, shown, cached=False, model=self.model,
                       elapsed_ms=elapsed)
