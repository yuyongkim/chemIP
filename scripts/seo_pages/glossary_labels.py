"""Page-shell strings of the static glossary pages, Korean and English (glossary_pages.py).

Term, category, exam, field and source names are NOT here: they come from the SPA's own glossary labels
(glossary_labels.jsx / _en.jsx) through glossary_export.cjs, so the two never drift.
"""
from __future__ import annotations

KO = {
    "lang": "ko", "locale": "ko_KR", "lang_other": "English", "lang_other_code": "en",
    "crumb_home": "ChemIP", "crumb_hub": "용어사전",
    "hub_title": "화학안전·규제 용어사전 {n}개 용어 | ChemIP",
    "hub_desc": "공정안전·화재폭발·산업위생·독성·화학물질 규제·위험물·화학공학 용어 {n}개를 한국어와 영어로 풀이합니다. 법정 용어에는 근거 조문을 붙였습니다.",
    "hub_h1": "화학안전·규제 용어사전",
    "hub_by_cat": "분류별 용어",
    "hub_picks": "자주 찾는 용어",
    "hub_filter": "용어 찾기", "hub_filter_ph": "용어 이름 일부 (예: 인화점, HAZOP)",
    "hub_cat_more": "전체 보기",
    "hub_all_hint": "첫 글자를 눌러 펼치거나, 위 찾기 칸에 입력하세요.",
    "hub_cat_count": "{n}개",
    "hub_all": "가나다순 전체 용어",
    "hub_all_intro": "설명 페이지가 있는 용어 {n}개를 첫 글자 순서로 모두 실었습니다.",
    "other_initial": "기타",
    "cat_title": "{cat} 용어 {n}개 뜻·정의 | ChemIP 용어사전",
    "cat_desc": "{cat} 분야 용어 {n}개의 뜻을 한국어와 영어로 풀이합니다: {sample}",
    "cat_h1": "{cat} 용어",
    "cat_intro": "{cat} 분야 용어 {n}개입니다. 용어 이름을 누르면 자세한 설명으로 갑니다.",
    "term_title": "{term} 뜻·정의 ({en}) | ChemIP 용어사전",
    "term_title_short": "{term} 뜻·정의 | ChemIP 용어사전",
    "term_desc_prefix": "{term}: ",
    "same_cat": "같은 분류의 다른 용어",
    "formulas": "관련 계산식",
    "formulas_intro": "이 용어를 쓰는 ChemIP 계산기의 식입니다. 값을 넣어 바로 계산할 수 있습니다.",
    "formula_open": "계산기 열기",
    "kosha": "관련 KOSHA 기술지침",
    "kosha_intro": "이 용어를 다루는 안전보건공단 KOSHA Guide입니다. 제목에 용어가 들어간 지침을 먼저 실었습니다.",
    "kosha_guide": "KOSHA Guide {code}",
    "kosha_year": "{year}년",
    "kosha_formulas": "지침의 식 (PDF와 대조 확인)",
    "kosha_eq": "식 {eq}",
    "kosha_note": "출처: 안전보건공단 KOSHA Guide. 원문은 산업안전포털에서 지침 번호로 검색해 확인하세요.",
    "kosha_portal": "산업안전포털 열기",
    "open_app": "용어사전 화면에서 보기",
    "all_terms": "용어사전 전체 보기",
    "other_lang_name": "영어",
    "substances": "물질별 규제·수출입·MSDS 요약",
    "updated": "갱신 {date}",
}

EN = {
    "lang": "en", "locale": "en_US", "lang_other": "한국어", "lang_other_code": "ko",
    "crumb_home": "ChemIP", "crumb_hub": "Glossary",
    "hub_title": "Chemical safety & regulation glossary: {n} terms | ChemIP",
    "hub_desc": "{n} terms in process safety, fire and explosion, industrial hygiene, toxicology, chemical regulation, hazardous materials and chemical engineering, in English and Korean.",
    "hub_h1": "Chemical safety and regulation glossary",
    "hub_by_cat": "Terms by category",
    "hub_picks": "Frequently looked up",
    "hub_filter": "Find a term", "hub_filter_ph": "Part of a term (e.g. flash point, HAZOP)",
    "hub_cat_more": "See all",
    "hub_all_hint": "Open a letter, or type in the search box above.",
    "hub_cat_count": "{n} terms",
    "hub_all": "All terms A–Z",
    "hub_all_intro": "Every one of the {n} terms that has its own page, by first letter.",
    "other_initial": "Other",
    "cat_title": "{cat}: {n} terms defined | ChemIP Glossary",
    "cat_desc": "Definitions of {n} {cat} terms in English and Korean: {sample}",
    "cat_h1": "{cat} terms",
    "cat_intro": "{n} terms in {cat}. Select a term for the full entry.",
    "term_title": "{term}: definition | ChemIP Glossary",
    "term_title_short": "{term} | ChemIP Glossary",
    "term_desc_prefix": "{term}: ",
    "same_cat": "More terms in this category",
    "formulas": "Related formulas",
    "formulas_intro": "Formulas of the ChemIP calculators that use this term. Open one to calculate with your own values.",
    "formula_open": "Open calculator",
    "kosha": "Related KOSHA guides",
    "kosha_intro": "Technical guides of the Korea Occupational Safety and Health Agency (KOSHA) on this term. The guides are in Korean.",
    "kosha_guide": "KOSHA Guide {code}",
    "kosha_year": "{year}",
    "kosha_formulas": "Formulas in the guide (checked against the PDF)",
    "kosha_eq": "Eq. {eq}",
    "kosha_note": "Source: KOSHA Guide, Korea Occupational Safety and Health Agency. Search the guide number on the KOSHA portal for the original (Korean).",
    "kosha_portal": "Open the KOSHA portal",
    "open_app": "Open in the glossary screen",
    "all_terms": "All glossary terms",
    "other_lang_name": "Korean",
    "substances": "Regulations by substance",
    "updated": "Updated {date}",
}

# English strings that may contain Hangul (the switch to the Korean page)
EN_HANGUL_ALLOWED = {"lang_other"}


def get(lang: str) -> dict:
    return EN if lang == "en" else KO
