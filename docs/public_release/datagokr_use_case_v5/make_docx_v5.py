"""신청서 입력 안내를 Word 한 파일로 만든다(v5, 2026-11-29).

00_신청서_입력안내_v5.md + 붙여 넣을 글(01·02·03 txt) + 대표 이미지·캡처 9장을 하나로 묶어
pandoc 으로 docx 를 만든 뒤, python-docx 로 표 테두리·머리 행 음영·한글 글꼴(맑은 고딕)을 입힌다.
실행: python -I make_docx_v5.py   → ChemIP_공공데이터포털_운영계정신청_v5.docx
"""
import os
import subprocess
import tempfile

from docx import Document
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Pt

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "ChemIP_공공데이터포털_운영계정신청_v5.docx")
FONT = "맑은 고딕"
CAPTURES = [
    ("10_capture_01_home_v5.png", "캡처 01 · 처음 화면과 통합 검색"),
    ("10_capture_02_search_v5.png", "캡처 02 · 검색 결과(벤젠)"),
    ("10_capture_03_msds_v5.png", "캡처 03 · MSDS 16개 항목(한국산업안전보건공단 물질안전보건자료)"),
    ("10_capture_04_kr_regulation_v5.png", "캡처 04 · 국내 법령별 지정 목록과 인허가·신고"),
    ("10_capture_05_trade_v5.png", "캡처 05 · 수입·수출 의무와 HS 품목번호, 상대국 목록"),
    ("10_capture_06_ghs_label_v5.png", "캡처 06 · GHS 경고표지 만들기"),
    ("10_capture_07_substance_page_v5.png", "캡처 07 · 물질별 요약 페이지(chemip.org/cas/71-43-2)"),
    ("10_capture_08_sources_v5.png", "캡처 08 · 자료 출처·라이선스"),
    ("10_capture_09_mobile_v5.png", "캡처 09 · 모바일 화면"),
]


def read(name: str) -> str:
    with open(os.path.join(HERE, name), encoding="utf-8") as fh:
        return fh.read().strip()


def quoted(text: str) -> str:
    """붙여 넣을 글을 인용 블록으로(줄바꿈 유지)."""
    return "\n".join("> " + (line if line else "") + ("  " if line else "") for line in text.splitlines())


def combined_md() -> str:
    guide = read("00_신청서_입력안내_v5.md")
    parts = [guide, "",
             "## 붙여 넣을 글", "",
             "### 활용사례명", "", quoted(read("01_활용사례명_v5.txt")), "",
             "### 서비스 설명", "", quoted(read("02_서비스설명_v5.txt")), "",
             "### 기능 및 서비스 화면", "", quoted(read("03_기능및서비스화면_v5.txt")), "",
             "## 첨부 이미지", "",
             "### 대표 이미지(썸네일, 248×93)", "", "![](20_thumbnail_248x93_v5.png){width=6.6cm}", ""]
    for f, cap in CAPTURES:
        width = "7cm" if "mobile" in f else "16cm"
        parts += [f"### {cap}", "", f"![]({f}){{width={width}}}", "", f"파일: `{f}`", ""]
    return "\n".join(parts)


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
