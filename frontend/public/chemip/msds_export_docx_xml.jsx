// MSDS 내려받기 · Word(.docx) 안의 XML 만들기(순수 함수). 문서 자료(msds_export_doc.jsx) + 그림문자 PNG → ZIP 에 넣을 파일 목록.
// 묶기는 zip_store.jsx, 브라우저 일(그림 변환·받기)은 msds_export_docx.jsx.
// A4, 여백 2 cm, 본문 폭 9,638 twip. 글꼴: 한글 맑은 고딕, 영문 Calibri. 바닥글에 출처와 쪽 번호.

const DOCX_PAGE = { w: 11906, h: 16838, margin: 1134, colK: 2900, colV: 6738 };
const DOCX_PICT_EMU = 540000; // 그림문자 한 변 1.5 cm
const DOCX_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
  + 'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
  + 'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '
  + 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
  + 'xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';

function docxEsc(text) {
  return String(text == null ? "" : text)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function docxRun(text, { bold = false, size = 0, color = "" } = {}) {
  const pr = [bold ? "<w:b/>" : "", color ? `<w:color w:val="${color}"/>` : "", size ? `<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>` : ""].join("");
  return `<w:r>${pr ? `<w:rPr>${pr}</w:rPr>` : ""}<w:t xml:space="preserve">${docxEsc(text)}</w:t></w:r>`;
}

function docxPara(runs, { style = "", keepNext = false, indent = 0, spacingAfter = null } = {}) {
  const pr = [
    style ? `<w:pStyle w:val="${style}"/>` : "",
    keepNext ? "<w:keepNext/>" : "",
    spacingAfter != null ? `<w:spacing w:after="${spacingAfter}"/>` : "",
    indent ? `<w:ind w:left="${indent}"/>` : "",
  ].join("");
  return `<w:p>${pr ? `<w:pPr>${pr}</w:pPr>` : ""}${runs}</w:p>`;
}

function docxImage(rid, id, name) {
  const e = DOCX_PICT_EMU;
  return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="72000"><wp:extent cx="${e}" cy="${e}"/>`
    + `<wp:docPr id="${id}" name="${docxEsc(name)}" descr="${docxEsc(name)}"/>`
    + '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
    + `<pic:pic><pic:nvPicPr><pic:cNvPr id="${id}" name="${docxEsc(name)}"/><pic:cNvPicPr/></pic:nvPicPr>`
    + `<pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>`
    + `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${e}" cy="${e}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>`
    + "</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>";
}

function docxCell(width, inner, shade = "") {
  const sh = shade ? `<w:shd w:val="clear" w:color="auto" w:fill="${shade}"/>` : "";
  return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${sh}</w:tcPr>${inner || "<w:p/>"}</w:tc>`;
}

function docxTable(rows) {
  const grid = `<w:tblGrid><w:gridCol w:w="${DOCX_PAGE.colK}"/><w:gridCol w:w="${DOCX_PAGE.colV}"/></w:tblGrid>`;
  const pr = `<w:tblPr><w:tblStyle w:val="MsdsTable"/><w:tblW w:w="${DOCX_PAGE.colK + DOCX_PAGE.colV}" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr>`;
  return `<w:tbl>${pr}${grid}${rows.join("")}</w:tbl>`;
}

// 그림문자 코드 → { rid, id }. images = { GHS02: true, … } 받은 PNG 가 있는 코드.
function docxPictMap(doc, images) {
  const codes = [];
  doc.sections.forEach(s => s.rows.forEach(r => (r.pictos || []).forEach(c => { if (images[c] && !codes.includes(c)) codes.push(c); })));
  const map = {};
  codes.forEach((c, i) => { map[c] = { rid: `rIdImg${i + 1}`, file: `media/${c}.png` }; });
  return map;
}

function docxBody(doc, pict) {
  const T = doc.text;
  let drawId = 1;
  const out = [docxPara(docxRun(doc.title), { style: "Title" })];
  const metaRows = doc.meta.map(m => `<w:tr>${docxCell(DOCX_PAGE.colK, docxPara(docxRun(m.k, { bold: true })), "F2F2F2")}${docxCell(DOCX_PAGE.colV, docxPara(docxRun(m.v)))}</w:tr>`);
  out.push(docxTable(metaRows));
  out.push(docxPara(docxRun(doc.included, { color: "595959", size: 18 }), { spacingAfter: 120 }));
  doc.sections.forEach(s => {
    out.push(docxPara(docxRun(`${s.n}. ${s.title}`) + (s.sub ? docxRun(`  ${s.sub}`, { color: "7F7F7F", size: 20 }) : ""), { style: "Heading1", keepNext: true }));
    if (s.rows.length === 0) { out.push(docxPara(docxRun(T.empty, { color: "7F7F7F" }))); return; }
    const rows = s.rows.map(r => {
      const indent = (Math.min(r.lev, 3) - 1) * 220;
      const k = docxPara(docxRun(r.name, { bold: r.lev <= 1 }), { indent });
      let v;
      if (r.pictos) {
        const imgs = r.pictos.filter(c => pict[c]).map(c => docxImage(pict[c].rid, drawId++, c)).join("");
        const names = r.pictos.join(", ");
        v = (imgs ? docxPara(imgs) : "") + docxPara(docxRun(names, { color: "595959", size: 18 }));
      } else {
        v = String(r.value).split("|").map(line => docxPara(docxRun(line))).join("");
      }
      return `<w:tr><w:trPr><w:cantSplit/></w:trPr>${docxCell(DOCX_PAGE.colK, k, "F7F7F7")}${docxCell(DOCX_PAGE.colV, v)}</w:tr>`;
    });
    out.push(docxTable(rows));
  });
  out.push(docxPara("", { spacingAfter: 0 }));
  doc.footer.slice(2).forEach(f => out.push(docxPara(docxRun(f, { color: "595959", size: 16 }))));
  const sect = `<w:sectPr><w:footerReference w:type="default" r:id="rIdFooter"/><w:pgSz w:w="${DOCX_PAGE.w}" w:h="${DOCX_PAGE.h}"/>`
    + `<w:pgMar w:top="${DOCX_PAGE.margin}" w:right="${DOCX_PAGE.margin}" w:bottom="${DOCX_PAGE.margin}" w:left="${DOCX_PAGE.margin}" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr>`;
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${DOCX_NS}><w:body>${out.join("")}${sect}</w:body></w:document>`;
}

function docxFooter(doc) {
  const T = doc.text;
  const small = { color: "7F7F7F", size: 16 };
  const left = docxRun(`${doc.footer[0]} · ${doc.footer[1]} · ${doc.name}  —  ${T.page[0]}`, small);
  const page = '<w:r><w:rPr><w:color w:val="7F7F7F"/><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r>'
    + '<w:r><w:rPr><w:color w:val="7F7F7F"/><w:sz w:val="16"/></w:rPr><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>'
    + '<w:r><w:rPr><w:color w:val="7F7F7F"/><w:sz w:val="16"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r>';
  const tail = T.page[1] ? docxRun(T.page[1], small) : "";
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ${DOCX_NS}>${docxPara(left + page + tail)}</w:ftr>`;
}

function docxStyles(lang) {
  const font = 'w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Malgun Gothic" w:cs="Calibri"';
  const border = (n) => `<w:${n} w:val="single" w:sz="4" w:space="0" w:color="A6A6A6"/>`;
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    + '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
    + `<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts ${font}/><w:sz w:val="19"/><w:szCs w:val="19"/><w:lang w:val="${lang === "en" ? "en-US" : "ko-KR"}" w:eastAsia="ko-KR"/></w:rPr></w:rPrDefault>`
    + '<w:pPrDefault><w:pPr><w:spacing w:after="40" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
    + '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'
    + '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="160"/></w:pPr><w:rPr><w:b/><w:sz w:val="34"/><w:szCs w:val="34"/></w:rPr></w:style>'
    + '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>'
    + '<w:style w:type="table" w:styleId="MsdsTable"><w:name w:val="MSDS Table"/><w:tblPr>'
    + `<w:tblBorders>${["top", "left", "bottom", "right", "insideH", "insideV"].map(border).join("")}</w:tblBorders>`
    + '<w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>'
    + "</w:styles>";
}

// → [{ name, data }] (zipStore 입력). pngs = { GHS02: Uint8Array, … }
function buildMsdsDocxFiles(doc, pngs = {}) {
  const pict = docxPictMap(doc, pngs);
  const imgRels = Object.entries(pict).map(([, p]) => `<Relationship Id="${p.rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${p.file}"/>`).join("");
  const R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  return [
    { name: "[Content_Types].xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>'
      + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
      + '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
      + '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>'
      + '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>' },
    { name: "_rels/.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + `<Relationship Id="rId1" Type="${R}/officeDocument" Target="word/document.xml"/>`
      + '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>' },
    { name: "docProps/core.xml", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/">'
      + `<dc:title>${docxEsc(`${doc.title} · ${doc.name}`)}</dc:title><dc:creator>ChemIP</dc:creator><dc:language>${doc.lang}</dc:language></cp:coreProperties>` },
    { name: "word/_rels/document.xml.rels", data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + `<Relationship Id="rIdStyles" Type="${R}/styles" Target="styles.xml"/><Relationship Id="rIdFooter" Type="${R}/footer" Target="footer1.xml"/>${imgRels}</Relationships>` },
    { name: "word/document.xml", data: docxBody(doc, pict) },
    { name: "word/styles.xml", data: docxStyles(doc.lang) },
    { name: "word/footer1.xml", data: docxFooter(doc) },
    ...Object.entries(pict).map(([code, p]) => ({ name: `word/${p.file}`, data: pngs[code] })),
  ];
}

Object.assign(window, { docxEsc, buildMsdsDocxFiles });
