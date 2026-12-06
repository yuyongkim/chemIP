"""질문하기의 바깥 호출 두 가지 — Chem_Eng 하이브리드 RAG 검색(127.0.0.1:8003)과 로컬 Ollama 답변 합성.

둘 다 실패하면 AssistantUnavailable 을 던진다(호출 쪽은 503 offline). 테스트는 같은 메서드를 가진 가짜 객체를 넘긴다.
요청에 이용자 IP 등 개인 정보를 싣지 않는다(질문 글만).
"""
from __future__ import annotations

import logging
from typing import Any, Mapping

import httpx

from backend.config.settings import settings
from backend.integrations.assistant_errors import AssistantBusy, AssistantRejected, AssistantUnavailable
from backend.integrations.assistant_policy import (
    ASSISTANT_MODEL, HEALTH_TIMEOUT_S, LLM_KEEP_ALIVE, LLM_MIN_TIMEOUT_S, LLM_OPTIONS, RAG_HEALTH_PATH, RAG_QUERY_PATH,
    RAG_REQUEST, RAG_TIMEOUT_S, TOTAL_BUDGET_S,
)
from backend.integrations.sources import CHEMENG_RAG_URL

logger = logging.getLogger(__name__)


class ChemEngRagClient:
    def __init__(self, base_url: str = CHEMENG_RAG_URL, timeout: float = RAG_TIMEOUT_S):
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout

    def retrieve(self, query: str) -> Mapping[str, Any]:
        try:
            r = httpx.post(f"{self.base_url}{RAG_QUERY_PATH}", json={**RAG_REQUEST, "question": query}, timeout=self.timeout)
        except httpx.TimeoutException as exc:
            raise AssistantUnavailable("timeout", "rag timeout") from exc
        except httpx.HTTPError as exc:
            raise AssistantUnavailable("offline", type(exc).__name__) from exc
        if r.status_code in (400, 422):
            raise AssistantRejected()
        if r.status_code == 429:
            raise AssistantBusy()
        if r.status_code != 200:
            raise AssistantUnavailable("offline", f"rag http {r.status_code}")
        try:
            body = r.json()
        except ValueError as exc:
            raise AssistantUnavailable("offline", "rag bad json") from exc
        if not isinstance(body, Mapping):
            raise AssistantUnavailable("offline", "rag bad shape")
        return body

    def healthy(self) -> bool:
        try:
            return httpx.head(f"{self.base_url}{RAG_HEALTH_PATH}", timeout=HEALTH_TIMEOUT_S).status_code == 200
        except httpx.HTTPError:
            return False


class OllamaChatClient:
    def __init__(self, base_url: str | None = None, model: str = ASSISTANT_MODEL, timeout: float = TOTAL_BUDGET_S):
        # localhost -> 127.0.0.1: on Windows httpx tries IPv6 ::1 first and loses ~2.3 s per call (measured 2026-12-06),
        # which made the 3 s health check report "offline" and slowed every answer.
        self.base_url = (base_url or settings.LLM_BASE_URL).rstrip("/").replace("://localhost", "://127.0.0.1")
        self.model = model
        self.timeout = timeout

    def chat(self, messages: list[dict[str, str]], timeout: float | None = None) -> str:
        """timeout: 이번 호출에 남은 시간(초). 없으면 생성 때 값. LLM_MIN_TIMEOUT_S 아래로는 줄이지 않는다."""
        payload = {"model": self.model, "messages": messages, "stream": False, "think": False,
                   "keep_alive": LLM_KEEP_ALIVE, "options": dict(LLM_OPTIONS)}
        wait = max(LLM_MIN_TIMEOUT_S, min(self.timeout, timeout if timeout is not None else self.timeout))
        try:
            r = httpx.post(f"{self.base_url}/api/chat", json=payload, timeout=wait)
        except httpx.TimeoutException as exc:
            raise AssistantUnavailable("timeout", "llm timeout") from exc
        except httpx.HTTPError as exc:
            raise AssistantUnavailable("offline", type(exc).__name__) from exc
        if r.status_code != 200:
            raise AssistantUnavailable("offline", f"llm http {r.status_code}")
        try:
            return str((r.json().get("message") or {}).get("content") or "")
        except (ValueError, AttributeError) as exc:
            raise AssistantUnavailable("offline", "llm bad json") from exc

    def healthy(self) -> bool:
        try:
            r = httpx.get(f"{self.base_url}/api/tags", timeout=HEALTH_TIMEOUT_S)
            return r.status_code == 200 and any(m.get("name") == self.model for m in r.json().get("models", []))
        except (httpx.HTTPError, ValueError, AttributeError):
            return False
