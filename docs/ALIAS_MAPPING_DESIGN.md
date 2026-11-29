# 별칭·약어 매핑 설계 (ChemIP)

물질 검색이 **한글명·업계 약어·동의어**로도 정확히 걸리게 하는 매핑 체계. 2026-11-03.

## 목표
- `에탄올` → Ethanol(64-17-5), `EMC` → ethyl methyl carbonate(623-53-0) 처럼 **비정식 표기로도** 물질을 찾는다.
- **모호성**(한 약어 → 여러 물질)을 숨기지 않고 **다중 후보 + 우선순위**로 드러낸다.
- 손 큐레이션 코어를 **데이터 파일 한 줄 추가로 확장**한다. 코드는 안 고친다.

## 데이터 모델 — 약어 1개 → 후보 N개
파일: `scripts/data/chemical_abbreviations.json`
```json
{ "abbr": "PC", "aliases": ["대체표기"...], "candidates": [
    { "cas": "108-32-7", "name": "propylene carbonate", "domain": "battery-electrolyte", "priority": 1 },
    { "cas": null,        "name": "polycarbonate",       "domain": "polymer",            "priority": 2, "note": "단일 CAS 없음(배너용)" } ] }
```
- **priority 1** = 화학물질 조회 맥락의 기본 해석. 2·3 = "다른 뜻".
- **domain**: battery-electrolyte / solvent / monomer / polymer / reagent …
- **cas: null** 후보는 별칭으로 넣지 않는다(문서·배너 전용).
- 모호 약어는 반드시 다중 후보: `EC·PC·VC·BA·AA·AN·TEA`.

## 저장 — 기존 `chemical_aliases` 재사용 (재발명 X)
- 삽입: `scripts/add_chem_abbreviations.py` (직접 SQL · busy_timeout · INSERT OR REPLACE · 재실행 안전).
  `TerminologyDB()` 는 쓰지 않는다 — 초기화의 create_tables 가 2.5GB DB 에서 백엔드와 교착한다.
- 컬럼: `alias_type='abbreviation'`, `source='abbr'`, `confidence = {1:0.98, 2:0.90, 3:0.82}[priority]`.
- 한글명 별칭은 같은 방식: `scripts/add_seed_ko_aliases.py` (시드 한글명 → `alias_type='common'`, `source='seed_ko'`).

## 검색 랭킹
- 정확 약어/별칭 일치(alias_norm == 질의 정규화) → exact-alias boost 로 상위(기존 로직 재사용).
- 다중 후보는 confidence(=priority) 로 정렬 → priority 1 먼저.
- 부분일치(substring) 노이즈(예: DEC→decaglycerol)는 정확 일치 아래로.

## 모호성 UX (2단계, 미구현)
- 질의가 등록 약어와 정확히 일치하면 결과 위에 **약어 해석 배너**:
  `EC = 에틸렌 카보네이트 (96-49-1) · 다른 뜻: 폴리카보네이트`
- 위험 혼동(AA = 아세트산/아크릴산/아세트알데히드)은 단일 자동선택 금지.

## 소싱
- **코어(완료)**: 전해액·용제·단량체 약어 42개(별칭 51행). 품질 우선 손 큐레이션.
- **보강(2단계, 선택)**: PubChem Depositor-Supplied Synonyms 에서 약어 후보 수집 → **검수 큐**(자동 반영 금지).
- **풀네임 동의어**: ECHA·PubChem 명칭을 `alias_type='synonym'` 으로(선택).

## 프로덕션 전파 (중요)
프런트 검색은 **R2/Pages 정적 검색 인덱스**를 쓴다. 빈 결과여도 origin 으로 폴백하지 않는다(`staticFirst` 가 빈 배열 반환).
→ 별칭·약어를 넣은 뒤 **반드시 검색 인덱스 재생성 + 배포**:
```
python -I -B scripts/static_export/run_all.py --steps search
node deploy/cloudflare/assemble.mjs
node deploy/cloudflare/deploy_pages.mjs --target prod
```

## 유지·검증 (할 일)
- 검증 스크립트: 후보 CAS 실재 확인, 약어 충돌(같은 약어 다른 그룹) 경고, 사전 단어·기존 물질명 충돌 경고.
- 변경 시 검증 통과 후 반영.

## 현재 파일
| 파일 | 역할 |
|---|---|
| `scripts/data/chemical_abbreviations.json` | 약어 → 후보(CAS) 매핑 데이터 (확장 지점) |
| `scripts/add_chem_abbreviations.py` | 약어 데이터 → chemical_aliases 삽입 |
| `scripts/add_seed_ko_aliases.py` | 시드 한글명 → chemical_aliases 삽입 |
