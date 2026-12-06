"""공공데이터포털 운영계정 신청서의 '공유 데이터' 첨부 파일을 만든다(v6, 2026-11-29).

입력: E:/dev-cache/chemip-seo/reports/facts.jsonl (scripts/seo_pages 빌드가 쓰는 물질별 정리 자료, 3,170종)
출력: 같은 폴더의 30_shared_data_ChemIP_KR_regulation_summary_v6.csv (UTF-8 BOM, 엑셀에서 바로 열림)

넣는 열은 이용 조건이 '제한 없음'이거나 저작권 보호 대상이 아닌 원천에서 온 것만이다.
- KOSHA 물질안전보건자료 조회 서비스(data.go.kr 15157612, 이용허락범위 제한 없음): 물질명, 신호어, 그림문자, H 코드, 유해성 분류
- 한국환경공단 화학물질 정보 조회 서비스(data.go.kr 15149420, 제한 없음): NCIS 분류, 기존화학물질 여부
- 법령·고시(국가법령정보센터, 저작권법 제7조 보호받지 않는 저작물): 국내 지정 목록 이름·근거 법령·개정일
해외 규제 목록·HS·KOTRA 자료는 원천마다 조건이 달라 넣지 않는다.
실행: python -I make_shared_data_v6.py
"""
import csv
import json
import os

SRC = "E:/dev-cache/chemip-seo/reports/facts.jsonl"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "30_shared_data_ChemIP_KR_regulation_summary_v6.csv")
SITE = "https://chemip.org"

COLUMNS = [
    ("cas", "CAS 번호"), ("name_ko", "물질명(국문)"), ("name_en", "물질명(영문)"),
    ("signal", "신호어(KOSHA MSDS)"), ("pictos", "GHS 그림문자"), ("h_codes", "유해·위험 문구 코드"),
    ("classes", "유해성·위험성 분류"), ("ncis", "NCIS 분류"), ("inventory", "기존·신규 화학물질"),
    ("n_laws", "관련 국내 법령 수"), ("n_lists", "국내 지정 목록 수"), ("lists", "국내 지정 목록(법령 > 목록 [개정일])"),
    ("n_permits", "인허가·신고 대상 수"), ("page", "ChemIP 물질 페이지"),
]


def row(r: dict) -> dict:
    hz = r.get("hazards") or {}
    lists = [f'{g["law"]} > {l["title"]} [{l.get("amended_on") or "-"}]' for g in r.get("kr_groups", []) for l in g["lists"]]
    c = r.get("counts") or {}
    return {
        "cas": r["cas"], "name_ko": r.get("name_ko", ""), "name_en": r.get("name_en", ""),
        "signal": hz.get("signal_word", ""), "pictos": " ".join(hz.get("pictograms", [])),
        "h_codes": " ".join(h["code"] for h in hz.get("h_statements", [])),
        "classes": "; ".join(hz.get("classes", [])), "ncis": "; ".join(r.get("ncis_categories", [])),
        "inventory": "; ".join(r.get("ncis_inventory", [])),
        "n_laws": c.get("kr_laws", 0), "n_lists": c.get("kr_lists", 0), "lists": " | ".join(lists),
        "n_permits": c.get("permits", 0), "page": f'{SITE}/cas/{r["cas"]}',
    }


def main() -> None:
    with open(SRC, encoding="utf-8") as fh:
        rows = [row(json.loads(line)) for line in fh if line.strip()]
    rows.sort(key=lambda x: x["cas"])
    with open(OUT, "w", encoding="utf-8-sig", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=[k for k, _ in COLUMNS])
        fh.write(",".join(h for _, h in COLUMNS) + "\r\n")
        w.writerows(rows)
    print(len(rows), "rows", os.path.getsize(OUT), "bytes", OUT)


if __name__ == "__main__":
    main()
