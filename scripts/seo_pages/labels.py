"""Every visible string of the generated pages (Korean default, English optional), plus fixed vocabularies.

Templates read from here; no page text is written inside render/hub code.
"""
from __future__ import annotations

PICTOGRAMS = {
    "GHS01": ("폭발성", "Explosive"), "GHS02": ("인화성", "Flammable"), "GHS03": ("산화성", "Oxidizing"),
    "GHS04": ("고압가스", "Compressed gas"), "GHS05": ("부식성", "Corrosive"), "GHS06": ("급성 독성", "Acute toxicity"),
    "GHS07": ("경고(자극성 등)", "Harmful / irritant"), "GHS08": ("건강 유해성", "Health hazard"),
    "GHS09": ("수생환경 유해성", "Aquatic hazard"),
}

# intl list directions are the foreign country's own perspective (lists.py docstring)

INTL_DIRECTION = {
    "ko": {"import": "해당국 수입 시(한국에서 수출)", "export": "해당국 수출 시(한국으로 수입)"},
    "en": {"import": "on import into that country (KR export)", "export": "on export from that country (KR import)"},
}
KR_DIRECTION = {"ko": {"import": "수입", "export": "수출", "both": "수출입"},
                "en": {"import": "Import", "export": "Export", "both": "Import/Export"}}

# fixed sources of the substance page's own "sources" section and source lines (per-list source URLs come from the data itself).
# The site footer's "data sources" column is a different, shared list: nav_data.sources (frontend/public/chemip/nav_data.jsx).
SOURCES = [
    {"id": "kosha", "ko": "안전보건공단 물질안전보건자료(MSDS) — 공공데이터포털", "en": "KOSHA MSDS — Korea Public Data Portal",
     "short": {"ko": "KOSHA MSDS", "en": "KOSHA MSDS"}, "url": "https://www.data.go.kr/"},
    {"id": "law", "ko": "국가법령정보센터(법령 원문)", "en": "Korea Law Information Center (statutes)",
     "short": {"ko": "국가법령정보센터", "en": "Korea Law Information Center"}, "url": "https://www.law.go.kr/"},
    {"id": "ncis", "ko": "국립환경과학원 화학물질정보시스템(NCIS)", "en": "NIER Chemical Information System (NCIS)",
     "short": {"ko": "NCIS 화학물질 정보", "en": "NCIS chemical data"},
     "url": "https://ncis.nier.go.kr/"},
    {"id": "hs", "ko": "EU ECICS·관세청 HS 부호(품목번호)", "en": "EU ECICS / Korea Customs Service HS codes",
     "short": {"ko": "EU ECICS·HS 부호", "en": "EU ECICS / HS codes"},
     "url": "https://taxation-customs.ec.europa.eu/online-services/online-services-and-databases-customs/ecics-european-customs-inventory-chemical-substances_en"},
]

# substance page: which SOURCES (by id) each section's source line names (2026-12-06 design standard 4.5 "출처·갱신 줄").
# Sections not listed (intl, controlled, structure, incidents) carry their own per-row or per-section source text.
SECTION_SOURCES = {"msds": ("kosha",), "kr": ("law", "ncis"), "permits": ("law",), "obligations": ("law",), "hs": ("hs",)}

# incident record sources (render._incidents): short name on each case, credit + licence in the section note.
# Links go to the source's homepage from the incident DB's own source table; licence links from config.INCIDENT_LICENCE_URL.
# eMARS (CC BY 4.0) requires its attribution line verbatim and changes indicated (summaries are shortened).
INCIDENT_SOURCES = {
    "csb": {"short": {"ko": "미국 CSB", "en": "US CSB"},
            "credit": {"ko": "미국 화학안전조사위원회(CSB) 조사 보고서", "en": "US Chemical Safety Board (CSB) investigations"},
            "licence": {"ko": "퍼블릭 도메인", "en": "public domain"}},
    "emars": {"short": {"ko": "EU eMARS", "en": "EU eMARS"},
              "credit": {"ko": "Source: eMARS, European Commission JRC / EEA", "en": "Source: eMARS, European Commission JRC / EEA"},
              "licence": {"ko": "CC BY 4.0", "en": "CC BY 4.0"},
              "changes": {"ko": "요약은 원문을 줄인 것", "en": "summaries shortened"}},
    "kosha": {"short": {"ko": "KOSHA 재해사례", "en": "KOSHA accident cases"},
              "credit": {"ko": "한국산업안전보건공단 국내재해사례(공공데이터포털)", "en": "KOSHA domestic accident cases (Korea Public Data Portal)"},
              "licence": {"ko": "이용 제한 없음", "en": "no use restrictions"}},
    "nics": {"short": {"ko": "화학물질안전원", "en": "NICS"},
             "credit": {"ko": "화학물질안전원 화학사고 정보(공공데이터포털)", "en": "NICS chemical accident data (Korea Public Data Portal)"},
             "licence": {"ko": "이용 제한 없음", "en": "no use restrictions"}},
    "rmp": {"short": {"ko": "미국 EPA RMP", "en": "US EPA RMP"},
            "credit": {"ko": "미국 EPA RMP 사고 이력(Data Liberation Project)", "en": "US EPA RMP accident history (Data Liberation Project)"},
            "licence": {"ko": "퍼블릭 도메인", "en": "public domain"}},
}

# short names of the two-option language toggle (each language in its own script; layout.lang_switch), same as the app's
# APP_LANG_NAMES (app_labels.jsx)
LANG_SHORT = {"ko": "한", "en": "EN"}

# signal word (Korean or localized English) -> badge colour of the hero and the MSDS section
SIGNAL_KIND = {"위험": "danger", "Danger": "danger", "경고": "warn", "Warning": "warn"}

KO = {
    "lang": "ko", "locale": "ko_KR",
    "crumb_home": "ChemIP", "crumb_hub": "물질별 규제 요약",
    "cas": "CAS 번호",
    # one title pattern for every page: Korean name + English name + CAS + 규제·수출입(·MSDS); shorter forms only to fit
    "title": "{name} ({en}, CAS {cas}) 규제·수출입·MSDS 조회 | ChemIP",
    "title_noen": "{name} (CAS {cas}) 규제·수출입·MSDS 조회 | ChemIP",
    "title_short": "{name} CAS {cas} 규제·수출입·MSDS | ChemIP",
    "title_min": "CAS {cas} 규제·수출입·MSDS 조회 | ChemIP",
    # pages of substances with no KOSHA MSDS in ChemIP (some live seeds): no MSDS claim, 수출입 kept
    "title_nomsds": "{name} ({en}, CAS {cas}) 규제·수출입 조회 | ChemIP",
    "title_noen_nomsds": "{name} (CAS {cas}) 규제·수출입 조회 | ChemIP",
    "title_short_nomsds": "{name} CAS {cas} 규제·수출입 | ChemIP",
    "title_min_nomsds": "CAS {cas} 규제·수출입 조회 | ChemIP",
    # language switch shown on every page that has the other language (label = the other language's own name)
    "lang_other": "English", "lang_other_code": "en",
    # one primary + one secondary button; the description sits beside the button, not inside (design standard 4.10)
    "cta": "MSDS 16항목 보기", "cta_note": "ChemIP 물질 화면에서 MSDS 16개 항목과 상대국별 수출입 조회를 함께 봅니다.",
    "cta_search": "ChemIP에서 이 물질 검색", "cta_search_note": "ChemIP에서 규제와 상대국별 수출입 조회를 봅니다.",
    "cta2_label": "GHS 경고표지 만들기", "cta2_search": "통합 검색에서 찾기",
    # site header / footer (layout_header.py, layout_footer.py)
    # menu groups and items come from the app's nav_data.jsx (nav_data.py); these are the header/footer frame strings
    "nav_label": "사이트 메뉴", "nav_related": "관련", "nav_menu": "메뉴", "nav_close": "닫기", "skip": "본문으로 건너뛰기",
    "search_label": "물질 검색", "search_ph": "물질명 또는 CAS 번호 (예: 벤젠, 71-43-2)", "search_btn": "검색",
    "nav_home": "ChemIP 처음 화면",
    "foot_about": "화학물질 실무자를 위한 무료 화학물질 규제 안내 도구입니다. 소스 코드는 GNU AGPL-3.0 으로 공개되어 있습니다.",
    "foot_sources": "자료 출처", "foot_util": "보조 링크", "foot_aria": "사이트 정보",
    "foot_repo": "GitHub 저장소", "foot_license": "라이선스(AGPL-3.0)", "foot_readme": "설치 안내(README)",
    "foot_bottom": "© 2026 ChemIP 기여자 · AGPL-3.0", "foot_cite": "인용: Kim, ACS Chemical Health & Safety (2026), DOI",
    "foot_not_advice": "법적 자문이 아닙니다 · 원문을 확인하세요",
    # substance page head + table of contents (render_hero.py, render.py). 2026-12-06: no English eyebrow, one-line tally
    "tally_laws": "국내 법령", "tally_lists": "목록", "tally_permits": "인허가·신고", "tally_oblig": "수입·수출 의무",
    "tally_foreign": "해외 {juris}개국 목록", "tally_hs": "HS", "tally_label": "규제 요약 — 누르면 해당 절로 갑니다",
    "toc_title": "이 페이지", "toc_label": "이 페이지 목차",
    "src": "출처",
    "toc_msds": "MSDS 유해성", "toc_kr": "국내 법령 목록", "toc_permits": "인허가·신고", "toc_oblig": "수입·수출 의무",
    "toc_controlled": "수출입 통제", "toc_intl": "상대국 규제", "toc_hs": "HS 품목번호", "toc_related": "관련 물질",
    "toc_sources": "출처",
    "sec_msds": "MSDS 주요 유해성",
    "toc_struct": "구조식", "sec_struct": "구조식", "struct_alt": "{name} 구조식",
    "struct_find": "비슷한 구조 찾기", "struct_find_note": "구조식 검색에서 이 구조와 닮은 물질을 찾습니다.",
    "struct_note": "PubChem의 구조 정보(SMILES)를 RDKit으로 그렸습니다. 입체 배치 표시는 생략될 수 있습니다.",
    # related accident cases (render._incidents, incidents.py)
    "toc_incidents": "사고 사례", "sec_incidents": "관련 사고 사례",
    "inc_count": "사고 기록 {total}건", "inc_count_part": "사고 기록 {total}건 중 {shown}건",
    "inc_order": "요약이 있는 기록을 먼저, 최근 사고부터 보여 줍니다.",
    "inc_reported": "보고", "inc_causes": "원인", "inc_sources": "출처", "inc_en_only": "",
    "inc_note": ("사고 기록은 공개 자료를 원문 그대로 옮기고 길이만 줄인 참고 자료이며, 이 물질의 위험성 평가 결과가 아닙니다. "
                 "물질 연결은 원 기록의 물질 정보와 본문 검색을 따르므로 다른 물질이 주원인인 사고가 섞일 수 있습니다."),
    "signal": "신호어", "pictograms": "그림문자", "hazard_classes": "유해성·위험성 분류", "h_statements": "유해·위험 문구",
    "msds_none": "MSDS에 유해·위험 문구가 기재되어 있지 않습니다.",
    "msds_src": "안전보건공단 MSDS 제2항(유해성·위험성) 기준",
    "msds_absent": "ChemIP가 수집한 안전보건공단 MSDS에는 이 물질(CAS {cas}) 자료가 없습니다. 제조·공급사의 MSDS를 확인하십시오.",
    "sec_kr": "국내 법령별 등재 목록",
    "kr_count": "{laws}개 법령 · {lists}개 목록",
    "amended": "개정", "retrieved": "수집",
    "ncis": "화학물질관리법·화평법 분류(NCIS)",
    "ncis_inventory": "기존화학물질 목록 등재",
    "sec_permits": "인허가·신고 대상",
    "permits_note": "수량·용도·시설 조건은 원문 기준을 확인하십시오.",
    "sec_oblig": "수입·수출 시 한국 의무",
    "oblig_generic": "모든 수입 화학물질 공통: {items}",
    "oblig_none": "이 물질에만 해당하는 수입·수출 의무 규칙은 확인되지 않았습니다.",
    "customs": "세관장 확인 대상",
    "sec_controlled": "수출입 통제 목록 (CWC·호주그룹·마약류 원료물질)",
    "controlled_none": "화학무기금지협약(CWC)·호주그룹·마약류 원료물질 목록에는 등재되어 있지 않습니다.",
    "sec_intl": "상대국 규제 목록 (국가별)",
    "intl_count": "{juris}개국 · {lists}개 규제 목록",
    "intl_none": "ChemIP가 수집한 51개 상대국 규제 목록에는 등재되어 있지 않습니다.",
    "inventories": "기존물질 목록(인벤토리) 등재",
    "sec_hs": "HS 품목번호(HS6)",
    "hs_note": "EU ECICS 기준 참고 분류이며, 실제 품목분류는 세관 판단에 따릅니다.",
    "hs_none": "CAS 기준 HS 품목번호 대응 자료가 없습니다.",
    "sec_related": "같은 법령 목록에 오른 물질",
    "sec_sources": "출처",
    "data_date": "자료 기준일 {date}",
    "disclaimer": ("이 페이지는 공개 자료를 자동으로 정리한 참고용 요약이며 법률 자문이 아닙니다. "
                   "수량·함량·용도·시설 조건에 따라 적용 여부가 달라지므로 법령 원문과 관계 기관에 확인하십시오."),
    "updated": "최종 갱신 {date}",
    "summary": "{name}(CAS {cas})에 대해 확인된 규제: {clauses}.",
    "summary_none": "{name}(CAS {cas})에 대해 ChemIP가 수집한 국내외 규제 목록 등재는 확인되지 않았습니다.",
    "cl_kr": "국내 {laws}개 법령 {kr}개 목록", "cl_permits": "인허가·신고 {permits}건", "cl_oblig": "수입·수출 의무 {oblig}건",
    "cl_foreign": "해외 {juris}개국 {foreign}개 규제 목록", "cl_join": ", ",
    "summary_ctl": " 수출입 통제 목록 {n}건에도 등재되어 있습니다.",
    "summary_msds": " 안전보건공단 MSDS 기준 신호어는 '{signal}'이며 유해·위험 문구 {h}개가 기재되어 있습니다.",
    "desc": "{name}(CAS {cas}) 규제·수출입 요약: {clauses}.",
    "desc_none": "{name}(CAS {cas}) 규제·수출입 요약: ChemIP가 수집한 국내외 규제 목록에는 등재가 확인되지 않았습니다.",
    "desc_msds": " MSDS 신호어 {signal}, H문구 {h}개.",
    "desc_hs": " HS {hs6}.",
    # hub
    "hub_title": "화학물질별 규제·MSDS 요약 {n}종 | ChemIP",
    "hub_h1": "화학물질별 규제·MSDS 요약",
    "hub_desc": "국내 법령 목록·인허가·상대국 규제가 많은 화학물질 {n}종의 규제·MSDS 요약을 법령별·가나다순으로 찾아보세요. ChemIP 무료.",
    "hub_intro": ("널리 알려진 화학물질과 국내 법령 목록·인허가·상대국 규제 자료가 많은 화학물질 {n}종을 골라 요약했습니다. "
                  "법령 목록별 또는 이름 첫 글자로 찾아보세요. 다른 물질은 ChemIP 검색에서 조회할 수 있습니다."),
    "hub_by_law": "법령 목록별", "hub_by_initial": "이름 첫 글자별", "hub_other_initial": "기타",
    "hub_list_count": "{n}종",
    "hub_search": "ChemIP에서 물질 검색",
    "hub_filter": "이름 또는 CAS 번호로 거르기", "hub_filter_ph": "예: 벤젠, 71-43-2",
    "hub_stat_subs": "요약 물질", "hub_stat_lists": "법령 목록", "hub_stat_laws": "법령",
    # per-list hub
    "list_title": "{title} 해당 물질 {n}종 | ChemIP",
    "list_title_short": "{law} 목록 해당 물질 {n}종 | ChemIP",
    "list_desc": "{law} '{title}' 목록에 오른 화학물질 가운데 {n}종의 규제·MSDS 요약. 목록 전체 {total}종, 개정 {amended}.",
    "list_intro": "{law}의 '{title}' 목록에는 {total}개 물질(계열 포함)이 있습니다. 그중 ChemIP 요약 페이지가 있는 {n}종입니다.",
    "list_basis": "법적 근거", "list_source": "법령 원문", "col_name": "물질", "col_cas": "CAS",
}

EN = {
    **KO,
    "lang": "en", "locale": "en_US",
    "crumb_home": "ChemIP", "crumb_hub": "Substance summaries",
    "cas": "CAS RN",
    "title": "{name} (CAS {cas}) regulations, trade, MSDS | ChemIP",
    "title_noen": "{name} (CAS {cas}) regulations, trade, MSDS | ChemIP",
    "title_short": "{name} CAS {cas} regulations & trade | ChemIP",
    "title_min": "CAS {cas} regulations, trade, MSDS | ChemIP",
    "title_nomsds": "{name} (CAS {cas}) regulations & trade | ChemIP",
    "title_noen_nomsds": "{name} (CAS {cas}) regulations & trade | ChemIP",
    "title_short_nomsds": "{name} CAS {cas} regulations, trade | ChemIP",
    "title_min_nomsds": "CAS {cas} regulations & trade | ChemIP",
    "lang_other": "한국어", "lang_other_code": "ko",
    "cta": "View MSDS (16 sections)", "cta_note": "The ChemIP substance view has all 16 MSDS sections and trade checks by country.",
    "cta_search": "Search this substance in ChemIP", "cta_search_note": "ChemIP shows the regulations and trade checks by country.",
    "cta2_label": "Make a GHS label", "cta2_search": "Find in unified search",
    "nav_label": "Site menu", "nav_related": "Related", "nav_menu": "Menu", "nav_close": "Close", "skip": "Skip to content",
    "search_label": "Search substances", "search_ph": "Name or CAS number (e.g. benzene, 71-43-2)", "search_btn": "Search",
    "nav_home": "ChemIP home",
    "foot_about": "A free chemical regulation guide for people who handle chemicals at work. The source code is published under the GNU AGPL-3.0.",
    "foot_sources": "Data sources", "foot_util": "Secondary links", "foot_aria": "Site information",
    "foot_repo": "GitHub repository", "foot_license": "Licence (AGPL-3.0)", "foot_readme": "Installation guide (README)",
    "foot_bottom": "© 2026 ChemIP contributors · AGPL-3.0", "foot_cite": "Cite: Kim, ACS Chemical Health & Safety (2026), DOI",
    "foot_not_advice": "Not legal advice · Check the original sources",
    "tally_laws": "Korean laws", "tally_lists": "Lists", "tally_permits": "Permits & notifications", "tally_oblig": "Import/export duties",
    "tally_foreign": "Foreign lists ({juris} jurisdictions)", "tally_hs": "HS", "tally_label": "Regulatory summary — each item opens its section",
    "toc_title": "On this page", "toc_label": "Contents of this page",
    "src": "Sources",
    "toc_msds": "MSDS hazards", "toc_kr": "Korean lists", "toc_permits": "Permits", "toc_oblig": "Import/export duties",
    "toc_controlled": "Trade controls", "toc_intl": "Foreign lists", "toc_hs": "HS code", "toc_related": "Related",
    "toc_sources": "Sources",
    "sec_msds": "Key MSDS hazards", "signal": "Signal word", "pictograms": "Pictograms",
    "toc_struct": "Structure", "sec_struct": "Chemical structure", "struct_alt": "Chemical structure of {name}",
    "struct_find": "Find similar structures", "struct_find_note": "Opens structure search with this structure.",
    "struct_note": "Drawn with RDKit from the PubChem structure (SMILES). Stereo layout may be simplified.",
    "toc_incidents": "Incidents", "sec_incidents": "Related incidents",
    "inc_count": "{total} records", "inc_count_part": "{shown} of {total} records",
    "inc_order": "Records with a written account first, most recent first.",
    "inc_reported": "reported", "inc_causes": "Causes", "inc_sources": "Sources",
    "inc_en_only": "Korean-language records (KOSHA, NICS) are listed on the Korean page.",
    "inc_note": ("Incident records are quoted from public sources, shortened only, for reference; they are not a hazard "
                 "assessment of this substance. Substances are linked by the record's own substance data and by text search, "
                 "so incidents mainly caused by another substance may appear."),
    "hazard_classes": "Hazard classes", "h_statements": "Hazard statements",
    "msds_none": "No hazard statements are listed in the MSDS.", "msds_src": "KOSHA MSDS section 2",
    "msds_absent": "The KOSHA MSDS collection in ChemIP has no record for this substance (CAS {cas}). Check the supplier's MSDS.",
    "sec_kr": "Korean statutory lists", "kr_count": "{laws} laws · {lists} lists",
    "amended": "amended", "retrieved": "retrieved",
    "ncis": "Chemical Control Act / K-REACH categories (NCIS)", "ncis_inventory": "Existing chemical inventory",
    "sec_permits": "Permits and notifications", "permits_note": "Check quantity, use and facility conditions in the source text.",
    "sec_oblig": "Korean import / export obligations",
    "oblig_generic": "All imported chemicals: {items}",
    "oblig_none": "No substance-specific import/export rules were found.", "customs": "customs confirmation",
    "sec_controlled": "Controlled lists (CWC, Australia Group, drug precursors)",
    "controlled_none": "Not on the CWC, Australia Group or drug precursor lists.",
    "sec_intl": "Foreign regulatory lists by country", "intl_count": "{juris} jurisdictions · {lists} lists",
    "intl_none": "Not on any of the 51 foreign lists collected by ChemIP.", "inventories": "Inventory listings",
    "sec_hs": "HS code (HS6)", "hs_note": "Informative EU ECICS classification; customs rulings prevail.",
    "hs_none": "No CAS-to-HS mapping available.",
    "sec_related": "Substances on the same lists", "sec_sources": "Sources", "data_date": "Data as of {date}",
    "disclaimer": ("Automatically compiled from public data for reference only; not legal advice. "
                   "Applicability depends on quantity, concentration, use and facility; check the statutes and authorities."),
    "updated": "Last updated {date}",
    "summary": "Regulatory coverage of {name} (CAS {cas}): {clauses}.",
    "summary_none": "No listing of {name} (CAS {cas}) was found in the lists collected by ChemIP.",
    "cl_kr": "{kr} lists under {laws} Korean laws", "cl_permits": "{permits} permits or notifications",
    "cl_oblig": "{oblig} import/export obligations", "cl_foreign": "{foreign} foreign lists in {juris} jurisdictions", "cl_join": ", ",
    "summary_ctl": " It is also on {n} trade-control lists.",
    "summary_msds": " The KOSHA MSDS signal word is '{signal}' with {h} hazard statements.",
    "desc": "{name} (CAS {cas}) regulations and import/export rules: {clauses}.",
    "desc_none": "{name} (CAS {cas}) regulations and import/export rules: no listing found in the lists collected by ChemIP.",
    "desc_msds": " MSDS: {signal}, {h} H-statements.", "desc_hs": " HS {hs6}.",
    "list_source": "Source text", "list_basis": "Legal basis", "col_name": "Substance", "col_cas": "CAS RN",
    # hub
    "hub_title": "Chemical regulations & MSDS: {n} substances | ChemIP",
    "hub_h1": "Chemical regulation and MSDS summaries",
    "hub_desc": "Regulation, import/export and MSDS summaries for {n} chemicals with many Korean statutory lists, permits and foreign controls. Browse by list or A to Z. Free on ChemIP.",
    "hub_intro": ("Summaries for {n} well-known chemicals and chemicals with many Korean statutory lists, permits and foreign "
                  "regulatory listings. Browse by statutory list or by first letter. Other substances can be searched in ChemIP."),
    "hub_by_law": "By statutory list", "hub_by_initial": "By first letter", "hub_other_initial": "Other",
    "hub_list_count": "{n} substances",
    "hub_search": "Search substances in ChemIP",
    "hub_filter": "Filter by name or CAS number", "hub_filter_ph": "e.g. benzene, 71-43-2",
    "hub_stat_subs": "Substances", "hub_stat_lists": "Statutory lists", "hub_stat_laws": "Laws",
    # per-list hub
    "list_title": "{title}: {n} substances | ChemIP",
    "list_title_short": "{law} list: {n} substances | ChemIP",
    "list_desc": "Regulation and MSDS summaries of {n} chemicals on the {law} list '{title}'. {total} entries in the full list, amended {amended}.",
    "list_intro": "The {law} list '{title}' has {total} entries (including substance groups). ChemIP has summary pages for {n} of them.",
}

# Every English label must be English (only the language switch names Korean in Korean); validate.py checks this.
EN_HANGUL_ALLOWED = frozenset({"lang_other"})

