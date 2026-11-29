# scripts/msds_en — MSDS 영어 화면용 문장표 만들기

| 파일 | 맡는 일 |
|---|---|
| `build_tail_shards.py` | 드문 줄 영어표(`data/msds_en/tail_en_v1.json`)를 물질별로 나눠 `frontend/public/chemip/assets/msds/tail/XX.json`(256개)으로 쓴다. 해시는 `api_msds_en.jsx` 의 `msdsTailBucket` 과 같다 |

자료 원천(공개하지 않음): `data/msds_en/tail_en_v1.json` — 5종 미만에서 나오는 KOSHA MSDS 줄 43,954개의 영어(2026-11-20 번역, §3 관용명 제외).
공통 문장표(5종 이상, 7,015줄)와 낱말표는 `frontend/public/chemip/assets/msds/sentences_en.json`.
정적 자료(`p/*.json`)가 새로 나오면 새 줄은 번역이 없으므로 원문 그대로 보인다 — 다시 모아 번역한 뒤 이 스크립트를 다시 돌린다.
