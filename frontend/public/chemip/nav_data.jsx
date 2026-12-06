// 사이트 메뉴 데이터 — 앱 머리글(site_header.jsx)·좁은 화면 메뉴 시트(nav_sheet.jsx)·바닥글(site_footer.jsx)과
// 정적 SEO 화면 머리글·바닥글(scripts/seo_pages/nav_data.py → layout_header.py · layout_footer.py)이 모두 이 한 곳을 읽는다.
// 디자인 표준 design/CHEMIP_DESIGN_BENCHMARK_v1.md 4.8(메뉴 4묶음)·4.9(바닥글).
//
// 형식: 아래 NAV-JSON-BEGIN 과 NAV-JSON-END 표시(주석) 사이는 엄격한 JSON 이다(큰따옴표, 끝 쉼표·주석 없음) — 파이썬이 그대로 json.loads 한다.
//   home            로고가 여는 앱 화면
//   groups[]        묶음 { k, label{ko,en}, items[], related[] }  — 한 항목은 한 묶음에만 둔다
//     items[]       { k, view?, query?, static?{ko,en}, label{ko,en}, desc{ko,en} }
//                   view   = 앱 화면 키(app.jsx APP_SCREENS). query = ?view= 뒤에 붙일 칸(선택)
//                   static = 정적 화면 경로(언어별). 앱은 view 를 먼저, 정적 화면은 static 을 먼저 쓴다(nav_core.jsx · nav_data.py)
//     related[]     다른 묶음 항목의 k — 펼침 패널 오른쪽 "관련" 칸에 링크만 건다
//   utility[]       바닥글 보조 줄(예전 상단 위 작은 줄): 요청 게시판·자료 출처·연구·개발. 소스 코드·패밀리 사이트는 바닥글이 따로 붙인다
//   sources[]       바닥글 "자료 출처" 열 { k, label{ko,en}, url } — 앱 바닥글(site_footer.jsx)과 정적 바닥글(layout_footer.py)이 같은 목록을 그린다.
//                   k 는 sources_data.jsx 의 출처 id, url 은 그 항목 url 과 같아야 한다(test_nav.cjs 가 맞춰 본다).
//                   물질 정적 페이지 "출처" 절·출처 줄(scripts/seo_pages/labels.SOURCES)은 긴 이름을 쓰는 다른 목록이라 따로 둔다
// 문구가 ko/en 두 벌을 함께 들고 있어 test_lang 예외(lang_allowlist.json files)로 둔다 — intl_regions.jsx 와 같은 방식.
// 새 화면을 메뉴에 올리려면 묶음 items 에 한 줄. 점검: node frontend/scripts/tests/test_nav.cjs

const NAV_DATA = /*NAV-JSON-BEGIN*/{
  "home": { "view": "landing" },
  "groups": [
    {
      "k": "substance",
      "label": { "ko": "물질", "en": "Substances" },
      "items": [
        { "k": "product", "view": "product",
          "label": { "ko": "물질 검색", "en": "Substance search" },
          "desc": { "ko": "이름·CAS 번호로 MSDS·규제 찾기", "en": "SDS and regulations by name or CAS number" } },
        { "k": "struct", "view": "struct",
          "label": { "ko": "구조 검색", "en": "Structure search" },
          "desc": { "ko": "구조식을 그려 같은·비슷한 물질 찾기", "en": "Draw a structure to find the same or similar substances" } },
        { "k": "summaries", "static": { "ko": "/cas/", "en": "/en/cas/" },
          "label": { "ko": "물질별 규제 요약", "en": "Substance summaries" },
          "desc": { "ko": "자주 찾는 물질의 규제·MSDS 요약", "en": "Regulation and SDS summaries of common substances" } },
        { "k": "prtr", "view": "prtr",
          "label": { "ko": "취급 사업장 지도", "en": "Facility map" },
          "desc": { "ko": "배출량 신고(PRTR) 사업장을 지역별로", "en": "PRTR reporting facilities by region" } }
      ],
      "related": []
    },
    {
      "k": "regulation",
      "label": { "ko": "규제", "en": "Regulations" },
      "items": [
        { "k": "reg", "view": "reg",
          "label": { "ko": "규제 목록", "en": "Regulatory lists" },
          "desc": { "ko": "국내·해외 규제 목록과 최근 변경", "en": "Korean and foreign lists, recent changes" } },
        { "k": "law", "view": "law",
          "label": { "ko": "법령·조문", "en": "Law texts" },
          "desc": { "ko": "국내 법령 조문 찾아 읽기", "en": "Find and read Korean law articles" } }
      ],
      "related": ["applicability"]
    },
    {
      "k": "knowledge",
      "label": { "ko": "지식", "en": "Knowledge" },
      "items": [
        { "k": "glossary", "view": "glossary", "static": { "ko": "/glossary/", "en": "/en/glossary/" },
          "label": { "ko": "용어사전", "en": "Glossary" },
          "desc": { "ko": "화학 안전·규제 용어 풀이", "en": "Chemical safety and regulatory terms" } },
        { "k": "feed", "view": "feed",
          "label": { "ko": "화학사고 소식", "en": "Incident feed" },
          "desc": { "ko": "국내외 화학사고 소식과 사례", "en": "Chemical incident news and cases" } },
        { "k": "calcguide", "static": { "ko": "/calc/", "en": "/en/calc/" },
          "label": { "ko": "계산기·도구 해설", "en": "Calculator and tool guides" },
          "desc": { "ko": "계산식·근거와 쓰는 법", "en": "Formulas, sources and how to use them" } }
      ],
      "related": []
    },
    {
      "k": "tools",
      "label": { "ko": "도구·질문", "en": "Tools & Ask" },
      "items": [
        { "k": "calc", "view": "calc",
          "label": { "ko": "공학 계산기", "en": "Engineering calculators" },
          "desc": { "ko": "단위 변환·물성·공정 계산", "en": "Units, properties, process calculations" } },
        { "k": "applicability", "view": "applicability",
          "label": { "ko": "적용 법규 판정기", "en": "Applicability checker" },
          "desc": { "ko": "물질·수량으로 적용 법규 가려내기", "en": "Which laws apply, by substance and quantity" } },
        { "k": "ghslabel", "view": "ghslabel",
          "label": { "ko": "GHS 경고표지", "en": "GHS label maker" },
          "desc": { "ko": "MSDS 2항으로 경고표지 인쇄", "en": "Print a label from SDS section 2" } },
        { "k": "hazop", "view": "hazop",
          "label": { "ko": "HAZOP 워크시트", "en": "HAZOP worksheet" },
          "desc": { "ko": "워크시트 작성·내려받기", "en": "Write and download a worksheet" } },
        { "k": "compat", "view": "compat",
          "label": { "ko": "저장 혼촉 매트릭스", "en": "Storage compatibility" },
          "desc": { "ko": "함께 보관하면 위험한 조합 확인", "en": "Dangerous storage combinations" } },
        { "k": "mixghs", "view": "mixghs",
          "label": { "ko": "혼합물 GHS 분류", "en": "Mixture GHS classification" },
          "desc": { "ko": "성분 비율로 혼합물 분류", "en": "Classify a mixture by composition" } },
        { "k": "assistant", "view": "assistant",
          "label": { "ko": "질문하기", "en": "Ask" },
          "desc": { "ko": "모은 공공 자료 안에서 근거와 함께 답변", "en": "Answers from public sources, with citations" } }
      ],
      "related": []
    }
  ],
  "utility": [
    { "k": "board", "view": "board", "label": { "ko": "요청 게시판", "en": "Requests" } },
    { "k": "sources", "view": "sources", "label": { "ko": "자료 출처·라이선스", "en": "Sources and licences" } },
    { "k": "dev", "view": "dev", "label": { "ko": "연구·개발", "en": "R&D" } }
  ],
  "sources": [
    { "k": "kosha_msds", "label": { "ko": "KOSHA MSDS", "en": "KOSHA MSDS" }, "url": "https://www.data.go.kr/data/15157612/openapi.do" },
    { "k": "ncis", "label": { "ko": "NCIS 화학물질 정보", "en": "NCIS chemical data" }, "url": "https://www.data.go.kr/data/15149420/openapi.do" },
    { "k": "law_go_kr", "label": { "ko": "국가법령정보센터", "en": "Korea Law Information Center" }, "url": "https://www.law.go.kr/" },
    { "k": "customs_226", "label": { "ko": "관세청 세관장확인", "en": "Korea Customs checks" },
      "url": "https://www.law.go.kr/행정규칙/관세법제226조에따른세관장확인물품및확인방법지정고시" },
    { "k": "ecics", "label": { "ko": "EU ECICS·HS 부호", "en": "EU ECICS / HS codes" },
      "url": "https://taxation-customs.ec.europa.eu/online-services/online-services-and-databases-customs/ecics-european-customs-inventory-chemical-substances_en" },
    { "k": "echa", "label": { "ko": "ECHA (EU)", "en": "ECHA (EU)" }, "url": "https://echa.europa.eu/legal-notice" },
    { "k": "epa_lol", "label": { "ko": "US EPA", "en": "US EPA" }, "url": "https://www.epa.gov/epcra" }
  ]
}/*NAV-JSON-END*/;

Object.assign(window, { NAV_DATA });
