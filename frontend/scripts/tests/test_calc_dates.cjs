// 계산기 "식 수정일" 자료(public/chemip/calc_dates_data.jsx, 생성 파일) 시험 — test_calculators.cjs 가 한 줄로 불러 같은 W·check 로 돌린다.
//   1) 등록된 계산기마다 날짜가 있고(YYYY-MM-DD, 실제 날짜, 미래 아님), 등록 안 된 key 는 없다.
//   2) 낡지 않았다: frontend/scripts/gen_calc_dates.cjs 가 지금 git(커밋 안 된 파일은 수정 시각)으로 다시 낸 값과 같다.
//      git 을 쓸 수 없으면 이 점검만 건너뛴다(SKIP 표시).
//   3) 출처 줄 문구(CALC_LABELS.formulaDate)가 ko·en 모두 날짜를 넣는다.
"use strict";

const path = require("path");

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function realDate(s) {
  const d = new Date(`${s}T00:00:00Z`);
  return DATE.test(s) && !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

module.exports = function datesCases({ W, WE, check }) {
  const dates = W.CALC_DATES || {};
  const keys = W.CALC_REGISTRY.map(d => d.key);
  const missing = keys.filter(k => !dates[k]);
  check(`[dates] 등록된 계산기 ${keys.length}개 모두 식 수정일 있음`, Boolean(W.CALC_DATES) && missing.length === 0, missing.join(", "));
  const extra = Object.keys(dates).filter(k => !keys.includes(k));
  check("[dates] 등록 안 된 key 없음", extra.length === 0, extra.join(", "));
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  const bad = Object.entries(dates).filter(([, d]) => !realDate(d) || d > tomorrow).map(([k, d]) => `${k}=${d}`);
  check("[dates] 날짜 모양 YYYY-MM-DD·실제 날짜·미래 아님", bad.length === 0, bad.join(", "));

  const gen = require(path.join(__dirname, "..", "gen_calc_dates.cjs"));
  const fresh = gen.computeCalcDates();
  const onDisk = gen.readCurrent() || {};
  check("[dates] 파일을 읽은 값 = 화면이 읽는 CALC_DATES", JSON.stringify(onDisk) === JSON.stringify(dates));
  if (!fresh.gitOk) {
    console.log("SKIP [dates] 낡음 점검 — git 을 쓸 수 없음");
  } else {
    const stale = Object.keys(fresh.dates).filter(k => dates[k] !== fresh.dates[k]).map(k => `${k}: ${dates[k]} → ${fresh.dates[k]} (${fresh.sources[k].file}, ${fresh.sources[k].how})`);
    check("[dates] 낡지 않음(gen_calc_dates.cjs 다시 낸 값과 같음)", stale.length === 0,
      stale.length ? `node frontend/scripts/gen_calc_dates.cjs 로 다시 만드십시오 — ${stale.join("; ")}` : `git ${Object.values(fresh.sources).filter(s => s.how === "git").length}개`);
  }

  const ko = W.CALC_LABELS_KO.formulaDate("2026-01-02"), en = WE.CALC_LABELS_EN.formulaDate("2026-01-02");
  check("[dates] 출처 줄 문구 ko·en 에 날짜", ko.includes("2026-01-02") && en.includes("2026-01-02") && ko !== en, `${ko} / ${en}`);
};
