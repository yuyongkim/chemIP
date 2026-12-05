"""Page-shell strings of the static calculator and tool pages and their hubs, Korean and English
(calc_pages.py, tool_pages.py, catalog_kit.py).

Calculator titles, summaries, input/output names, formulas, notes, references, group names and section names are NOT here:
they come from the SPA's own definitions through calc_export.cjs, so the two never drift. Per-tool copy is tools_data.py.
"""
from __future__ import annotations

KO = {
    "lang": "ko", "locale": "ko_KR", "lang_other": "English", "lang_other_code": "en",
    "crumb_home": "ChemIP", "crumb_calc": "공학 계산기", "crumb_tools": "안전 도구",
    # calculator page
    "calc_title": "{title} 계산기 · 식과 근거 문헌 | ChemIP",
    "calc_title_short": "{title} 계산기 | ChemIP",
    "calc_title_min": "{title} | ChemIP",
    "calc_desc_tail": " 무료 온라인 계산기, 식·근거 문헌 포함.",
    "calc_open": "계산기 열기", "calc_open_note": "기본 예시값으로 엽니다",
    "calc_all": "모든 계산기 보기",
    "col_input": "입력 칸", "col_unit": "단위", "col_default": "예시 기본값", "col_output": "결과",
    "default_choice": "기본", "conditional": "선택에 따라 나타남", "optional": "비워 둘 수 있음",
    "table_input": "행 표 입력 (기본 {n}행)", "text_output": "판정·글", "table_output": "결과 표",
    "toc_title": "On this page", "toc_label": "이 페이지 목차", "calc_toc_title": "이 페이지",
    "toc_related": "관련 계산기·용어", "sec_related": "관련 계산기·용어", "rel_same_group": "같은 묶음의 계산기",
    "rel_terms": "이 계산기에 나오는 용어", "rel_tools": "함께 쓰는 도구",
    "calc_how": ("ChemIP 계산기는 이 브라우저 안에서 계산합니다. "
                 "위 단추는 이 페이지의 예시 기본값을 채운 계산기 화면을 엽니다."),
    "calc_groups_nav": "묶음으로 바로 가기",
    "calc_disclaimer": ("교육·검토용 계산입니다. 설계·법정 판단에는 원 문헌과 현장 조건을 함께 확인하십시오."),
    "formula_date": "식 수정일 {date}",
    # calculator hub
    "calc_hub_title": "화학·안전공학 계산기 {n}종 · 식과 근거 문헌 | ChemIP",
    "calc_hub_desc": "ppm↔mg/m³ 환산, 혼합물 인화점, 연소 범위, 누출·확산, 배관 압력손실 등 화학·안전공학 계산기 {n}종. 식과 근거 문헌을 함께 보여 줍니다. 무료.",
    "calc_hub_h1": "화학·안전공학 계산기",
    "calc_hub_counts": "계산기 {calcs}종 · 묶음 {groups}개 · 안전 도구 {tools}종",
    "calc_hub_open": "계산기 화면 열기",
    "calc_hub_filter": "이름으로 거르기", "calc_hub_filter_ph": "예: 인화점, LMTD, ppm",
    "calc_hub_by_group": "묶음별 계산기", "calc_hub_tools": "안전 도구",
    "calc_hub_tools_all": "안전 도구 모두 보기",
    "group_count": "{n}종",
    # tool page
    "tool_eyebrow": "TOOL",
    "tool_title": "{name} · 무료 온라인 도구 | ChemIP",
    "tool_title_short": "{name} | ChemIP",
    "tool_what": "무엇을 하나", "tool_steps": "쓰는 순서", "tool_data": "자료 출처", "tool_limits": "알아 둘 점",
    "tool_related": "관련 도구·계산기", "rel_other_tools": "다른 안전 도구", "rel_calcs": "관련 계산기",
    "tool_open_note": "ChemIP 화면에서 엽니다",
    # tools hub
    "tools_hub_eyebrow": "TOOLS",
    "tools_hub_title": "화학안전 도구 {n}종 · 경고표지·혼합물 GHS·혼촉 | ChemIP",
    "tools_hub_desc": "GHS 경고표지 만들기, 혼합물 GHS 분류, 저장 혼촉 확인, HAZOP 워크시트, 인허가 적용성, 취급 사업장 지도, 법령 원문, 화학사고 소식. 무료 화학안전 도구 {n}종.",
    "tools_hub_h1": "화학안전 도구",
    "tools_hub_intro": "ChemIP 화면 가운데 물질 자료를 바탕으로 문서를 만들거나 판정·조회를 하는 도구 {n}종입니다. 이름을 누르면 하는 일과 쓰는 순서를 봅니다.",
    "tools_hub_calcs": "공학 계산기 {n}종 보기",
    "updated": "갱신 {date}",
}

EN = {
    "lang": "en", "locale": "en_US", "lang_other": "한국어", "lang_other_code": "ko",
    "crumb_home": "ChemIP", "crumb_calc": "Engineering calculators", "crumb_tools": "Safety tools",
    "calc_title": "{title} calculator: formula & references | ChemIP",
    "calc_title_short": "{title} calculator | ChemIP",
    "calc_title_min": "{title} | ChemIP",
    "calc_desc_tail": " Free online calculator with formulas and references.",
    "calc_open": "Open calculator", "calc_open_note": "opens with the example defaults",
    "calc_all": "All calculators",
    "col_input": "Input", "col_unit": "Unit", "col_default": "Example default", "col_output": "Result",
    "default_choice": "default", "conditional": "shown for some choices", "optional": "may be left blank",
    "table_input": "Row table (default {n} rows)", "text_output": "verdict / text", "table_output": "result table",
    "toc_title": "On this page", "toc_label": "Contents of this page", "calc_toc_title": "On this page",
    "toc_related": "Related", "sec_related": "Related calculators and terms", "rel_same_group": "More calculators in this group",
    "rel_terms": "Terms used by this calculator", "rel_tools": "Tools used alongside",
    "calc_how": ("ChemIP calculators compute in your browser. "
                 "The button above opens the calculator filled with the example defaults on this page."),
    "calc_groups_nav": "Jump to a group",
    "calc_disclaimer": "For learning and review. For design or regulatory decisions, check the original references and actual site conditions.",
    "formula_date": "Formula last changed {date}",
    "calc_hub_title": "{n} chemical & safety engineering calculators | ChemIP",
    "calc_hub_desc": "{n} chemical and process safety calculators: ppm to mg/m3, mixture flash point, flammability limits, release and dispersion, pipe pressure drop. Formulas and references shown. Free.",
    "calc_hub_h1": "Chemical and safety engineering calculators",
    "calc_hub_counts": "{calcs} calculators · {groups} groups · {tools} safety tools",
    "calc_hub_open": "Open the calculator screen",
    "calc_hub_filter": "Filter by name", "calc_hub_filter_ph": "e.g. flash point, LMTD, ppm",
    "calc_hub_by_group": "Calculators by group", "calc_hub_tools": "Safety tools",
    "calc_hub_tools_all": "All safety tools",
    "group_count": "{n}",
    "tool_eyebrow": "TOOL",
    "tool_title": "{name}: free online tool | ChemIP",
    "tool_title_short": "{name} | ChemIP",
    "tool_what": "What it does", "tool_steps": "How to use it", "tool_data": "Data sources", "tool_limits": "Good to know",
    "tool_related": "Related tools and calculators", "rel_other_tools": "Other safety tools", "rel_calcs": "Related calculators",
    "tool_open_note": "opens in ChemIP",
    "tools_hub_eyebrow": "TOOLS",
    "tools_hub_title": "{n} chemical safety tools: GHS labels, mixtures | ChemIP",
    "tools_hub_desc": "GHS label maker, mixture GHS classification, storage compatibility, HAZOP worksheet, permit applicability, facility map, Korean law text and accident news: {n} free tools.",
    "tools_hub_h1": "Chemical safety tools",
    "tools_hub_intro": "{n} ChemIP screens that build documents, make checks or look things up from substance data. Select a tool to see what it does and how to use it.",
    "tools_hub_calcs": "See all {n} engineering calculators",
    "updated": "Updated {date}",
}

# English strings that may contain Hangul (the switch to the Korean page)
EN_HANGUL_ALLOWED = {"lang_other"}


def get(lang: str) -> dict:
    return EN if lang == "en" else KO
