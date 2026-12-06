# integrations — 형제 프로젝트 연동 (CAS 기준)

ChemIP 를 허브로 두고, 같은 PC 의 다른 프로젝트 자료를 CAS 로 읽어 물질 상세 화면에 붙인다. 모두 읽기 전용이다.
라우트는 `backend/api/routes/integrations.py` (`/api/integrations/*`), 화면은 `frontend/public/chemip/product_{incidents,enforcement,tceq_events,provisions,thresholds}.jsx` 와 `trade_controls_sections/kr_permit_context*.jsx`.

| 파일 | 책임 | 원천 |
|---|---|---|
| `sources.py` | 형제 프로젝트 경로·URL (여기서만 정의, 환경변수로 변경) | - |
| `equipment_disciplines.py` | 사고 설비 이름 → EPC 설계 검증 분야·기준, Chem_Eng 경험 그래프 설비 키 (데이터 표) | - |
| `incident_store.py` | CAS → 사고 사례·설비별 분야 집계 | Chem_Eng `data/incidents.db` (CSB·eMARS·KOSHA·NICS·EPA RMP) |
| `epc_regulation_text.py` | 나라 + CAS → 법령 본문 조문 검색 | EPC engineering 질의 서비스 127.0.0.1:15412 |
| `epc_sources.py` | 나라 → 묻는 EPC 색인(법령 본문·KOSHA·eCFR·`deep_*` 기술기준·`permit_*` 인허가)과 색인별 상한·일치 조건 (데이터 표, 여기서만 정의) | EPC `frontend/lib/jurisdictions/codes.ts` `codesForCountry` 와 같은 코드 |
| `epc_provision_merge.py` | 색인별 결과 합치기: 표 순서(법령 먼저)·색인별 상한·같은 조문 한 번·보조 색인은 물질 이름/CAS 일치만 (순수 함수) | - |
| `echo_enforcement_store.py` | CAS → 미국 EPA 집행 사건 | `data/echo_cas_index.db` (`scripts/build_echo_cas_index.py` 가 Environment 의 ECHO 원본에서 만듦) |
| `tceq_point_kinds.py` | TCEQ 배출점 이름 → 종류(플레어·탱크·안전밸브·누출·기타) → `equipment_disciplines` 설비 키 (데이터 표, 원인 아님) | - |
| `tceq_event_store.py` | CAS → 텍사스 TCEQ 배출사고 보고(건수·연도·파운드 신고값 합계·배출점 종류 분포·EPC 분야·카운티·최근 보고) | `data/tceq_event_cas_index.db` (`scripts/build_tceq_event_index.py` 가 Environment `data/processed/track_11_events`·`p1p/cache` CSV 에서 만듦. 이름 → CAS 는 `scripts/tceq_event_mapping.py`) |
| `kr_permit_context_store.py` | CAS → 한국 통합허가 실제 사례(배출기준 분포·업종·처리기간·CleanSYS 배출량), 물질군은 family_parent·related 로 함께 | `data/kr_permit_context.db` (`scripts/build_kr_permit_context.py` 가 Environment `data/processed/intl/kr/` CSV 에서 만듦. 이름 → CAS 검토표 `scripts/kr_permit_context_names.json`) |

### 질문하기(`/api/assistant`, 라우트 `backend/api/routes/assistant.py`) — Chem_Eng 하이브리드 RAG

| 파일 | 책임 |
|---|---|
| `assistant_policy.py` | 데이터만: 허용 출처 표(`ALLOWED_SOURCES`, (source, source_type) 쌍·화면 이름·출처 표기·라이선스), Chem_Eng 검색 요청값(금지 출처 k=0), 모델, 입력·출력 크기, 시간 제한, 동시 처리·캐시, 요청 한도 |
| `assistant_filter.py` | 순수: Chem_Eng 응답의 모든 근거 항목 → 허용 표에 있는 것만(응답 키가 아니라 항목의 source·source_type 으로), 표 순서·중복 제거·주소 검사 → 인용 목록 |
| `assistant_prompt.py` | 순수: 고정 문구(못 찾음·고지), 답 언어, 검색어(물질 이름 붙이기), 시스템 지시 + `<sources>`·`<question>` 구분 메시지, 답 정리(지시문 유출이면 버림), `[n]` 읽기 |
| `assistant_client.py` | 바깥 호출: Chem_Eng `POST /api/hybrid/query`(검색만 쓰고 그쪽 답 문장은 버림)·`HEAD /api/hybrid/health`, Ollama `POST /api/chat`(think=false). 실패 → `AssistantUnavailable` |
| `assistant_errors.py` | 오류 종류: Unavailable(503 offline)·Busy(429)·Rejected(400) |
| `assistant_service.py` | 한 건 처리: 캐시 → 동시 처리 칸 → 검색 → 허용 근거 없으면 "근거 자료에서 찾지 못했습니다"(LLM 안 부름) → 합성 → 인용·고지 |

- 공개 답변에 쓰지 않는 Chem_Eng 자료: chemeng.co.kr 게시글과 그 파생(팩트 카드·관계 그래프), StackExchange(CC BY-SA), Reddit, LibreTexts(책마다 라이선스가 다르고 행별 기록 없음), substance_chain. 이유는 `assistant_policy.py` 머리말. 출처를 더하려면 표에 한 줄(라이선스·출처 표기 확인 후).
- 한도: 접속 주소별 시간당 10·하루 30, 전체 시간당 150·하루 500. 공개 사이트 요청은 Worker 가 이용자별로 먼저 세고(PC 는 Worker 를 한 묶음 `worker` 로 본다), 동시 처리는 2건.
- 시간: Chem_Eng 45 s + 합성 30 s ≤ Next `proxyTimeout` 85 s(`frontend/next.config.ts`) < Worker 90 s < 화면 95 s. Chem_Eng 서비스는 `Chem_Eng/start_all.bat`(포트 8003, Ollama `gemma3:4b`)로 띄운다.
- 질문 글은 로그에 남기지 않는다(근거 수·시간만). 같은 질문의 답은 메모리에 1시간 둔다.

나라별 임계량 kg 환산은 연동이 아니라 ChemIP 자체 데이터라 `backend/core/intl_quantity.py` 에 있다.

- eMARS 사례는 CC BY 4.0 이라 화면에 출처 문구를 붙인다(`incident_store.ATTRIBUTION`).
- 근거 조문은 나라당 한 번의 요청으로 그 나라 색인 전부를 묻는다(`epc_sources.EPC_SOURCES`). 표나 합치는 규칙을 바꾸면 `SEARCH_VERSION` 을 올린다 — 그래야 `run_all.py --steps provisions` 가 예전 답을 다시 묻는다.
- EPC 질의 서비스가 꺼져 있으면 조문 패널만 "연결하지 못했습니다"로 바뀌고 나머지는 정상이다. 정해 둔 물질(SEO 1단계 ∪ 검색 벤치마크 목록)은 정적 배포용 `pv/<CAS>.json` 에 미리 받아 두므로 PC 가 꺼져도 보인다("미리 받아 둔 조문, <날짜> 기준"). 다시 받을 때는 `run_all.py --steps provisions`(EPC 서비스가 켜져 있어야 한다).
- 다른 사이트가 ChemIP 로 들어오는 링크 형식·`anchor` 키, ChemIP 가 내보내는 링크: `docs/integration/LINK_CONTRACT_v5.md`.
- ECHO 원본이 갱신되면 `python scripts/build_echo_cas_index.py` 를 다시 돌린다.
- 한국 인허가 가공본이 갱신되면 `python scripts/build_kr_permit_context.py` 를 다시 돌린다. 출력의 `unmapped` 이름은 검토 후 `scripts/kr_permit_context_names.json` 에 넣는다(추측해서 잇지 않는다).
- TCEQ 배출사고 가공본이 갱신되면 `python -B scripts/build_tceq_event_index.py` 를 다시 돌리고, 정적 배포용 `tx/<CAS>.json` 은 `run_all.py --steps tceq` 로 다시 쓴다. 이름 매핑 status 가 `cas` 인 줄만 색인에 들어간다(물질군·애매·미연결은 개수만 출력).
- TCEQ 화면·API 문구는 "무허가"·"위반"을 쓰지 않고, 신고서 허가 칸(authorization)으로 허가 여부를 판단하지 않는다. 플레어 기준값 0 은 운영자 신고 관행이다. 시설별 확률은 내지 않는다.

## 새 연동 추가 순서

복잡도를 묶어 두기 위해 새 연동은 아래 칸을 하나씩 채운다. 한 칸이 커지면 파일을 나눈다.

1. **경로·주소** — 원천 경로·URL 은 `sources.py` 에 한 줄(환경변수로 바꿀 수 있게). 다른 파일에 경로를 쓰지 않는다.
2. **store 모듈** — `backend/integrations/<이름>_store.py`: CAS → 화면에 그대로 쓸 dict. 원본이 크면 `scripts/build_<이름>_index.py` 가 `data/<이름>.db` 를 만들고 store 는 읽기 전용으로 연다. 이름 → CAS 매핑은 검토표(json)로 두고 추측해서 잇지 않는다.
3. **라우트** — `backend/api/routes/integrations.py` 에 `@router.get("/<이름>/{cas_no}")` 한 개, `_cas()` 로 검증만 하고 store 를 부른다.
4. **정적 배포** — `scripts/static_export/<이름>.py` 가 같은 store 함수로 파일을 쓰고 `run_all.py` STEPS 에 한 줄. `CONTRACT.md` 에 절 하나, 새 폴더면 Worker `STATIC_DATA.AREAS` 와 Pages `site_rules.mjs` `FUNCTION_ROUTES` 에 한 줄씩.
5. **API 훅** — `api_integrations.jsx` 에 `use<이름>` (`staticFirst(정적, originGet(...))`), 정적 읽기는 `api_static_extras.jsx`, 파일 이름은 `static_config.jsx` `STATIC_LAYOUT`.
6. **패널** — `frontend/public/chemip/product_<이름>.jsx` 한 파일, 문구는 `product_labels.jsx`, 색·간격은 `tokens.css`. `product_detail.jsx` 에 등록 한 줄, `index.html` 에 script 한 줄. 링크로 바로 가야 하면 `section_anchor.jsx` 에 키 한 줄 + 링크 규약 새 버전.
7. **문서** — 맨 위 표에 파일 한 줄, 갱신 방법을 그 아래 목록에 한 줄.
