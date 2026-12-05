"""신청서 입력 안내를 Word 한 파일로 만든다(v6, 2026-11-29).

00_신청서_입력안내_v6.md + 붙여 넣을 글(01·02·03 txt) + 대표 이미지·사진 5장·공유 데이터 미리보기를 하나로 묶어
pandoc 으로 docx 를 만든 뒤, python-docx 로 표 테두리·머리 행 음영·한글 글꼴(맑은 고딕)을 입힌다.
실행: python -I make_docx_v6.py   → ChemIP_공공데이터포털_운영계정신청_v6.docx
"""
import csv
import os
import subprocess
import tempfile

from docx import Document
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Pt

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "ChemIP_공공데이터포털_운영계정신청_v6.docx")
FONT = "맑은 고딕"
CAPTURES = [  # 신청서에 올리는 사진 5장(make_images_v6.cjs compose)
    ("11_upload_1_home_search_v6.png", "사진 ① 처음 화면 · 통합 검색"),
    ("11_upload_2_msds_label_v6.png", "사진 ② MSDS 16개 항목 · GHS 경고표지 (한국산업안전보건공단 물질안전보건자료)"),
    ("11_upload_3_regulation_trade_v6.png", "사진 ③ 국내 규제·인허가 · 수입·수출 의무"),
    ("11_upload_4_page_sources_v6.png", "사진 ④ 물질별 요약 페이지 · 자료 출처"),
    ("11_upload_5_mobile_v6.png", "사진 ⑤ 모바일 화면"),
]
SHARED_CSV = "30_shared_data_ChemIP_KR_regulation_summary_v6.csv"
PREVIEW_CAS = ["71-43-2", "108-88-3", "67-56-1", "67-64-1", "50-00-0", "7664-93-9", "7647-01-0", "1310-73-2"]
PREVIEW_COLS = [0, 1, 2, 3, 4, 9, 10, 12]  # CAS, 국문명, 영문명, 신호어, 그림문자, 법령 수, 목록 수, 인허가 수


def read(name: str) -> str:
    with open(os.path.join(HERE, name), encoding="utf-8") as fh:
        return fh.read().strip()


def quoted(text: str) -> str:
    """붙여 넣을 글을 인용 블록으로(줄바꿈 유지)."""
    return "\n".join("> " + (line if line else "") + ("  " if line else "") for line in text.splitlines())


def combined_md() -> str:
    guide = read("00_신청서_입력안내_v6.md")
    parts = [guide, "",
             "## 붙여 넣을 글", "",
             "### 활용사례명", "", quoted(read("01_활용사례명_v6.txt")), "",
             "### 서비스 설명", "", quoted(read("02_서비스설명_v6.txt")), "",
             "### 기능 및 서비스 화면", "", quoted(read("03_기능및서비스화면_v6.txt")), "",
             "## 첨부 이미지", "",
             "### 대표 이미지(썸네일, 248×93)", "", "![](20_thumbnail_248x93_v6.png){width=6.6cm}", ""]
    for f, cap in CAPTURES:
        parts += [f"### {cap}", "", f"![]({f}){{width=16cm}}", "", f"파일: `{f}`", ""]
    return "\n".join(parts + shared_preview())


def shared_preview() -> list[str]:
    """공유 데이터 CSV 의 열 목록과 대표 물질 몇 행을 표로."""
    with open(os.path.join(HERE, SHARED_CSV), encoding="utf-8-sig") as fh:
        rows = list(csv.reader(fh))
    head, body = rows[0], rows[1:]
    pick = [r for c in PREVIEW_CAS for r in body if r[0] == c]
    size_mb = os.path.getsize(os.path.join(HERE, SHARED_CSV)) / 1e6
    out = ["## 공유 데이터 미리보기", "",
           f"파일 `{SHARED_CSV}` — {len(body):,}행 · {len(head)}열 · {size_mb:.2f}MB (UTF-8, 엑셀에서 바로 열림)", "",
           "열: " + " · ".join(head), "",
           f"대표 물질 {len(pick)}행 (일부 열):", "",
           "| " + " | ".join(head[i] for i in PREVIEW_COLS) + " |",
           "|" + "---|" * len(PREVIEW_COLS)]
    out += ["| " + " | ".join(r[i].replace("|", "/") for i in PREVIEW_COLS) + " |" for r in pick]
    return out + [""]


def style(doc: Document) -> None:
    for st in doc.styles:
        try:
            st.font.name = FONT
            rpr = st.element.get_or_add_rPr()
            rfonts = rpr.find(qn("w:rFonts"))
            if rfonts is None:
                rfonts = parse_xml(f"<w:rFonts {nsdecls('w')}/>")
                rpr.append(rfonts)
            for k in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
                rfonts.set(qn(k), FONT)
        except (AttributeError, ValueError):
            pass
    doc.styles["Normal"].font.size = Pt(10)
    for t in doc.tables:
        t.style = doc.styles["Table Grid"] if "Table Grid" in [s.name for s in doc.styles] else t.style
        tblPr = t._tbl.tblPr
        borders = parse_xml(
            f'<w:tblBorders {nsdecls("w")}>' + "".join(
                f'<w:{b} w:val="single" w:sz="4" w:space="0" w:color="A6A6A6"/>'
                for b in ("top", "left", "bottom", "right", "insideH", "insideV")) + "</w:tblBorders>")
        old = tblPr.find(qn("w:tblBorders"))
        if old is not None:
            tblPr.remove(old)
        tblPr.append(borders)
        for cell in t.rows[0].cells:
            cell._tc.get_or_add_tcPr().append(parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="E8EEF7"/>'))
            for p in cell.paragraphs:
                for r in p.runs:
                    r.bold = True
        for row in t.rows:
            for cell in row.cells:
                for p in cell.paragraphs:
                    for r in p.runs:
                        r.font.size = Pt(9.5)


def main() -> None:
    with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8", dir=HERE) as fh:
        fh.write(combined_md())
        tmp = fh.name
    try:
        subprocess.run(["pandoc", tmp, "-f", "markdown+pipe_tables+link_attributes", "-o", OUT,
                        "--resource-path", HERE], check=True, cwd=HERE)
    finally:
        os.remove(tmp)
    doc = Document(OUT)
    style(doc)
    doc.save(OUT)
    print("saved", OUT, os.path.getsize(OUT), "bytes,", len(doc.tables), "tables,", len(doc.inline_shapes), "images")


if __name__ == "__main__":
    main()
