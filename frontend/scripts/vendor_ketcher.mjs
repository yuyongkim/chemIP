// Ketcher(EPAM, Apache-2.0) 구조식 그리기 편집기 — 미리 빌드된 standalone 판을 public/chemip/vendor/ketcher/ 에 놓는다.
// 30 MB 라 git 에 넣지 않는다(.gitignore). 배포 전에 한 번 돌리면 된다(이미 같은 판이 있으면 건너뛴다).
//
//   node frontend/scripts/vendor_ketcher.mjs
//
// 받기: GitHub 릴리스 zip(판·SHA-256 고정) → E:\dev-cache\vendor-dl\ketcher 에 두고 검사 → 필요한 파일만 복사.
// 쓰는 화면: index.html(편집기 하나)과 그 JS·CSS 조각. popup·duo·closable 예제 화면은 빼서 약 24 MB 를 줄인다.
// 부모 화면(struct_draw_frame.jsx)은 같은 출처 iframe 의 window.ketcher(getSmiles·setMolecule)를 부른다.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const VERSION = "3.21.0";
const ZIP_URL = `https://github.com/epam/ketcher/releases/download/v${VERSION}/ketcher-standalone-${VERSION}.zip`;
const ZIP_SHA256 = "215f5ac6cd280342df3ba3a4f8347e9b72c40ec5cc1e1e9fc2751de5b3e5c73c";
const LICENSE_URL = `https://raw.githubusercontent.com/epam/ketcher/v${VERSION}/LICENSE`;
const CACHE = "E:/dev-cache/vendor-dl/ketcher";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEST = path.join(HERE, "..", "public", "chemip", "vendor", "ketcher");
const SKIP = /^(popup|duo|closable|iframe)\b|^(popup|duo|closable|iframe)\.html$|asset-manifest\.json$|serve\.json$|robots\.txt$/;

// 받은 판 + 우리 고침(조각을 Pages 에서 받게 하는 <base>, vendor_ketcher_base.js). 고침이 바뀌면 이 표시도 바꾼다.
const STAMP = `${VERSION}+base1`;
const BASE_SCRIPT = "chemip_base.js";

function patchBase() {
  fs.copyFileSync(path.join(HERE, "vendor_ketcher_base.js"), path.join(DEST, BASE_SCRIPT));
  const file = path.join(DEST, "index.html");
  const html = fs.readFileSync(file, "utf8");
  if (!html.includes("<head>")) throw new Error("ketcher index.html has no <head>");
  fs.writeFileSync(file, html.replace("<head>", `<head><script src="./${BASE_SCRIPT}"></script>`));
}

const sha256 = (p) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");

async function download(url, to) {
  const r = await fetch(url, { redirect: "follow" });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  fs.writeFileSync(to, Buffer.from(await r.arrayBuffer()));
}

function copyTree(src, dst) {
  let n = 0;
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (SKIP.test(e.name)) continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); n += copyTree(s, d); }
    else { fs.copyFileSync(s, d); n += 1; }
  }
  return n;
}

async function main() {
  const stamp = path.join(DEST, "VERSION");
  if (fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8").trim() === STAMP) {
    console.log(`ketcher ${VERSION} already in ${DEST}`);
    return;
  }
  fs.mkdirSync(CACHE, { recursive: true });
  const zip = path.join(CACHE, `ketcher-standalone-${VERSION}.zip`);
  if (!fs.existsSync(zip) || sha256(zip) !== ZIP_SHA256) await download(ZIP_URL, zip);
  if (sha256(zip) !== ZIP_SHA256) throw new Error(`SHA-256 mismatch for ${zip}`);
  const unpacked = path.join(CACHE, `x-${VERSION}`);
  fs.rmSync(unpacked, { recursive: true, force: true });
  fs.mkdirSync(unpacked, { recursive: true });
  // Windows 는 System32 의 bsdtar(zip 을 푼다). Git Bash 의 GNU tar 는 "E:" 를 원격 주소로 읽어 실패한다.
  const tarExe = process.platform === "win32" ? path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe") : "tar";
  const tar = spawnSync(tarExe, ["-xf", zip, "-C", unpacked], { stdio: "inherit", windowsHide: true });
  if (tar.status !== 0) throw new Error("tar -xf failed");
  fs.rmSync(DEST, { recursive: true, force: true });
  fs.mkdirSync(DEST, { recursive: true });
  const n = copyTree(unpacked, DEST);
  patchBase();
  await download(LICENSE_URL, path.join(DEST, "LICENSE"));
  fs.writeFileSync(stamp, `${STAMP}\n`);
  console.log(`ketcher ${VERSION}: ${n} files -> ${DEST}`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
