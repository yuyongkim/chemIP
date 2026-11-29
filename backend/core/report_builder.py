"""Build the AI insight report from MSDS evidence and guide recommendations.

Two report modes are supported:

* **rule-based** (default): deterministic markdown from evidence bullet-points.
* **LLM-enhanced**: local Ollama model generates a natural-language report
  grounded in the same evidence.  Falls back to rule-based on any failure.
  Lives in backend/core/llm_report.py; ``build_llm_report`` etc. stay importable from here.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass, field

logger = logging.getLogger(__name__)


@dataclass
class EvidenceBundle:
    """Intermediate container holding all evidence for one chemical."""

    chem_id: str
    chemical_name: str
    section2_points: list[str] = field(default_factory=list)
    section15_points: list[str] = field(default_factory=list)
    hazard_statements: list[str] = field(default_factory=list)
    guide_recommendations: list[dict] = field(default_factory=list)
    patent_highlights: list[dict] = field(default_factory=list)


def build_sources(bundle: EvidenceBundle) -> list[dict]:
    """Create the ``sources`` list from collected evidence."""
    sources: list[dict] = []

    if bundle.section2_points:
        sources.append({
            "type": "msds_section",
            "id": f"{bundle.chem_id}:2",
            "title": "MSDS Section 2 (Hazards Identification)",
            "snippet": bundle.section2_points[0],
        })
    if bundle.section15_points:
        sources.append({
            "type": "msds_section",
            "id": f"{bundle.chem_id}:15",
            "title": "MSDS Section 15 (Regulatory Information)",
            "snippet": bundle.section15_points[0],
        })
    if bundle.hazard_statements:
        sources.append({
            "type": "msds_english",
            "id": f"{bundle.chem_id}:english",
            "title": "MSDS English Hazard Statements",
            "snippet": bundle.hazard_statements[0],
        })

    for rec in bundle.guide_recommendations[:4]:
        sources.append({
            "type": "kosha_guide",
            "id": rec.get("guide_no", ""),
            "title": rec.get("title", ""),
            "url": rec.get("file_download_url", ""),
            "snippet": rec.get("snippet", "") or rec.get("text_preview", ""),
            "match_terms": rec.get("match_terms", []),
            "guide_cas_numbers": rec.get("guide_cas_numbers", []),
        })

    for item in bundle.patent_highlights[:4]:
        sources.append({
            "type": item.get("type", "patent"),
            "id": item.get("id", ""),
            "title": item.get("title", ""),
            "snippet": item.get("snippet", ""),
            "url": item.get("url", ""),
        })

    return sources


def build_report_markdown(bundle: EvidenceBundle) -> str:
    """Generate the markdown report string."""
    safety_lines = bundle.section2_points[:4] + bundle.hazard_statements[:3]
    if not safety_lines:
        safety_lines = [
            "이 물질의 상세 유해성 정보가 아직 준비되지 않았습니다.",
            "공식 취급 지침은 MSDS 각 항목을 직접 확인하세요.",
        ]

    guide_titles = [
        str(x.get("title", "")).strip()
        for x in bundle.guide_recommendations
        if x.get("title")
    ][:3]
    patent_lines = [
        f"- [{item.get('type_label', '특허')}] {item.get('title', '')}: {item.get('snippet', '')}"
        for item in bundle.patent_highlights[:4]
        if item.get("title") and item.get("snippet")
    ]

    lines = [
        f"## {bundle.chemical_name} 안전 분석 리포트",
        "",
        "### 1. 안전 요약",
        f"물질 ID: `{bundle.chem_id}`",
        "",
    ]
    for sl in safety_lines[:6]:
        lines.append(f"- {sl}")

    lines.extend(["", "### 2. 규제·가이드 인사이트"])
    if bundle.section15_points:
        for sl in bundle.section15_points[:4]:
            lines.append(f"- {sl}")
    else:
        lines.append("- 현재 캐시에 규제 관련 근거가 제한적입니다.")

    if guide_titles:
        lines.append("- 관련 KOSHA 가이드: " + ", ".join(guide_titles))
    else:
        lines.append("- 현재 검색어로 강하게 매칭되는 KOSHA 가이드가 없습니다.")

    lines.extend(["", "### 3. 특허 신호"])
    if patent_lines:
        lines.extend(patent_lines)
    else:
        lines.append("- 현재 검색어로 특허 근거가 제한적입니다.")

    lines.extend([
        "",
        "### 4. 후속 조치",
        "- 취급·증설 결정 전에 노출 관리와 보호구(PPE) 요건을 검증하세요.",
        "- 상업화 결정 전에 특허 범위와 응용 테마를 교차 확인하세요.",
        "- 가이드 문서는 운영 참고로, MSDS는 물질 안전의 공식 기준으로 쓰세요.",
        "",
        "---",
        "참고: 이 리포트는 근거 기반(MSDS + KOSHA 가이드 + 특허)으로 작성되며, 전문가 검토가 필요합니다.",
    ])
    return "\n".join(lines)


def calculate_confidence(bundle: EvidenceBundle) -> float:
    evidence_count = (
        len(bundle.section2_points)
        + len(bundle.section15_points)
        + len(bundle.hazard_statements)
        + len(bundle.guide_recommendations)
        + len(bundle.patent_highlights)
    )
    return round(min(0.95, 0.4 + (evidence_count * 0.04)), 2)


# LLM-enhanced report names, re-exported lazily (llm_report imports this module, so no top-level import here).
_LLM_REPORT_NAMES = {"build_llm_report", "_build_evidence_context", "_sanitize_llm_output", "_SYSTEM_PROMPT", "_FORBIDDEN_METADATA_RE"}


def __getattr__(name: str):
    if name in _LLM_REPORT_NAMES:
        from backend.core import llm_report

        return getattr(llm_report, name)
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
