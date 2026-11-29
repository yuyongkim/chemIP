"""Copy of the static tool pages /tools/<slug>/ (tool_pages.py), Korean and English, one entry per SPA screen in
config.TOOL_VIEWS. Data only.

Every statement was checked against the screen's code and labels on 2026-11-29 (view file named in "src"): screen title
and lede, inputs, outputs, export buttons, data sources, deep-link parameters and disclaimers. Keep it that way: when a
screen changes, change its entry here. Not claimed on purpose: PNG/file download or substance search on ghslabel; any export
on mixghs, compat or prtr; NFPA / CCPS / EPA CRW data in compat (the screen says it does not use them); English law text.

Fields per entry:
  src        view file in frontend/public/chemip (what this entry describes)
  calcs      calculator keys for "related calculators" (must be calculators that have a page)
  tools      related tool keys (must be in config.TOOL_VIEWS)
  second     optional second button: {"to": key of tool_pages.SECOND_TARGETS, "ko": label, "en": label}
  ko / en    name (h1), title (<title>, <= 60), desc (meta, <= 155), lead, what [..], steps [..], data [..], limits [..],
             cta (button label), cta_note
"""
from __future__ import annotations

TOOLS = {
    "ghslabel": {
        "src": "ghs_label_view.jsx",
        "calcs": ["mix_flash_point", "ppm_mgm3"],
        "tools": ["mixghs", "compat", "applicability"],
        "second": {"to": "cas_hub", "ko": "물질 페이지에서 열기", "en": "Open from a substance page"},
        "ko": {
            "name": "GHS 경고표지 만들기",
            "title": "GHS 경고표지 만들기 · MSDS 2항으로 인쇄용 표지 | ChemIP",
            "desc": "MSDS 2항의 그림문자·신호어·유해·위험문구·예방조치문구로 인쇄용 GHS 경고표지를 만듭니다. A4·A5·100×70 mm, 한국어·영어 표지, 인쇄·PDF 저장. 무료.",
            "lead": "MSDS 2항의 그림문자·신호어·유해·위험문구·예방조치문구로 인쇄용 GHS 경고표지를 만듭니다. 물질 페이지에서 열면 값이 채워지고, 직접 넣어도 됩니다.",
            "what": [
                "제품명·CAS 번호·신호어(위험·경고·없음)·그림문자(GHS01~GHS09)·유해·위험문구(H)·예방조치문구(P: 예방·대응·저장·폐기)·공급자 정보를 한 장의 표지로 배치합니다.",
                "표지 크기는 A4 가로, A5 가로, 소형 100×70 mm 가운데 고르고, 표지 언어는 화면 언어와 따로 한국어·영어로 고릅니다.",
                "예방조치문구가 많으면 6개만 싣고 나머지는 MSDS 참고로 돌리는 줄이기 옵션이 있습니다.",
                "결과는 미리보기로 바로 보이고 브라우저 인쇄 창에서 인쇄하거나 PDF 로 저장합니다.",
            ],
            "steps": [
                "ChemIP 물질 페이지의 ‘GHS 경고표지 만들기’ 단추로 열면 그 물질의 MSDS 2항 값이 채워집니다. 그냥 열면 직접 넣는 모드입니다.",
                "그림문자·신호어·H 문구·P 문구를 확인하고 고칩니다. 공급자 이름·주소·전화·긴급 연락처를 넣습니다.",
                "표지 크기·표지 언어·예방조치문구 줄이기를 고릅니다.",
                "‘인쇄 / PDF 저장’을 누릅니다. 용지 크기는 고른 크기와 같게, 배율은 100% 로 맞춥니다.",
            ],
            "data": [
                "안전보건공단(KOSHA) MSDS 2항(그림문자·신호어·H·P 문구)",
                "그림문자: UNECE GHS 공식 그림문자(공공 영역)",
                "H·P 문구: KOSHA MSDS 문안, PubChem GHS 코드표(UN GHS 개정 11판)",
            ],
            "limits": [
                "표지 내용의 책임은 표지를 붙이는 사업주·공급자에게 있습니다. 붙이기 전에 최신 MSDS 와 대조하십시오(산업안전보건법 제115조, 고용노동부 고시).",
                "국내 고시 문안이 아직 없는 문장은 ChemIP 가 옮긴 비공식 번역이며 * 로 표시됩니다.",
                "공급자 정보는 이 브라우저에만 저장됩니다.",
            ],
            "cta": "경고표지 만들기 열기", "cta_note": "직접 넣는 모드로 엽니다",
        },
        "en": {
            "name": "GHS label maker",
            "title": "GHS label maker: printable labels from SDS section 2 | ChemIP",
            "desc": "Make a printable GHS label from SDS section 2: pictograms, signal word, hazard and precautionary statements. A4, A5 or 100×70 mm, Korean or English. Free.",
            "lead": "Make a printable GHS label from SDS section 2: pictograms, signal word, hazard and precautionary statements. Open it from a substance page to fill the fields, or type them in.",
            "what": [
                "Lays out the product name, CAS number, signal word (Danger, Warning or none), pictograms (GHS01 to GHS09), hazard statements (H), precautionary statements (P: prevention, response, storage, disposal) and supplier details on one label.",
                "Label sizes are A4 landscape, A5 landscape and a small 100×70 mm label; the label language (Korean or English) is chosen separately from the screen language.",
                "An option keeps six precautionary statements and refers to the SDS for the rest.",
                "The label is previewed live and printed, or saved as PDF, from the browser's print dialog.",
            ],
            "steps": [
                "Open it with the 'Make a GHS label' button of a ChemIP substance page to fill in that substance's SDS section 2. Opened directly, it starts in manual mode.",
                "Check and edit the pictograms, signal word and H and P statements, and add the supplier's name, address, phone and emergency number.",
                "Pick the label size, the label language and whether to shorten the precautionary statements.",
                "Select 'Print / save PDF'. Set the paper size to the chosen size and the scale to 100%.",
            ],
            "data": [
                "KOSHA (Korea Occupational Safety and Health Agency) MSDS section 2: pictograms, signal word, H and P statements",
                "Pictograms: official UNECE GHS pictograms (public domain)",
                "H and P phrases: KOSHA MSDS wording and the PubChem GHS code table (UN GHS Rev. 11)",
            ],
            "limits": [
                "The employer or supplier who applies the label is responsible for its content. Check it against the latest SDS before use (Korean Occupational Safety and Health Act, Article 115).",
                "Sentences that have no official Korean wording yet are unofficial ChemIP translations, marked with *.",
                "Supplier details are stored in this browser only.",
            ],
            "cta": "Open the GHS label maker", "cta_note": "starts in manual mode",
        },
    },
    "mixghs": {
        "src": "mixghs_view.jsx",
        "calcs": ["mix_flash_point", "mix_lfl", "mix_exposure"],
        "tools": ["ghslabel", "compat", "applicability"],
        "ko": {
            "name": "혼합물 GHS 분류",
            "title": "혼합물 GHS 분류 계산 · 가산식·ATEmix·농도 한계 | ChemIP",
            "desc": "성분의 CAS 와 함량(% w/w)으로 GHS·CLP 가산식과 농도 한계에 따라 혼합물의 건강·환경 유해성을 분류하고 표지 요소와 단계별 근거를 보여 줍니다. 무료.",
            "lead": "성분의 CAS 와 함량(% w/w)을 넣으면 GHS·CLP 가산식과 농도 한계로 혼합물의 건강·환경 유해성을 분류하고 표지 요소와 단계별 근거를 보여 줍니다.",
            "what": [
                "성분 20개까지 물질 이름·CAS 로 찾거나 직접 이름을 넣고 함량(% w/w)을 적습니다.",
                "성분마다 분류 출처를 EU CLP 부속서 VI, KOSHA MSDS 2항, 직접 입력 가운데 고릅니다. 직접 입력에는 CLP 분류 코드·ATE·특정 농도 한계(SCL)·M-계수를 적을 수 있습니다.",
                "결과로 혼합물의 그림문자·신호어·H 문구·분류 목록과 단계별 근거(ATEmix 식, 가산 합계, 수생환경 합산)를 화면에 보여 줍니다.",
            ],
            "steps": [
                "성분을 더하거나 ‘예시 불러오기’로 ECHA 지침 예시 3가지 가운데 하나를 엽니다.",
                "성분마다 함량(% w/w)을 넣습니다.",
                "성분마다 분류 출처를 확인하거나 바꿉니다. 급성 독성 자료가 없는 성분은 표시합니다.",
                "분류 결과와 단계별 근거를 읽습니다.",
            ],
            "data": [
                "UN GHS 개정 10판(2023), EU CLP 규정 (EC) No 1272/2008 부속서 I 의 분류 기준",
                "EU CLP 부속서 VI 조화 분류(유럽화학물질청 ECHA 표)",
                "안전보건공단(KOSHA) MSDS 2항(공공데이터포털)",
            ],
            "limits": [
                "참고용 계산입니다. 국내 MSDS 작성 기준(고용노동부 고시)의 농도 한계는 이 도구(CLP 기준)와 다를 수 있습니다.",
                "혼합물 시험 자료·가교 원리(bridging)·전문가 판단이 성분 계산보다 우선합니다. 물리적 위험성은 계산하지 않습니다.",
            ],
            "cta": "혼합물 GHS 분류 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "Mixture GHS classification",
            "title": "Mixture GHS classification: additivity, ATEmix | ChemIP",
            "desc": "Classify a mixture's health and environmental hazards from component CAS numbers and % w/w with the GHS/CLP additivity formulas and limits, with a step-by-step rationale.",
            "lead": "Enter each component's CAS number and concentration (% w/w). The mixture's health and environmental hazards are classified with the GHS/CLP additivity formulas and concentration limits, with the label elements and a step-by-step rationale.",
            "what": [
                "Up to 20 components, found by name or CAS number or typed in by name, each with its concentration in % w/w.",
                "Each component takes its classification from EU CLP Annex VI, KOSHA MSDS section 2 or manual entry; manual entries accept CLP hazard codes, ATE values, specific concentration limits (SCL) and M-factors.",
                "The result shows the mixture's pictograms, signal word, H statements and classifications, with a step-by-step rationale (ATEmix formula, additivity sums, aquatic summation), on screen.",
            ],
            "steps": [
                "Add components, or use 'Load an example' for one of three ECHA guidance examples.",
                "Enter each component's concentration (% w/w).",
                "Check or change each component's classification source, and flag components with no acute toxicity data.",
                "Read the classification and the step-by-step rationale.",
            ],
            "data": [
                "Classification criteria of UN GHS Rev. 10 (2023) and EU CLP Regulation (EC) No 1272/2008, Annex I",
                "EU CLP Annex VI harmonised classifications (European Chemicals Agency table)",
                "KOSHA MSDS section 2 (Korea Public Data Portal)",
            ],
            "limits": [
                "A reference calculation. The concentration limits of the Korean MSDS rules may differ from this CLP-based tool.",
                "Test data on the mixture, bridging principles and expert judgement take precedence over the component calculation. Physical hazards are not calculated.",
            ],
            "cta": "Open mixture classification", "cta_note": "opens in ChemIP",
        },
    },
    "compat": {
        "src": "compat_view.jsx",
        "calcs": ["runaway", "mix_lfl"],
        "tools": ["mixghs", "applicability", "hazop"],
        "ko": {
            "name": "저장 혼촉 매트릭스",
            "title": "혼재·혼촉 위험 확인 · 저장 혼촉 매트릭스 | ChemIP",
            "desc": "같이 두려는 물질 2~10개를 고르면 위험물안전관리법 혼재 기준, IMDG 격리표, GHS 분류로 짝마다 같이 두면 위험한지 판정하고 이유를 보여 줍니다. 무료.",
            "lead": "창고·실험실에 같이 두려는 물질을 2~10개 고르면 공개 규칙(위험물안전관리법 혼재 기준, IMDG 격리표, GHS 분류)으로 짝마다 판정합니다.",
            "what": [
                "물질 2~10개를 이름이나 CAS 번호로 찾아 넣으면 짝마다 판정한 N×N 매트릭스를 그립니다: × 같이 두면 위험, △ 주의, ○ 공통 규칙상 문제 없음, ? 판정할 분류 없음.",
                "칸을 누르면 그 짝의 판정 이유를 보여 주고, 짝별 판정 목록과 물질별 반응성 분류를 함께 보여 줍니다.",
                "주소에 CAS 번호를 쉼표로 이어 붙여(?view=compat&cas=…) 같은 조합을 바로 열 수 있습니다.",
            ],
            "steps": [
                "물질 이름이나 CAS 번호로 찾아 2~10개를 더합니다(‘예시 불러오기’: 질산·아세톤·수산화나트륨·과산화수소).",
                "매트릭스에서 ×·△ 칸을 찾습니다.",
                "칸을 눌러 그 짝의 판정 이유를 읽습니다.",
                "물질별 반응성 분류와 MSDS 7항·10항을 확인합니다.",
            ],
            "data": [
                "위험물안전관리법 시행규칙 별표 19 부표 2(혼재 기준)",
                "IMDG Code 7.2.4(격리표)",
                "GHS 분류: 안전보건공단(KOSHA) MSDS 2항, EU CLP 부속서 VI; MSDS 9항 pH",
            ],
            "limits": [
                "분류에서 나온 선별 결과입니다. MSDS 7항(취급·저장)과 10항(안정성·반응성)을 반드시 확인하십시오.",
                "○ 는 공통 규칙에 걸리지 않았다는 뜻일 뿐 함께 두어도 안전하다는 보증이 아닙니다.",
                "위험물 혼재 기준은 지정수량의 1/10 이하에는 적용되지 않습니다.",
            ],
            "cta": "저장 혼촉 매트릭스 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "Storage compatibility matrix",
            "title": "Chemical storage compatibility matrix | ChemIP",
            "desc": "Pick 2 to 10 substances to store together. Each pair is judged with the Korean dangerous-substances mixing rule, the IMDG segregation table and GHS classification.",
            "lead": "Pick 2–10 substances you plan to store together in a warehouse or lab. Each pair is judged with public rules: the Korean dangerous-substances mixing rule, the IMDG segregation table and GHS classification.",
            "what": [
                "Find 2 to 10 substances by name or CAS number and get an N×N matrix with a verdict for each pair: × dangerous together, △ caution, ○ no issue under the common rules, ? no classification to judge.",
                "Selecting a cell shows the reasons for that pair; the pair-by-pair verdicts and each substance's reactivity classes are listed as well.",
                "CAS numbers joined by commas in the address (?view=compat&cas=…) reopen the same set.",
            ],
            "steps": [
                "Find and add 2 to 10 substances by name or CAS number ('Load an example': nitric acid, acetone, sodium hydroxide, hydrogen peroxide).",
                "Look for × and △ cells in the matrix.",
                "Select a cell to read the reasons for that pair.",
                "Check each substance's reactivity classes and SDS sections 7 and 10.",
            ],
            "data": [
                "Korean Enforcement Rule of the Safety Control of Dangerous Substances Act, Annex 19, Table 2 (mixed storage)",
                "IMDG Code 7.2.4 (segregation table)",
                "GHS classification: KOSHA MSDS section 2 and EU CLP Annex VI; pH from SDS section 9",
            ],
            "limits": [
                "A screening result derived from classifications. Always check SDS sections 7 (handling and storage) and 10 (stability and reactivity).",
                "○ only means that no common rule was triggered; it does not guarantee that storing the pair together is safe.",
                "The Korean mixing rule does not apply below one tenth of the designated quantity.",
            ],
            "cta": "Open the compatibility matrix", "cta_note": "opens in ChemIP",
        },
    },
    "hazop": {
        "src": "hazop_view.jsx",
        "calcs": ["area_class", "tank_losses", "relief_valve", "release"],
        "tools": ["compat", "applicability", "feed"],
        "ko": {
            "name": "HAZOP 워크시트 작성기",
            "title": "HAZOP 워크시트 작성기 · KOSHA GUIDE 기록지 양식 | ChemIP",
            "desc": "노드를 만들고 변수×가이드워드 표에서 이탈을 골라 원인·결과·안전조치·위험도·개선권고를 적습니다. KOSHA GUIDE C-C-37·C-C-41 열 순서, CSV·PDF. 무료.",
            "lead": "검토구간(노드)을 만들고 변수 × 가이드워드 표에서 이탈을 골라 원인·결과·현재안전조치·위험도·개선권고를 적습니다. KOSHA GUIDE C-C-37·C-C-41 의 기록지 열 순서를 따릅니다.",
            "what": [
                "검토 머리(이름·도면·날짜·팀)와 공정 종류(연속공정 C-C-37, 회분식 공정 C-C-41)를 정하고 노드를 60개까지 만듭니다. 노드마다 설계 의도·설비 종류·취급 물질을 적습니다.",
                "변수 17종 × 가이드워드 표에서 칸을 눌러 이탈을 더하고, 원인·결과·현재안전조치·S×L 위험도(4×3, 3×3, 5×5 척도)·개선권고·담당·기한·상태를 적습니다.",
                "제안 목록에 일반 예시와 그 물질의 MSDS 2항 H 문구·9항 물성, 같은 물질의 사고 사례 원인을 보여 줍니다.",
                "‘CSV 내려받기’(엑셀에서 열림)와 ‘인쇄 / PDF’로 내보냅니다. 작성 중인 내용은 이 브라우저에 자동 저장됩니다.",
            ],
            "steps": [
                "검토 머리를 채웁니다(‘예시 불러오기’: 톨루엔 예시).",
                "노드를 더하고 설계 의도와 취급 물질을 적습니다.",
                "변수 × 가이드워드 표의 칸을 눌러 이탈을 더합니다.",
                "제안 목록을 참고해 원인·결과·안전조치·S·L·개선권고를 적습니다.",
                "CSV 로 내려받거나 인쇄·PDF 로 저장합니다.",
            ],
            "data": [
                "KOSHA GUIDE C-C-37-2026(연속공정), C-C-41-2026(회분식 공정) 기록지 열 순서",
                "IEC 61882:2016",
                "안전보건공단(KOSHA) MSDS 2항·9항, 사고 사례: Chem_Eng 사고 DB",
            ],
            "limits": [
                "작성 보조 도구입니다. HAZOP 은 팀 검토이며 이 화면의 제안 목록은 빠짐없는 목록이 아닙니다.",
                "공정안전보고서(산업안전보건법 시행규칙 제50조)에 넣는 위험성평가는 사업장이 직접 수행·확인해야 합니다. 결과지를 그대로 제출 자료로 쓰지 마십시오.",
                "내용은 이 브라우저(localStorage)에만 저장됩니다.",
            ],
            "cta": "HAZOP 워크시트 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "HAZOP worksheet builder",
            "title": "HAZOP worksheet builder: KOSHA GUIDE columns | ChemIP",
            "desc": "Create study nodes, pick deviations from a parameter × guide-word matrix and record causes, consequences, safeguards, risk and recommendations. CSV and PDF. Free.",
            "lead": "Create study nodes, pick deviations from the parameter × guide-word matrix, and record causes, consequences, existing safeguards, risk and recommendations. The column order follows the record sheets of KOSHA GUIDE C-C-37 and C-C-41.",
            "what": [
                "Set the study header (name, drawing, date, team) and the process type (continuous, C-C-37; batch, C-C-41), then create up to 60 nodes, each with its design intent, equipment type and handled substance.",
                "Select cells of the 17-parameter × guide-word matrix to add deviations, and record causes, consequences, existing safeguards, S×L risk (4×3, 3×3 or 5×5 scale), recommendations, owner, due date and status.",
                "A suggestion list offers generic examples plus the substance's SDS section 2 H statements, section 9 properties and incident causes for the same substance.",
                "Export with 'Download CSV' (opens in Excel) or 'Print / PDF'. Work in progress is saved automatically in this browser.",
            ],
            "steps": [
                "Fill in the study header ('Load example': a toluene example).",
                "Add a node with its design intent and substance.",
                "Select matrix cells to add deviations.",
                "Fill in causes, consequences, safeguards, S, L and recommendations, using the suggestions.",
                "Download the CSV, or print or save as PDF.",
            ],
            "data": [
                "Record-sheet columns of KOSHA GUIDE C-C-37-2026 (continuous) and C-C-41-2026 (batch)",
                "IEC 61882:2016",
                "KOSHA MSDS sections 2 and 9; incident cases from the Chem_Eng incident database",
            ],
            "limits": [
                "A worksheet aid. HAZOP is a team review, and the suggestion list on this screen is not exhaustive.",
                "The risk assessment in a Korean process safety report must be carried out and confirmed by the site itself; do not submit this worksheet as is.",
                "Content is stored in this browser (localStorage) only.",
            ],
            "cta": "Open the HAZOP worksheet", "cta_note": "opens in ChemIP",
        },
    },
    "applicability": {
        "src": "apl_view.jsx",
        "calcs": ["offsite", "vessel_volume"],
        "tools": ["law", "compat", "prtr"],
        "ko": {
            "name": "적용 법규 판정기",
            "title": "인허가 적용성 판정 · PSM·화관법·위험물 수량 | ChemIP",
            "desc": "취급 물질과 최대보유량으로 PSM 규정량, 화학물질관리법 규정수량(1군·2군), 위험물 지정수량 배수를 한 번에 따져 보고 근거 조문을 붙입니다. 무료 사전 검토.",
            "lead": "취급 물질과 최대보유량을 표로 넣으면 산업안전보건법 공정안전보고서(PSM) 규정량, 화학물질관리법 규정수량(1군·2군), 위험물안전관리법 지정수량 배수를 한 번에 따져 봅니다.",
            "what": [
                "물질 30행까지 수량·단위(kg, t, L, m³)·밀도·함량(wt %)·상태·시설·PSM 구분·위험물 품명을 표로 넣습니다.",
                "법별 판정 요약을 ‘해당 / 해당 없음 / 확인 필요’로 보여 주고, PSM 은 R = ΣC/T, 화학물질관리법은 1군·2군 구분, 위험물은 시설별 지정수량 배수와 허가·안전관리자·예방규정·정기점검 항목을 보여 줍니다.",
                "판정 이유마다 근거 조문과 법제처 국가법령정보센터 원문 링크를 붙입니다. 방유제 용량·최대보유량 도우미가 있습니다.",
                "‘인쇄 / PDF’와 ‘CSV 받기’로 내보냅니다.",
            ],
            "steps": [
                "취급 물질과 최대보유량을 표에 넣거나 예시(혼합 사업장 4종, 염소 2.5 t)를 엽니다.",
                "밀도·함량·상태를 맞춥니다.",
                "법별 판정 요약과 법마다의 판정 근거를 읽습니다.",
                "필요하면 방유제 도우미를 씁니다.",
                "인쇄하거나 CSV 로 받습니다.",
            ],
            "data": [
                "산업안전보건법·화학물질관리법·위험물안전관리법 조문(법제처 국가법령정보센터 원문과 대조, 2026-10-24), 화학물질안전원고시 제2026-4호",
                "NCIS 유해화학물질 지정 현황",
                "안전보건공단(KOSHA) MSDS 9항(인화점·폭발 하한·밀도)과 15항(법적 규제 현황)",
            ],
            "limits": [
                "법적 판단이 아닌 사전 검토용입니다. 최종 판단은 관할 기관과 전문가 확인이 필요합니다.",
                "법령·고시가 바뀌면 결과가 달라질 수 있고, 시설 배치·공정 조건·업종 등 화면에 넣지 않은 사정은 반영하지 않습니다.",
            ],
            "cta": "적용 법규 판정기 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "Regulatory applicability checker",
            "title": "Korean chemical law applicability checker | ChemIP",
            "desc": "Check Korean PSM threshold quantities, Chemical Control Act tiers and hazardous-materials multiples from your substances and maximum quantities, with cited articles.",
            "lead": "Enter the substances you handle and their maximum quantities to check, in one pass, the Korean process safety management (PSM) thresholds, the Chemical Control Act threshold quantities (tier 1 and 2) and the hazardous-materials designated-quantity multiples.",
            "what": [
                "An inventory table of up to 30 rows: quantity, unit (kg, t, L, m³), density, wt %, state, facility, PSM class and hazardous-materials item.",
                "A per-law summary with the verdicts 'applies / does not apply / needs checking'; PSM as R = ΣC/T, the Chemical Control Act tier, and per-facility designated-quantity multiples with permit, safety manager, prevention rule and inspection items.",
                "Every reason cites its article with a link to law.go.kr. A helper sizes the dike capacity and maximum quantity.",
                "Export with 'Print / PDF' or 'Download CSV'.",
            ],
            "steps": [
                "Enter the inventory, or load an example (a mixed site with four substances, or 2.5 t of chlorine).",
                "Adjust density, concentration and state.",
                "Read the summary and each law's reasons.",
                "Use the dike helper if needed.",
                "Print, or download the CSV.",
            ],
            "data": [
                "Articles of the Korean Occupational Safety and Health Act, Chemical Control Act and Safety Control of Dangerous Substances Act, checked against law.go.kr (2026-10-24), and NICS Notice No. 2026-4",
                "NCIS hazardous chemical designations",
                "KOSHA MSDS section 9 (flash point, lower flammable limit, density) and section 15 (regulatory information)",
            ],
            "limits": [
                "A preliminary review, not a legal determination. The final decision needs the competent authority and an expert.",
                "Results change when laws and notices change, and site layout, process conditions or industry details not entered on the screen are not considered.",
            ],
            "cta": "Open the applicability checker", "cta_note": "opens in ChemIP",
        },
    },
    "prtr": {
        "src": "prtr_map_view.jsx",
        "calcs": ["tank_losses", "gaussian_plume"],
        "tools": ["feed", "applicability", "law"],
        "second": {"to": "cas_hub", "ko": "물질별 규제 요약", "en": "Regulations by substance"},
        "ko": {
            "name": "취급 사업장 지도",
            "title": "화학물질 배출 사업장 지도 · PRTR 시도별 | ChemIP",
            "desc": "화학물질 배출·이동량(PRTR) 신고 사업장을 물질별로 시도·시군구 지도와 표로 보여 줍니다. 사업장 수·배출량·이동량, 사업장 목록. 무료.",
            "lead": "화학물질 배출·이동량(PRTR) 신고 사업장을 시도별로 보여 줍니다. 값은 사업장이 신고한 연간 배출량·이동량 그대로입니다.",
            "what": [
                "자료가 있는 물질 가운데 하나를 고르면 17개 시도 지도를 사업장 수·배출량·이동량 가운데 고른 기준으로 칠하고, 시도별 표와 합계를 보여 줍니다.",
                "시도를 누르면 시군구별 나눔과 사업장 목록(이름·주소·배출량·이동량)을 보여 줍니다.",
                "주소에 CAS 번호를 붙여(?view=prtr&cas=…) 그 물질의 지도를 바로 엽니다.",
            ],
            "steps": [
                "물질을 고릅니다(목록 거르기, 사업장이 많은 물질).",
                "기준을 사업장 수·배출량·이동량 가운데 고릅니다.",
                "지도나 표에서 시도를 누릅니다.",
                "사업장 목록을 봅니다.",
            ],
            "data": [
                "화학물질 배출·이동량 정보(PRTR), 기후에너지환경부 화학물질안전원(공공데이터포털 15024756, 이용허락범위 제한 없음)",
                "지도 경계: geoBoundaries gbOpen KOR ADM1(Natural Earth, 공공 영역)",
            ],
            "limits": [
                "배출량·이동량은 사업장이 신고한 연간 값(kg/년) 그대로입니다. 이 지도는 사업장의 위험성이나 법규 준수 여부를 판단하지 않습니다.",
                "주소로 시도를 정하지 못한 사업장은 지도·표에서 빠집니다.",
            ],
            "cta": "취급 사업장 지도 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "Facility map",
            "title": "Korean PRTR facility map by substance | ChemIP",
            "desc": "Facilities that filed a Korean PRTR report for a substance, mapped by province and district with counts, releases, transfers and a facility list. Free.",
            "lead": "Facilities that filed a Korean PRTR (Pollutant Release and Transfer Register) report, by region. Amounts are the annual releases and transfers as reported by each facility.",
            "what": [
                "Pick one of the substances with data to shade a map of the 17 Korean provinces by facility count, releases or transfers, with a table by province and totals.",
                "Selecting a province shows its breakdown by district and the facility list (name, address, release, transfer).",
                "A CAS number in the address (?view=prtr&cas=…) opens that substance's map directly.",
            ],
            "steps": [
                "Pick a substance (filter the list, or start from the substances with the most facilities).",
                "Pick the measure: facility count, releases or transfers.",
                "Select a province on the map or in the table.",
                "Browse the facility list.",
            ],
            "data": [
                "PRTR release and transfer data, National Institute of Chemical Safety (Korea Public Data Portal 15024756, unrestricted use)",
                "Map boundaries: geoBoundaries gbOpen KOR ADM1 (Natural Earth, public domain)",
            ],
            "limits": [
                "Releases and transfers are the annual values (kg/year) as reported by each facility. The map does not judge a facility's risk or compliance.",
                "Facilities whose province cannot be resolved from the address are left out of the map and table.",
            ],
            "cta": "Open the facility map", "cta_note": "opens in ChemIP",
        },
    },
    "law": {
        "src": "law_view.jsx",
        "calcs": [],
        "tools": ["applicability", "compat", "feed"],
        "second": {"to": "cas_hub", "ko": "법령 목록별 물질", "en": "Substances by statutory list"},
        "ko": {
            "name": "국내 법령 원문 보기",
            "title": "화학물질 관련 법령 원문 · 조문·별표 보기 | ChemIP",
            "desc": "ChemIP 가 인용하는 국내 화학안전 법령·행정규칙의 현행 조문 전문을 목차·조문 검색과 함께 봅니다. 법제처 국가법령정보센터 OPEN API 사본. 무료.",
            "lead": "ChemIP 가 인용하는 국내 법령·행정규칙의 현행 조문 전문입니다. 법제처 국가법령정보센터 OPEN API 로 받아 둔 사본입니다.",
            "what": [
                "법령·행정규칙 목록을 묶음별로 보여 주고 법령 이름·조문 제목·장절 제목으로 찾습니다.",
                "법령을 열면 목차와 함께 조문 전문을 보여 주고, 조문·별표·서식·연혁 탭과 본문 찾기가 있습니다.",
                "별표·서식은 제목으로 보여 주고 법제처 원문(PDF 등)으로 엽니다. 조문마다 법제처 원문 링크가 있습니다.",
                "주소에 법령과 조번호를 붙여(?view=law&law=…&art=…) 그 조문을 바로 엽니다.",
            ],
            "steps": [
                "목록을 보거나 법령 이름·조문 제목으로 찾습니다.",
                "법령을 엽니다.",
                "목차로 옮기거나 본문에서 낱말을 찾습니다.",
                "필요하면 조문·별표를 법제처 원문으로 엽니다.",
            ],
            "data": ["법제처 국가법령정보센터 OPEN API"],
            "limits": [
                "받아 둔 현행 본문 사본입니다. 법적 효력이 있는 원문과 최신 개정은 법제처 국가법령정보센터에서 확인하십시오.",
                "법령·고시는 저작권 보호 대상이 아닙니다(저작권법 제7조).",
            ],
            "cta": "법령 원문 보기 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "Korean law texts",
            "title": "Korean chemical safety law texts: articles, annexes | ChemIP",
            "desc": "Full current text of the Korean statutes and administrative rules ChemIP cites, with a table of contents and search. Copied from law.go.kr Open API; text in Korean.",
            "lead": "Full current text of the Korean statutes and administrative rules that ChemIP cites, copied from the Open API of the Korea Ministry of Government Legislation (law.go.kr).",
            "what": [
                "Lists the statutes and administrative rules by group and finds them by law name, article title or chapter title.",
                "An opened law shows the full article text with a table of contents, tabs for articles, annexes and forms, and history, and a text search.",
                "Annexes and forms are listed by title and open as the original files on law.go.kr; every article links to its law.go.kr original.",
                "A law and article number in the address (?view=law&law=…&art=…) open that article directly.",
                "The screen and the law names are in English; the statute text itself is shown in the original Korean.",
            ],
            "steps": [
                "Browse the list, or search by law name or article title.",
                "Open a law.",
                "Jump through the table of contents, or search the text.",
                "Open an article or annex on law.go.kr when needed.",
            ],
            "data": ["Korea Ministry of Government Legislation, National Law Information Center Open API (law.go.kr)"],
            "limits": [
                "A stored copy of the current text. Check the legally binding original and the latest amendments on law.go.kr.",
                "Korean statutes and notices are not protected by copyright (Copyright Act, Article 7).",
            ],
            "cta": "Open the law texts", "cta_note": "opens in ChemIP",
        },
    },
    "feed": {
        "src": "feed_view.jsx",
        "calcs": ["release", "gaussian_plume", "vce", "pool_fire"],
        "tools": ["hazop", "prtr", "compat"],
        "ko": {
            "name": "화학사고 소식",
            "title": "국내외 화학사고 소식 · CSB·eMARS·KOSHA 사례 | ChemIP",
            "desc": "미국 CSB·EPA RMP, 유럽 eMARS, 한국 KOSHA·화학물질안전원의 화학사고 기록과 최근 보도를 나라·출처·물질로 걸러 봅니다. 보도는 제목·원문 링크만. 무료.",
            "lead": "국내외 화학사고 조사·기록과 최근 보도를 한곳에 모았습니다. 보도는 제목과 원문 링크만 보이며, 물질 이름을 누르면 그 물질의 사고 사례로 갑니다.",
            "what": [
                "사고 기록·기관 소식·보도를 날짜순으로 보여 줍니다. 항목마다 종류·날짜·출처·나라·원문으로 가는 제목·요약·관련 물질·설비를 보여 줍니다.",
                "나라·출처·물질(이름 또는 CAS 번호)로 거릅니다. 자주 나온 물질 목록이 있습니다.",
                "주소에 물질·나라·출처를 붙여(?view=feed&sub=…) 걸러 둔 목록을 바로 엽니다.",
            ],
            "steps": [
                "최근 항목을 봅니다.",
                "나라나 출처로 거릅니다.",
                "CAS 번호를 넣어 그 물질의 사고 기록 전체를 봅니다.",
                "원문을 열거나 물질의 사고 사례로 갑니다.",
            ],
            "data": [
                "미국 화학안전위원회(CSB) 조사 보고서와 소식, 미국 EPA RMP",
                "유럽 eMARS",
                "KOSHA 국내 재해사례(공공데이터포털 15121001), 화학물질안전원 화학사고 기록(공공데이터포털 15069200)",
                "언론 보도: Google News RSS 검색(제목과 링크만)",
            ],
            "limits": [
                "사고 기록은 각 기관 공개 자료를 출처별 조건 그대로 씁니다.",
                "보도는 제목과 원문 링크만 보이며 기사 본문은 저장하지 않습니다.",
            ],
            "cta": "화학사고 소식 열기", "cta_note": "ChemIP 화면에서 엽니다",
        },
        "en": {
            "name": "Incident feed",
            "title": "Chemical incident feed: CSB, eMARS, KOSHA cases | ChemIP",
            "desc": "Chemical incident records from the US CSB and EPA RMP, EU eMARS and Korea's KOSHA and NICS, plus recent headlines, filtered by country, source or substance. Free.",
            "lead": "Chemical incident investigations, records and recent press coverage in one place. Press items show only the headline and a link to the original; select a substance to open its incident cases.",
            "what": [
                "Incident records, agency news and press items by date, each with its kind, date, source, country, a headline linking to the original, a summary, related substances and equipment.",
                "Filter by country, source or substance (name or CAS number); a list of frequent substances helps.",
                "Substance, country and source in the address (?view=feed&sub=…) reopen a filtered list.",
            ],
            "steps": [
                "Look at the latest items.",
                "Filter by country or source.",
                "Enter a CAS number to see that substance's full record.",
                "Open the original, or the substance's incident cases.",
            ],
            "data": [
                "US Chemical Safety Board (CSB) investigations and news; US EPA RMP",
                "EU eMARS",
                "KOSHA domestic accident cases (Korea Public Data Portal 15121001) and National Institute of Chemical Safety accident records (15069200)",
                "Press: Google News RSS search (headlines and links only)",
            ],
            "limits": [
                "Incident records are used under each agency's own terms.",
                "Press items show only the headline and a link; article text is not stored.",
            ],
            "cta": "Open the incident feed", "cta_note": "opens in ChemIP",
        },
    },
}

# English fields that may contain Hangul: none
EN_HANGUL_ALLOWED: frozenset = frozenset()
