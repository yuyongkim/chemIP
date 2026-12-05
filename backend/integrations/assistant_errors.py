"""질문하기 오류 종류. 라우트가 상태 코드로 바꾼다(assistant 라우트: Unavailable 503, Busy 429, Rejected 400)."""
from __future__ import annotations


class AssistantError(Exception):
    reason = "error"

    def __init__(self, reason: str = "", detail: str = ""):
        super().__init__(detail or reason or self.reason)
        if reason:
            self.reason = reason


class AssistantUnavailable(AssistantError):
    """Chem_Eng RAG 나 Ollama 에 닿지 못함·시간 초과·이상한 응답 (집 서버 꺼짐 포함)."""
    reason = "offline"


class AssistantBusy(AssistantError):
    """동시 처리 한도 또는 Chem_Eng 쪽 요청 한도."""
    reason = "busy"


class AssistantRejected(AssistantError):
    """Chem_Eng 가 받지 않는 질문(외부 주소·스팸 등)."""
    reason = "unsupported_question"
