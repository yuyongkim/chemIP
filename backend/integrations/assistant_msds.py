"""질문하기 — 물질을 지정한 질문(cas)에 ChemIP 자체 KOSHA MSDS 를 근거로 더한다.

Chem_Eng 검색은 이름으로 MSDS 를 찾아 다른 물질(예: 아세톤 질문에 부틸벤젠)을 돌려줄 때가 있다(2026-12-06 시험).
그래서 cas 가 있으면 terminology.db 의 그 물질 MSDS 에서 2·4·7·8·11항 요점을 근거로 앞에 두고, 검색이 돌려준 다른 물질의
MSDS 는 뺀다. 순수 변환(_points_to_evidence)과 DB 읽기(msds_evidence)를 나눈다.
"""
from __future__ import annotations

import logging

from backend.integrations.assistant_filter import Evidence
from backend.integrations.assistant_policy import ALLOWED_SOURCES, SNIPPET_MAX_CHARS

logger = logging.getLogger(__name__)

# (항 번호, 한국어 이름, 영어 이름) — 질문하기에 쓰는 MSDS 항
MSDS_SECTIONS = ((2, "유해성·위험성", "Hazards"), (4, "응급조치 요령", "First aid"), (7, "취급 및 저장방법", "Handling and storage"),
                 (8, "노출방지 및 개인보호구", "Exposure controls / PPE"), (11, "독성에 관한 정보", "Toxicological information"))
MSDS_POINTS_PER_SECTION = 4
MSDS_POLICY = next(s for s in ALLOWED_SOURCES if s.source == "msds")
APP_SUBSTANCE_URL = "https://chemip.org/?view=product&pv=chemical&chem={chem_id}"


def _points_to_evidence(cas: str, chem_id: str, name: str, sections: list[tuple[int, str, list[str]]]) -> list[Evidence]:
    """[(항, 항 이름, 요점들)] → Evidence(항마다 하나). 순수 함수."""
    out = []
    for seq, label, points in sections:
        text = " / ".join(p.strip() for p in points if p and p.strip())
        if not text:
            continue
        out.append(Evidence(source=MSDS_POLICY.source, source_type=MSDS_POLICY.source_type,
                            title=f"{name} MSDS {seq}. {label}", snippet=text[:SNIPPET_MAX_CHARS], reference=cas,
                            url=APP_SUBSTANCE_URL.format(chem_id=chem_id) if chem_id else "", policy=MSDS_POLICY))
    return out


def msds_evidence(cas: str) -> list[Evidence]:
    """CAS 의 KOSHA MSDS 요점(없으면 [])."""
    try:
        from backend.core.evidence_collector import parse_msds_section_points, section_content
        from backend.core.terminology_db import TerminologyDB
        with TerminologyDB() as db:
            meta = db.get_chemical_meta_by_cas(cas) or {}
            chem_id = str(meta.get("external_id") or "") if (meta.get("source") or "").upper() == "KOSHA" else ""
            details = db.get_msds_details_by_chem_id(chem_id) if chem_id else []
        if not details:
            return []
        name = meta.get("name") or cas
        sections = [(seq, ko, parse_msds_section_points(section_content(details, seq), max_points=MSDS_POINTS_PER_SECTION))
                    for seq, ko, _en in MSDS_SECTIONS]
        return _points_to_evidence(cas, chem_id, name, sections)
    except Exception:  # noqa: BLE001 — 근거를 못 더해도 질문은 Chem_Eng 근거로 계속 답한다
        logger.exception("assistant: MSDS evidence for %s failed", cas)
        return []


def merge_for_substance(cas: str, own: list[Evidence], retrieved: list[Evidence], limit: int) -> list[Evidence]:
    """자체 MSDS 를 앞에, 검색 결과 중 다른 물질의 MSDS 는 빼고, limit 건까지. 순수 함수."""
    others = [ev for ev in retrieved if not (ev.source == MSDS_POLICY.source and cas not in (ev.reference or ""))]
    return (own + others)[:limit]
