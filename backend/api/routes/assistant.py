"""질문하기(/api/assistant): POST /ask {question, lang, cas?, name?} → 공개 허용 출처만 근거로 한 답, GET /status.

처리는 backend/integrations/assistant_service.py, 한도·허용 출처 표는 assistant_policy.py.
응답 모양: 200 {answer, found, lang, citations[], disclaimer, offline:false, cached, elapsed_ms[, model]}
          429 {error: rate_limited|busy, retry_after} · 503 {error: offline, offline: true, reason} · 400 {error: ...}
"""
from __future__ import annotations

import re

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

from backend.core.client_ip import client_ip
from backend.core.quota_limiter import QuotaLimiter
from backend.integrations import assistant_prompt as P
from backend.integrations.assistant_client import ChemEngRagClient, OllamaChatClient
from backend.integrations.assistant_errors import AssistantBusy, AssistantRejected, AssistantUnavailable
from backend.integrations.assistant_policy import (
    CLIENT_LIMITS, GLOBAL_LIMITS, NAME_MAX_CHARS, QUESTION_MAX_CHARS, WORKER_LIMITS, WORKER_PROXY_HEADER,
)
from backend.integrations.assistant_service import AssistantService

router = APIRouter()
_CAS_RE = re.compile(r"^\d{2,7}-\d{2}-\d$")
_NO_STORE = {"Cache-Control": "no-store"}
BUSY_RETRY_S = 30

# 모듈 속성으로 두어 테스트가 가짜 객체로 바꾼다.
service = AssistantService(ChemEngRagClient(), OllamaChatClient())
limiter = QuotaLimiter()


class AskRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=QUESTION_MAX_CHARS)
    lang: str = Field("ko", pattern=r"^(ko|en)$")
    cas: str = Field("", max_length=12)
    name: str = Field("", max_length=NAME_MAX_CHARS)


def _error(status: int, error: str, **extra) -> JSONResponse:
    headers = dict(_NO_STORE)
    if "retry_after" in extra:
        headers["Retry-After"] = str(extra["retry_after"])
    return JSONResponse(status_code=status, content={"error": error, **extra}, headers=headers)


def limit_checks(request: Request) -> list[tuple[str, tuple[tuple[int, int], ...]]]:
    """Worker 를 거친 요청(공개 사이트)은 Worker 가 이용자별 한도를 먼저 지키므로 한 묶음, 그 밖은 접속 주소별."""
    first = ("worker", WORKER_LIMITS) if request.headers.get(WORKER_PROXY_HEADER) else (f"ip:{client_ip(request)}", CLIENT_LIMITS)
    return [first, ("global", GLOBAL_LIMITS)]


@router.post("/ask")
def ask(body: AskRequest, request: Request):
    question = P.clean_question(body.question)
    cas = body.cas.strip()
    if not question:
        return _error(422, "empty_question")
    if cas and not _CAS_RE.match(cas):
        return _error(400, "invalid_cas")
    retry = limiter.hit(limit_checks(request))
    if retry is not None:
        return _error(429, "rate_limited", retry_after=retry)
    try:
        result = service.ask(question, body.lang, cas=cas, name=body.name)
    except AssistantRejected:
        return _error(400, "unsupported_question")
    except AssistantBusy:
        return _error(429, "busy", retry_after=BUSY_RETRY_S)
    except AssistantUnavailable as exc:
        return _error(503, "offline", offline=True, reason=exc.reason)
    return JSONResponse(content=result, headers=_NO_STORE)


@router.get("/status")
def status():
    return JSONResponse(content=service.status(), headers=_NO_STORE)
