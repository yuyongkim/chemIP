"""LLM-enhanced AI insight report: evidence → prompt for the local Ollama model → sanitised markdown.

Falls back to the rule-based report (backend/core/report_builder.py) on any failure. Split out of
report_builder.py, which still exposes these names.
"""

from __future__ import annotations

import logging
import re

from backend.core.report_builder import EvidenceBundle, build_report_markdown

logger = logging.getLogger("backend.core.report_builder")  # same logger name as before the split


_SYSTEM_PROMPT = """\
You are a chemical safety analyst assistant.
Given MSDS evidence, KOSHA guide data, and patent evidence for a chemical substance,
write a concise safety analysis report in Korean.
Structure: 1) 안전 요약  2) 규제/가이드 인사이트  3) 특허 시그널  4) 후속 조치 제안.
Base every claim on the provided evidence. If evidence is insufficient, say so.
Keep the report under 500 words. Use markdown formatting.
Do not invent dates, publication metadata, authors, standard numbers, measurements, or guide identifiers unless they are explicitly present in the evidence.
Do not add a 작성일, date, version, or source section unless the evidence explicitly contains it.
If regulatory evidence is limited, state that the evidence is limited instead of guessing.
Only mention KOSHA guides that are present in the provided evidence block.
Prefer plain-language safety guidance over technical method details.
Do not quote clause numbers, article numbers, internal IDs, method codes, molecular formulas, or instrument codes unless absolutely necessary and explicitly evidenced."""


_SYSTEM_PROMPT_EN = (
    _SYSTEM_PROMPT.replace(
        "write a concise safety analysis report in Korean.",
        "write a concise safety analysis report in English. The evidence may be in Korean; translate it.",
    )
    .replace(
        "Structure: 1) 안전 요약  2) 규제/가이드 인사이트  3) 특허 시그널  4) 후속 조치 제안.",
        "Structure: 1) Safety summary  2) Regulatory / guide insights  3) Patent signals  4) Suggested follow-up.",
    )
    .replace("Do not add a 작성일, date,", "Do not add a date,")
)


def build_report_markdown_en(bundle: EvidenceBundle) -> str:
    """Rule-based English report (no model). Korean source text (MSDS §2/§15, KOSHA guide titles) is not copied in;
    it is counted and pointed to, and the English GHS hazard statements carry the safety summary."""
    lines = [f"## {bundle.chemical_name} safety analysis report", "", "### 1. Safety summary",
             f"Substance ID: `{bundle.chem_id}`", ""]
    if bundle.hazard_statements:
        lines += [f"- {h}" for h in bundle.hazard_statements[:6]]
    elif bundle.section2_points:
        lines.append(f"- The MSDS lists {len(bundle.section2_points)} hazard entries (Korean source text; see the MSDS tab, section 2).")
    else:
        lines += ["- Detailed hazard information for this substance is not available yet.",
                  "- Check each MSDS section for the official handling guidance."]
    lines += ["", "### 2. Regulatory and guide insights"]
    if bundle.section15_points:
        lines.append(f"- MSDS section 15 lists {len(bundle.section15_points)} Korean regulatory entries (see the MSDS tab).")
    else:
        lines.append("- Regulatory evidence in the cache is limited.")
    n_guides = len([g for g in bundle.guide_recommendations if g.get("title")])
    lines.append(f"- {n_guides} related KOSHA guides matched (Korean titles; see the Guides tab)." if n_guides
                 else "- No KOSHA guide matches the search terms strongly.")
    lines += ["", "### 3. Patent signals"]
    n_pat = len([p for p in bundle.patent_highlights if p.get("title")])
    lines.append(f"- {n_pat} patent records matched (see the Patents tab)." if n_pat
                 else "- Patent evidence for the search terms is limited.")
    lines += ["", "### 4. Follow-up",
              "- Verify exposure controls and PPE requirements before handling or expansion decisions.",
              "- Cross-check patent scope and application themes before commercial decisions.",
              "- Use the guides as operating references and the MSDS as the official basis for substance safety.",
              "", "---",
              "Note: this report is evidence-based (MSDS + KOSHA guides + patents) and needs expert review."]
    return "\n".join(lines)


def _build_evidence_context(bundle: EvidenceBundle) -> str:
    """Serialise the evidence bundle into a text block for the LLM prompt."""
    parts: list[str] = [f"화학물질: {bundle.chemical_name} (ID: {bundle.chem_id})"]

    if bundle.section2_points:
        parts.append("\n[MSDS 2항 - 유해위험성]")
        for p in bundle.section2_points:
            parts.append(f"  - {p}")

    if bundle.section15_points:
        parts.append("\n[MSDS 15항 - 법적규제현황]")
        for p in bundle.section15_points:
            parts.append(f"  - {p}")

    if bundle.hazard_statements:
        parts.append("\n[GHS 유해성 문구 (영문)]")
        for h in bundle.hazard_statements:
            parts.append(f"  - {h}")

    if bundle.guide_recommendations:
        parts.append("\n[KOSHA 안전보건 가이드]")
        for rec in bundle.guide_recommendations[:4]:
            title = rec.get("title", "")
            guide_terms = [
                str(term).strip()
                for term in (rec.get("match_terms", []) or [])
                if str(term).strip() and not re.fullmatch(r"\d+", str(term).strip()) and not re.fullmatch(r"\d{2,7}-\d{2}-\d", str(term).strip())
            ][:3]
            match_terms = ", ".join(guide_terms)
            extra_bits = [part for part in [f"matched: {match_terms}" if match_terms else ""] if part]
            if extra_bits:
                parts.append(f"  - {title} ({'; '.join(extra_bits)})")
            else:
                parts.append(f"  - {title}")

    if bundle.patent_highlights:
        parts.append("\n[특허 근거]")
        for item in bundle.patent_highlights[:4]:
            title = str(item.get("title", "") or "").strip()
            snippet = str(item.get("snippet", "") or "").strip()
            type_label = str(item.get("type_label", "Patent") or "Patent")
            if title and snippet:
                parts.append(f"  - [{type_label}] {title}: {snippet}")
            elif title:
                parts.append(f"  - [{type_label}] {title}")

    return "\n".join(parts)


_FORBIDDEN_METADATA_RE = re.compile(
    r"^\s*(?:\*{0,2})?(?:작성일|일자|date|report date|generated on|version)\s*[:：\-].*$",
    re.IGNORECASE,
)


def _sanitize_llm_output(text: str, *, chemical_name: str, english: bool = False) -> str:
    lines = text.splitlines()
    cleaned: list[str] = []
    skipped_leading_blank = False

    for line in lines:
        stripped = line.strip()
        if _FORBIDDEN_METADATA_RE.match(stripped):
            continue
        if not skipped_leading_blank and not stripped:
            continue
        skipped_leading_blank = True
        cleaned.append(line.rstrip())

    while cleaned and not cleaned[-1].strip():
        cleaned.pop()

    if not cleaned:
        return ""

    if not cleaned[0].lstrip().startswith("## "):
        cleaned.insert(0, f"## {chemical_name} safety analysis report" if english else f"## {chemical_name} 안전 분석 리포트")
        cleaned.insert(1, "")

    return "\n".join(cleaned).strip()


def build_llm_report(bundle: EvidenceBundle, lang: str = "ko") -> dict:
    """Generate a report using the local LLM, falling back to rule-based.

    lang "en" asks for an English report (screen language of the chemip page); anything else is Korean.
    Returns ``{"analysis": str, "model": str, "llm_used": bool}``.
    """
    from backend.core.llm_client import generate  # lazy import to avoid circular

    english = lang == "en"
    context = _build_evidence_context(bundle)
    if english:
        prompt = f"""Write a safety analysis report for the following chemical substance.

{context}

The evidence above may be in Korean; write the whole report in English, in markdown."""
    else:
        prompt = f"""다음 화학물질의 안전 분석 리포트를 작성하세요.

{context}

위 근거를 바탕으로 안전 분석 리포트를 markdown으로 작성하세요."""

    resp = generate(prompt, system=_SYSTEM_PROMPT_EN if english else _SYSTEM_PROMPT)

    if resp.available and resp.text:
        sanitized = _sanitize_llm_output(resp.text, chemical_name=bundle.chemical_name, english=english)
        logger.info("LLM report generated (model=%s, len=%d)", resp.model, len(sanitized or resp.text))
        return {
            "analysis": sanitized or resp.text,
            "model": resp.model,
            "llm_used": True,
        }

    # Fallback
    logger.info("LLM unavailable (%s), using rule-based report", resp.error)
    return {
        "analysis": build_report_markdown_en(bundle) if english else build_report_markdown(bundle),
        "model": "",
        "llm_used": False,
    }
