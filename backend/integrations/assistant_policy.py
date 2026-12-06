"""질문하기(/api/assistant) 설정 — 데이터만. 허용 출처 표·요청 한도·시간 제한·Chem_Eng 검색 요청값을 여기서만 정의한다.

허용 출처는 (Chem_Eng SourceHit.source, source_type) 쌍으로 적는다. 표에 없는 쌍은 답변 근거·인용에서 모두 뺀다
(assistant_filter.allowed_hits). 공개 답변에 쓸 수 없는 Chem_Eng 자료는 일부러 표에 넣지 않는다:
  - chemeng(chemeng.co.kr 게시글에서 만든 팩트 카드)·graph(같은 게시글에서 뽑은 관계 그래프): 원문 저작권
  - stackexchange(CC BY-SA — 동일조건 변경허락을 답변에 지킬 수 없음)·reddit(이용약관)
  - libretexts(책마다 라이선스가 다르고 DB 에 행별 라이선스가 없음 — BY-NC-SA 책 포함)
  - substance_chain(입력별 라이선스가 섞임, 실시간 특허 조회)
"""
from __future__ import annotations

import os
from dataclasses import dataclass


@dataclass(frozen=True)
class AllowedSource:
    source: str
    source_type: str
    label_ko: str
    label_en: str
    credit_ko: str
    credit_en: str
    licence: str


_KOSHA_CREDIT = ("출처: 한국산업안전보건공단(KOSHA)", "Source: Korea Occupational Safety and Health Agency (KOSHA)")
_LAW_CREDIT = ("출처: 법제처 국가법령정보센터", "Source: Korea Ministry of Government Legislation (law.go.kr)")

# 표 순서 = 인용 순서(법령·기준 먼저, 물질 자료, 사고 사례 마지막).
ALLOWED_SOURCES: tuple[AllowedSource, ...] = (
    AllowedSource("kosha", "law_article", "산업안전보건법령", "Korean OSH law", *_LAW_CREDIT,
                  "Korean statutes (Copyright Act art. 7, not protected)"),
    AllowedSource("reg_versions", "reg_provision", "법령 조문(시점별)", "Regulation text (dated)",
                  "출처: 법제처 국가법령정보센터 · eCFR", "Source: law.go.kr · eCFR (US public domain)",
                  "Korean statutes (Copyright Act art. 7) / US public domain"),
    AllowedSource("reg_versions", "reg_provision_changed", "법령 조문(이후 개정됨)", "Regulation text (later amended)",
                  "출처: 법제처 국가법령정보센터 · eCFR", "Source: law.go.kr · eCFR (US public domain)",
                  "Korean statutes (Copyright Act art. 7) / US public domain"),
    AllowedSource("osha", "cfr_section", "미국 OSHA 29 CFR 1910", "US OSHA 29 CFR 1910",
                  "출처: 미국 eCFR(공공 저작물)", "Source: eCFR (US public domain)", "Public domain (US Government work)"),
    AllowedSource("chemip", "glossary", "ChemIP 용어사전", "ChemIP glossary",
                  "출처: ChemIP 용어사전(법령·KOSHA 근거 표기)", "Source: ChemIP glossary (sources cited per term)",
                  "ChemIP site content (AGPL-3.0 project)"),
    AllowedSource("kosha", "guide_chunk", "KOSHA 기술지침", "KOSHA technical guide", *_KOSHA_CREDIT,
                  "KOSHA public guidance"),
    AllowedSource("msds", "msds_chemical", "KOSHA MSDS", "KOSHA MSDS",
                  "출처: 한국산업안전보건공단 MSDS", "Source: KOSHA MSDS", "KOSHA MSDS open data"),
    AllowedSource("incidents", "incident_csb", "미국 CSB 사고 조사", "US CSB investigation",
                  "출처: 미국 화학안전위원회(CSB)", "Source: US Chemical Safety Board (CSB)", "Public domain (US Government work)"),
    AllowedSource("incidents", "incident_emars", "EU eMARS 사고 보고", "EU eMARS accident report",
                  "출처: eMARS, European Commission JRC / EEA", "Source: eMARS, European Commission JRC / EEA",
                  "CC BY 4.0 (European Commission reuse policy)"),
    AllowedSource("incidents", "incident_nics", "화학물질안전원 화학사고", "NICS chemical accident",
                  "출처: 화학물질안전원(공공데이터포털)", "Source: Korea National Institute of Chemical Safety (data.go.kr)",
                  "data.go.kr, no restriction"),
    AllowedSource("incidents", "incident_kosha", "KOSHA 재해 사례", "KOSHA accident case", *_KOSHA_CREDIT,
                  "data.go.kr, no restriction"),
    AllowedSource("incidents", "incident_rmp", "미국 EPA RMP 사고 기록", "US EPA RMP accident record",
                  "출처: 미국 EPA RMP(Data Liberation Project 공개본)", "Source: US EPA RMP (Data Liberation Project release)",
                  "Public domain (US EPA records)"),
)

# ---- Chem_Eng 검색 요청 (scripts/hybrid_rag.py HybridQuery) ----
# 허용하지 않는 출처는 k=0 으로 아예 검색하지 않는다. 응답에 섞여 오더라도 ChemIP 쪽 표에서 다시 거른다.
# Chem_Eng 가 만드는 답변 문장은 쓰지 않는다(그쪽 프롬프트는 일반 지식 보완을 허용) — 근거 조각만 받아 여기서 다시 쓴다.
RAG_QUERY_PATH = "/api/hybrid/query"
RAG_HEALTH_PATH = "/api/hybrid/health"
RAG_REQUEST = {
    "chemeng_k": 0, "stackex_k": 0, "reddit_k": 0, "libretexts_k": 0, "graph_k": 0,
    "kosha_k": 3, "msds_k": 2, "osha_k": 2,
    "response_mode": "fast",
    "auxiliary": True,
    "auxiliary_k": {"substance_chain": 0, "reg_versions": 2, "incidents": 2},
}

# 사고 기록(incidents)은 사고·누출·화재 질문이거나 물질을 지정한 질문에만 근거로 쓴다(2026-12-06: "HAZOP과 LOPA 차이"에
# 무관한 암모니아 누출 기록이 붙었다). 화면의 근거 목록은 답에 인용된 자료만 보인다(인용이 하나도 없으면 전부).
INCIDENT_SOURCE = "incidents"
INCIDENT_QUESTION_WORDS = ("사고", "누출", "유출", "화재", "폭발", "재해", "사례", "incident", "accident", "release",
                           "leak", "fire", "explosion", "spill", "case")

# ---- 답변 합성(로컬 Ollama) ----
# qwen3:8b(디스크 5.2 GB, 올라가면 약 6 GB). 2026-12-06 시험에서 gemma3:4b(Chem_Eng 기본)는 한국어 MSDS 를 영어로 옮기며
# "스파크가 발생하지 않는 도구만" 을 "only spark-producing tools" 로 뒤집었다. 메모리가 빠듯하면 환경변수로 gemma3:4b.
ASSISTANT_MODEL = os.getenv("CHEMIP_ASSISTANT_MODEL", "qwen3:8b")
LLM_OPTIONS = {"temperature": 0.2, "num_predict": 450, "num_ctx": 8192}
LLM_KEEP_ALIVE = "5m"

# ---- 입력·출력 크기 ----
QUESTION_MAX_CHARS = 500
NAME_MAX_CHARS = 120
SNIPPET_MAX_CHARS = 600
TITLE_MAX_CHARS = 200
URL_MAX_CHARS = 500
MAX_CITATIONS = 8
ANSWER_MAX_CHARS = 3000

# ---- 시간 제한(초). 합계 < Next 프록시(next.config.ts proxyTimeout) < Worker(ASSISTANT.ORIGIN_TIMEOUT_MS) < 화면 대기 ----
# Chem_Eng 검색 요청은 그쪽 모델이 처음 올라갈 때(약 35 s) 그쪽 합성까지 기다리므로 길게 둔다. 합성은 한 건 전체 예산
# TOTAL_BUDGET_S 에서 남은 시간(최소 LLM_MIN_TIMEOUT_S)만 쓴다 — 둘 다 처음 올라가는 드문 경우는 한 번 실패하고 다음부터 빠르다.
RAG_TIMEOUT_S = 45
TOTAL_BUDGET_S = 75
LLM_MIN_TIMEOUT_S = 15
HEALTH_TIMEOUT_S = 5
STATUS_OK_TTL_S = 30   # a healthy status is reused this long (status is polled by every page view)

# ---- 동시 처리·같은 질문 재사용 ----
MAX_CONCURRENT = 2          # 집 PC 보호: 동시에 2건까지, 넘으면 429 busy
CACHE_TTL_S = 3600
CACHE_MAX_ENTRIES = 256

# ---- 요청 한도 (창 길이 초, 최대 건수) ----
# 직접 접속(PC 사이트·Next 경유)은 접속 주소별. Worker 를 거친 공개 사이트 요청은 Worker 가 이용자별 한도
# (cloudflare/worker/src/config.js ASSISTANT)를 먼저 지키고, 여기서는 Worker 전체를 한 묶음으로 센다.
CLIENT_LIMITS = ((3600, 10), (86400, 30))
WORKER_LIMITS = ((3600, 120), (86400, 400))
GLOBAL_LIMITS = ((3600, 150), (86400, 500))
WORKER_PROXY_HEADER = "x-chemip-worker-proxy"   # cloudflare/worker/src/routes/proxy.js LOOP_HEADER
