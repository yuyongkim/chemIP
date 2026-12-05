// 계산기 "식 수정일" 자료 만들기 — public/chemip/calc_dates_data.jsx(CALC_DATES = { <계산기 key>: "YYYY-MM-DD" }).
// 계산기 key → 정의 파일: calc_registry.jsx 의 CALC_REGISTRY 이름(CALC_DEF_*) → 그 이름을 선언한 calc_*.jsx 의 key.
// 날짜 = 정의 파일의 마지막 커밋 날짜(git log -1 --format=%cs). 커밋 안 된 파일(새 파일·고친 채 커밋 전)은 파일 수정 시각의
// 날짜로 대신하고 경고를 낸다. git 이 없으면 모두 수정 시각.
// 배포 전에 돌린다(jsx 를 고쳤으면 build_chemip.cjs 보다 먼저). 시험: tests/test_calc_dates.cjs(빠짐·낡음).
//
//   node frontend/scripts/gen_calc_dates.cjs            파일을 쓴다
//   node frontend/scripts/gen_calc_dates.cjs --check    쓰지 않고, 지금 파일이 낡았으면 exit 1
"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const CHEMIP = path.join(__dirname, "..", "public", "chemip");
const OUT = path.join(CHEMIP, "calc_dates_data.jsx");
const REGISTRY = path.join(CHEMIP, "calc_registry.jsx");

// calc_registry.jsx → CALC_REGISTRY 배열 안의 정의 이름 순서대로
function registryNames(src) {
  const m = src.match(/const CALC_REGISTRY = \[([\s\S]*?)\];/);
  if (!m) throw new Error("calc_registry.jsx: CALC_REGISTRY 배열을 찾지 못함");
  return [...m[1].matchAll(/\b(CALC_DEF_[A-Z0-9_]+)\b/g)].map(x => x[1]);
}

// calc_*.jsx 에서 "const CALC_DEF_X = {" 와 그 뒤 첫 key: "…" → { CALC_DEF_X: { file, key } }
function definitionFiles(dir) {
  const out = {};
  for (const f of fs.readdirSync(dir).filter(n => /^calc_[a-z0-9_]+\.jsx$/.test(n)).sort()) {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    for (const m of src.matchAll(/const (CALC_DEF_[A-Z0-9_]+) = \{\s*key: "([a-z0-9_]+)"/g)) out[m[1]] = { file: f, key: m[2] };
  }
  return out;
}

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
}

function localDate(ms) {
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// git 정보: { ok, last: { 파일: "YYYY-MM-DD" }, dirty: Set(커밋 안 된 변경이 있거나 추적 안 되는 파일) }
function gitInfo(files) {
  try {
    const root = git(["rev-parse", "--show-toplevel"], CHEMIP).trim();
    const rels = files.map(f => path.relative(root, path.join(CHEMIP, f)).split(path.sep).join("/"));
    const byRel = Object.fromEntries(rels.map((r, i) => [r, files[i]]));
    // 한 번에: 커밋마다 "\0날짜" 다음 줄에 바뀐 파일들. 최신 커밋부터 나오므로 처음 본 날짜가 마지막 커밋 날짜
    const last = {};
    let date = null;
    for (const line of git(["log", "--format=%x00%cs", "--name-only", "--", ...rels], root).split("\n")) {
      if (line.startsWith("\0")) date = line.slice(1).trim();
      else if (line.trim() && byRel[line.trim()] && !last[byRel[line.trim()]]) last[byRel[line.trim()]] = date;
    }
    const dirty = new Set();
    for (const line of git(["status", "--porcelain", "--untracked-files=all", "--", ...rels], root).split("\n")) {
      const rel = line.slice(3).trim().replace(/^"|"$/g, "");
      if (rel && byRel[rel]) dirty.add(byRel[rel]);
    }
    return { ok: true, last, dirty };
  } catch (e) {
    return { ok: false, last: {}, dirty: new Set() };
  }
}

// → { dates: { key: date }, sources: { key: { file, how: "git" | "mtime" } }, warnings: [], gitOk }
function computeCalcDates() {
  const names = registryNames(fs.readFileSync(REGISTRY, "utf8"));
  const defs = definitionFiles(CHEMIP);
  const missing = names.filter(n => !defs[n]);
  if (missing.length) throw new Error(`정의 파일을 찾지 못함: ${missing.join(", ")}`);
  const files = [...new Set(names.map(n => defs[n].file))];
  const g = gitInfo(files);
  const dates = {}, sources = {}, warnings = [];
  if (!g.ok) warnings.push("git 을 쓸 수 없어 모든 날짜를 파일 수정 시각으로 정했습니다.");
  for (const n of names) {
    const { file, key } = defs[n];
    const committed = g.ok && g.last[file] && !g.dirty.has(file);
    if (committed) { dates[key] = g.last[file]; sources[key] = { file, how: "git" }; continue; }
    dates[key] = localDate(fs.statSync(path.join(CHEMIP, file)).mtimeMs);
    sources[key] = { file, how: "mtime" };
    if (g.ok) warnings.push(`${file}: 커밋 안 된 변경 — 파일 수정 시각 ${dates[key]} 을 씀(커밋 뒤 다시 돌리십시오)`);
  }
  return { dates, sources, warnings, gitOk: g.ok };
}

function render(dates) {
  const rows = Object.entries(dates).map(([k, d]) => `  ${k}: "${d}",`).join("\n");
  return `// 생성 파일 — 손으로 고치지 않는다. node frontend/scripts/gen_calc_dates.cjs 가 만든다(배포 전에 돌린다).
// 계산기 key → 정의 파일(calc_<이름>.jsx)의 마지막 커밋 날짜(git log -1 --format=%cs). 커밋 안 된 변경이 있으면 파일 수정 시각 날짜.
// 계산기 근거 문헌 절의 출처 줄 "식 수정일"(calc_notes_refs.jsx)과 정적 계산기 페이지(scripts/seo_pages/calc_export.cjs)가 읽는다.

const CALC_DATES = {
${rows}
};

Object.assign(window, { CALC_DATES });
`;
}

// 지금 파일의 CALC_DATES → { key: date }
function readCurrent() {
  if (!fs.existsSync(OUT)) return null;
  const src = fs.readFileSync(OUT, "utf8");
  return Object.fromEntries([...src.matchAll(/^\s+([a-z0-9_]+): "(\d{4}-\d{2}-\d{2})",$/gm)].map(m => [m[1], m[2]]));
}

function main() {
  const res = computeCalcDates();
  res.warnings.forEach(w => console.warn(`경고: ${w}`));
  if (process.argv.includes("--check")) {
    const cur = readCurrent() || {};
    const diff = Object.keys(res.dates).filter(k => cur[k] !== res.dates[k]);
    const extra = Object.keys(cur).filter(k => !(k in res.dates));
    if (diff.length || extra.length) {
      console.error(`calc_dates_data.jsx 가 낡았습니다: ${[...diff, ...extra].join(", ")} — node frontend/scripts/gen_calc_dates.cjs`);
      process.exit(1);
    }
    console.log(`calc_dates_data.jsx 최신 (${Object.keys(cur).length}개)`);
    return;
  }
  fs.writeFileSync(OUT, render(res.dates), "utf8");
  const n = Object.keys(res.dates).length;
  const fromGit = Object.values(res.sources).filter(s => s.how === "git").length;
  console.log(`${path.relative(process.cwd(), OUT)}: 계산기 ${n}개 (git ${fromGit}, 수정 시각 ${n - fromGit})`);
}

if (require.main === module) main();

module.exports = { computeCalcDates, readCurrent, registryNames, definitionFiles, OUT };
