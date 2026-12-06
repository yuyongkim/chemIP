# kosha_refresh — KOSHA MSDS 정기 갱신 (2026-11-21~)

KOSHA 목록 전체를 30일마다 한 번 훑어 **저희에게 없는 번호**와 **KOSHA 가 더 새로 고친 번호**를 찾고,
그 번호의 16개 항목만 받아 `E:\dev-cache\kosha_refresh\refresh.sqlite` 에 모은다.
운영 DB(`data/terminology.db`)에는 쓰지 않는다. 반영·재내보내기는 사람이 확인하고 따로 한다.

| 파일 | 맡는 일 |
|---|---|
| `config.py` | 경로·간격·하루 상한 (한 곳) |
| `store.py` | refresh.sqlite: `detail`(받은 항목), `seen`(끝낸 번호의 KOSHA 수정일), `calls`(날짜별 호출 수) |
| `list_sweep.py` | 목록 한 바퀴(`searchCnd=1`, 검색어 `-`, 100건씩, 1.5초 간격) → `list_sweep_<날짜>.json` |
| `targets.py` | 목록 ↔ terminology.db(16항 P0604)·seen 대조 → `targets.json` (new / updated) |
| `fetch_details.py` | 대상 상세 받기: 0.5초 간격, 실패 시 2배(최대 8초), 하루 10,000건, 코드 22·연속 5회 실패 시 정지, 이어받기 |
| `run.py` | 진입점: 목록이 30일 넘었으면 sweep+targets, 그다음 남은 상세 받기. 할 일 없으면 API 호출 0 |

## 예약 작업 (창 안 뜸)

- 작업: `ChemIP_KOSHA_Refresh`, 매일 04:30, 놓치면 켜진 뒤 실행, 최대 12시간
- 실행: `wscript //B` → `C:\Users\USER\.claude\scripts\hidden_tasks\ChemIP_KOSHA_Refresh.vbs` → `.venv\Scripts\pythonw.exe run.py`
- 로그: `G:\MSDS\logs\kosha_refresh.log`
- 작업 XML 사본: `E:\dev-cache\kosha_refresh\task_ChemIP_KOSHA_Refresh.xml`

## 손으로

```
G:\MSDS\.venv\Scripts\python.exe -I -B -X utf8 G:\MSDS\scripts\kosha_refresh\run.py
```

## 왜 (2026-11-21 점검)

예전 수집은 물질 목록에 있던 KOSHA 13,448종만 다시 받았다. 번호 000001~049999 를 따로 받아 둔 MSDS 35,516건은
물질 목록에 연결되지 않았고, 050000 이후 번호는 아예 받지 않았다. KOSHA 는 2025-08-08 일괄 개정 뒤
몇 달 간격으로 수백 건씩 고친다. 데이터포털 한도는 하루 호출 수 기준이라(초과 시 코드 22 / 429) 하루 상한을 둔다.
