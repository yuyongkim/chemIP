// MSDS 내려받기 · Word — 그림문자 SVG 를 PNG 로 바꾸고(캔버스), XML(msds_export_docx_xml.jsx)을 ZIP(zip_store.jsx)으로 묶어 .docx 로 받게 한다.
// 그림 변환이 안 되는 브라우저면 그림 없이 코드 글자만 넣는다.

const MSDS_DOCX_PICT_PX = 240;
const MSDS_DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function msdsPictPng(code) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = c.height = MSDS_DOCX_PICT_PX;
        const g = c.getContext("2d");
        g.fillStyle = "#ffffff";
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(b => (b ? b.arrayBuffer().then(buf => resolve(new Uint8Array(buf))) : resolve(null)), "image/png");
      } catch (e) { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = chemipAsset(ghsPictogramSrc(code));
  });
}

function msdsDocPictCodes(doc) {
  const set = new Set();
  doc.sections.forEach(s => s.rows.forEach(r => (r.pictos || []).forEach(c => set.add(c))));
  return [...set];
}

function msdsDownloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function msdsExportDocx(doc, fileBase) {
  const codes = msdsDocPictCodes(doc);
  const pngs = {};
  (await Promise.all(codes.map(msdsPictPng))).forEach((png, i) => { if (png) pngs[codes[i]] = png; });
  const bytes = zipStore(buildMsdsDocxFiles(doc, pngs));
  msdsDownloadBlob(new Blob([bytes], { type: MSDS_DOCX_MIME }), `${fileBase}.docx`);
}

Object.assign(window, { msdsExportDocx });
