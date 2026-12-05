// 계산기 판정 배지 색(tone) 시험 — 출력 정의의 tone(outputs, values)(calc_verdict.jsx 규칙)이 그 계산기의 판정 기준을
// 문턱 양쪽에서 맞게 칠하는지 본다. test_calculators.cjs 가 한 줄로 불러 같은 W·runX·check 로 돌린다.
//   [run]  화면과 같은 길(calcEvaluate → calcVerdictTone(o, outputs, values))
//   [fn]   tone 함수를 경계값으로 바로 부름
// 규칙: 충족만 safe, 초과·불합격 hazard, 계산기가 이미 정한 경계 구간만 warn, 판정 불가 null(무채색).
"use strict";

// tone 을 단 판정 줄(계산기 key → 출력 key). 새로 달면 여기에도 적는다.
const TONED = {
  npsha: ["verdict"], mix_exposure: ["verdict"], mix_lfl: ["verdict"], twa8h: ["verdict"], static_charge: ["verdict"],
  remaining_life: ["verdict"], pipe_wall: ["verdict"], vessel_thickness: ["verdict"], ffs_lta: ["verdict"],
  tf_tools: ["verdict_routh", "verdict_bode"],
};
// tone 을 일부러 달지 않은 판정 줄과 이유
const UNTONED = {
  "tf_tools.verdict_step": "응답 형태(저감쇠·임계·과감쇠) 설명일 뿐 합격·불합격 기준이 아님",
};

module.exports = function toneCases({ W, runX, check }) {
  const out = (key, k) => W.calcFind(key).outputs.find(o => o.key === k);
  // [run] 화면과 같은 길로 색을 얻는다
  const toneOf = (key, k, r) => W.calcVerdictTone(out(key, k), r.outputs, r.values);
  const show = (t) => (t === "" ? '""(무채색)' : t ?? "null");
  const expect = (name, got, want) => check(`[tone] ${name} → ${show(want)}`, got === want, `got ${show(got)}`);
  const runTone = (name, key, k, want, o = {}, t = {}) => {
    const r = runX(key, o, t);
    const got = r.outputs && r.outputs[k] != null ? toneOf(key, k, r) : `(판정 줄 없음${r.error ? `: ${r.error}` : ""})`;
    expect(`${key} ${name}`, got, want);
    return r;
  };

  // ── 공통: 어떤 줄을 칠하는가 ──
  const verdicts = W.CALC_REGISTRY.flatMap(d => d.outputs.filter(W.calcIsVerdict).map(o => [d.key, o]));
  const toned = verdicts.filter(([, o]) => typeof o.tone === "function").map(([k, o]) => `${k}.${o.key}`).sort();
  const want = Object.entries(TONED).flatMap(([k, os]) => os.map(o => `${k}.${o}`)).sort();
  check("[tone] tone 을 단 판정 줄 = 목록(TONED)", JSON.stringify(toned) === JSON.stringify(want), toned.join(", "));
  const bare = verdicts.filter(([, o]) => typeof o.tone !== "function").map(([k, o]) => `${k}.${o.key}`);
  check("[tone] tone 없는 판정 줄은 모두 이유가 있음(UNTONED)", bare.every(x => UNTONED[x]), bare.filter(x => !UNTONED[x]).join(", "));
  const readsText = verdicts.filter(([, o]) => o.tone && /verdict/.test(String(o.tone))).map(([k, o]) => `${k}.${o.key}`);
  check("[tone] tone 함수가 판정 글자(verdict)를 읽지 않음", readsText.length === 0, readsText.join(", "));
  check("[tone] 보통 결과 줄 → null(배지 아님)", W.calcVerdictTone(out("npsha", "npsha"), {}, {}) === null);
  check("[tone] tone 없는 판정 줄 → \"\"(무채색 배지)", W.calcVerdictTone(out("tf_tools", "verdict_step"), {}, {}) === "");
  check("[tone] tone 이 던지면 → \"\"", W.calcVerdictTone({ key: "verdict", type: "text", tone: () => { throw new Error("x"); } }, {}, {}) === "");
  check("[tone] tone 이 null(판정 불가) → \"\"", W.calcVerdictTone({ key: "verdict", type: "text", tone: () => null }, {}, {}) === "");

  // ── npsha: 여유 < 0 위험, 여유비 < 1.1 주의(CALC_NPSH_MARGIN_MIN), 그 밖 충족 ── 기본값 NPSHa ≈ 11.11 m
  runTone("기본(NPSHr 3 m, 여유비 3.7)", "npsha", "verdict", "safe");
  runTone("NPSHr 10 m (여유비 1.111)", "npsha", "verdict", "safe", { npshr: 10 });
  runTone("NPSHr 10.2 m (여유비 1.089)", "npsha", "verdict", "warn", { npshr: 10.2 });
  runTone("NPSHr 12 m (NPSHa < NPSHr)", "npsha", "verdict", "hazard", { npshr: 12 });
  expect("[fn] npsha 여유 −0.01", W.calcNpshTone({ margin: -0.01, ratio: 0.999 }), "hazard");
  expect("[fn] npsha 여유 0, 여유비 1", W.calcNpshTone({ margin: 0, ratio: 1 }), "warn");
  expect("[fn] npsha 여유비 1.0999", W.calcNpshTone({ margin: 0.5, ratio: 1.0999 }), "warn");
  expect("[fn] npsha 여유비 1.1", W.calcNpshTone({ margin: 0.5, ratio: 1.1 }), "safe");
  expect("[fn] npsha NPSHr 없음", W.calcNpshTone({ npsha: 5 }), null);

  // ── mix_exposure: E > 1 위험, E ≤ 1 충족 ──
  runTone("기본(E 0.925)", "mix_exposure", "verdict", "safe");
  runTone("E = 1.001", "mix_exposure", "verdict", "hazard", {}, { rows: [{ name: "a", C: 1001, TLV: 1000 }] });
  runTone("E = 1 (경계, 이내)", "mix_exposure", "verdict", "safe", {}, { rows: [{ name: "a", C: 1000, TLV: 1000 }] });
  expect("[fn] mix_exposure E 1.0001", W.calcMixExposureTone({ E: 1.0001 }), "hazard");
  expect("[fn] mix_exposure E 0.9999", W.calcMixExposureTone({ E: 0.9999 }), "safe");

  // ── mix_lfl: LFL 미만 충족, 범위 안·LFL 이상(UFL 모름) 위험, UFL 초과 주의 ── 한 성분 LFL 5, UFL 15
  const lflRow = (y, UFL = 15) => ({ rows: [{ name: "m", y, LFL: 5, UFL }] });
  runTone("기본(합계 2 < LFL 3.31)", "mix_lfl", "verdict", "safe");
  runTone("4.99 vol% (LFL 미만)", "mix_lfl", "verdict", "safe", {}, lflRow(4.99));
  runTone("5 vol% (LFL 경계 = 범위 안)", "mix_lfl", "verdict", "hazard", {}, lflRow(5));
  runTone("15 vol% (UFL 경계 = 범위 안)", "mix_lfl", "verdict", "hazard", {}, lflRow(15));
  runTone("15.01 vol% (UFL 초과)", "mix_lfl", "verdict", "warn", {}, lflRow(15.01));
  runTone("6 vol%, UFL 비움 (LFL 이상)", "mix_lfl", "verdict", "hazard", {}, lflRow(6, ""));
  runTone("4 vol%, UFL 비움 (LFL 미만)", "mix_lfl", "verdict", "safe", {}, lflRow(4, ""));

  // ── twa8h: 평균 > (보정) 노출기준 위험, 이내 충족, 노출기준 없으면 판정 없음 ── 기본 TWA 81.25 ppm
  runTone("기본(81.25 vs 100)", "twa8h", "verdict", "safe");
  runTone("노출기준 81.25 (같음 = 이내)", "twa8h", "verdict", "safe", { oel: 81.25 });
  runTone("노출기준 81 (초과)", "twa8h", "verdict", "hazard", { oel: 81 });
  runTone("근무 10 h → 보정 노출기준 70 (초과)", "twa8h", "verdict", "hazard", { shift: 10 });
  // 측정 10 h: 8시간 식 E = 125 이지만 판정은 측정 시간 평균 100 으로 — 노출기준 100 이면 이내
  runTone("측정 10 h, 평균 100 = 노출기준 100", "twa8h", "verdict", "safe", {}, { rows: [{ C: 100, T: 10 }] });
  runTone("측정 10 h, 평균 100 > 노출기준 99", "twa8h", "verdict", "hazard", { oel: 99 }, { rows: [{ C: 100, T: 10 }] });
  expect("[fn] twa8h 노출기준 없음", W.calcTwaTone({ E: 50, Tsum: 8, Eobs: 50 }, { oel: null }), null);

  // ── static_charge: W/MIE ≥ 1 위험(점화 가능), < 1 충족 ── 기본 W 10 mJ, MIE 0.25 mJ
  runTone("기본(W/MIE 40)", "static_charge", "verdict", "hazard");
  runTone("1 kV (W 0.1 mJ, W/MIE 0.4)", "static_charge", "verdict", "safe", { V: 1 });
  expect("[fn] static W/MIE 1 (경계 = 점화 가능)", W.calcStaticTone({ ratio: 1 }), "hazard");
  expect("[fn] static W/MIE 0.9999", W.calcStaticTone({ ratio: 0.9999 }), "safe");

  // ── remaining_life: RL ≤ 0 위험, RL < 4년 주의(CALC_RL_SHORT_YEARS), 그 밖 충족, 부식 속도 ≤ 0 판정 불가 ──
  runTone("기본(RL 19.7년)", "remaining_life", "verdict", "safe");
  runTone("t_actual 7.0 mm (RL 0.86년)", "remaining_life", "verdict", "warn", { tAct: 7.0 });
  runTone("t_actual 6.4 mm (필요 두께 이하)", "remaining_life", "verdict", "hazard", { tAct: 6.4 });
  const flat = runX("remaining_life", { tInit: 9.6, tPrev: "", yST: "" });
  expect("remaining_life 부식 속도 0 (주기 상한만)", toneOf("remaining_life", "verdict", flat), "");
  expect("[fn] remaining_life RL 3.999", W.calcRemainingLifeTone({ cr: 0.1, rl: 3.999 }), "warn");
  expect("[fn] remaining_life RL 4", W.calcRemainingLifeTone({ cr: 0.1, rl: 4 }), "safe");
  expect("[fn] remaining_life RL 0", W.calcRemainingLifeTone({ cr: 0.1, rl: 0 }), "hazard");
  expect("[fn] remaining_life 부식 속도 0", W.calcRemainingLifeTone({ cr: 0 }), null);

  // ── pipe_wall: 허용 압력 < 설계 압력 위험, ≥ 충족, 식 (3a) 범위 밖(304.1.2(b)) 판정 불가 ──
  const pw = runTone("기본(NPS 6 Sch 40, 2 MPa)", "pipe_wall", "verdict", "safe");
  const PmaxMPa = pw.outputs.Pmax / 1e6;
  runTone(`P = 허용 압력 × 0.999 (${(PmaxMPa * 0.999).toFixed(4)} MPa)`, "pipe_wall", "verdict", "safe", { P: PmaxMPa * 0.999 });
  runTone(`P = 허용 압력 × 1.001`, "pipe_wall", "verdict", "hazard", { P: PmaxMPa * 1.001 });
  runTone("S 5 MPa, 두께 50 mm (P/(SE) 0.4 > 0.385, 허용 압력은 충분)", "pipe_wall", "verdict", "", { S: 5, ST: 5, T: 50 });
  expect("[fn] pipe_wall 공칭 두께 없음", W.calcPipeWallTone({ t: 0.004 }, { P: 2e6 }), null);

  // ── vessel_thickness: 공칭 두께 부족·MAWP < P 위험, 충족, UG-27 얇은 벽 범위 밖 판정 불가 ──
  runTone("기본(t_n 12 mm, 동체 필요 9.45 mm)", "vessel_thickness", "verdict", "safe");
  runTone("동체 t_n 9 mm (< 9.45 mm)", "vessel_thickness", "verdict", "hazard", { tn: 9 });
  runTone("동체 t_n 9.5 mm (≥ 9.45 mm)", "vessel_thickness", "verdict", "safe", { tn: 9.5 });
  runTone("경판 t_n 5 mm (< 8.46 mm)", "vessel_thickness", "verdict", "hazard", { thn: 5 });
  runTone("P 50 MPa (MAWP < P)", "vessel_thickness", "verdict", "hazard", { P: 50 });
  runTone("S 2.5 MPa, t_n 600 mm (P > 0.385SE, 두께는 충분)", "vessel_thickness", "verdict", "", { S: 2.5, head: "none", tn: 600 });
  expect("[fn] vessel 공칭 두께 없음(MAWP 없음)", W.calcVtTone({ tShell: 0.01 }, { P: 1e6 }), null);

  // ── ffs_lta: RSF < RSF_a·남은 두께 없음 위험, RSF ≥ RSF_a 충족, Level 1 적용 조건 어긋나면 판정 불가 ──
  runTone("기본(s 200 mm, RSF 0.71 < 0.9)", "ffs_lta", "verdict", "hazard");
  const pass = runTone("s 20 mm (RSF 0.99 ≥ 0.9)", "ffs_lta", "verdict", "safe", { s: 20 });
  runTone("RSF_a = RSF (경계 = 통과)", "ffs_lta", "verdict", "safe", { s: 20, rsfa: pass.outputs.rsf });
  runTone("RSF_a = RSF × 1.001", "ffs_lta", "verdict", "hazard", { s: 20, rsfa: Math.min(1, pass.outputs.rsf * 1.001) });
  runTone("t_mm 3 mm, s 2 mm (RSF ≈ 1 이지만 R_t < 0.2)", "ffs_lta", "verdict", "", { tmm: 3, s: 2 });
  runTone("s 20 mm, L_msd 100 mm (불연속부에 가까움)", "ffs_lta", "verdict", "", { s: 20, lmsd: 100 });
  runTone("t_mm 1 mm = FCA (남은 두께 없음)", "ffs_lta", "verdict", "hazard", { tmm: 1 });

  // ── tf_tools Routh: 안정 충족, 불안정 위험, 임계 안정(0 행) 판정 불가 ── 10s³ + 17s² + 8s + 1 + Kc, Ku = 12.6
  runTone("Routh Kc 5 (< Ku 12.6)", "tf_tools", "verdict_routh", "safe", { tool: "routh" });
  runTone("Routh Kc 12.5", "tf_tools", "verdict_routh", "safe", { tool: "routh", Kc: 12.5 });
  runTone("Routh Kc 12.7 (> Ku)", "tf_tools", "verdict_routh", "hazard", { tool: "routh", Kc: 12.7 });
  runTone("Routh s² + 1 (허수축 위 근)", "tf_tools", "verdict_routh", "", { tool: "routh" },
    { poly: [{ a: 1, b: 0 }, { a: 0, b: 0 }, { a: 1, b: 0 }] });

  // ── tf_tools Bode: 불안정 위험, 안정이지만 GM < 1.7 또는 PM < 30°(경고와 같은 기준) 주의, 그 밖 충족 ── 기본 SIMC GM = π
  runTone("Bode 기본(GM π)", "tf_tools", "verdict_bode", "safe", { tool: "bode" });
  runTone("Bode Kc 6.25 (GM ≈ 1.26)", "tf_tools", "verdict_bode", "warn", { tool: "bode", Kc_b: 6.25 });
  runTone("Bode Kc 10 (GM ≈ 0.79)", "tf_tools", "verdict_bode", "hazard", { tool: "bode", Kc_b: 10 });
  expect("[fn] bode GM 1, PM 10 (GM ≤ 1)", W.ctrlBodeTone({ gm: 1, pm: 10 }), "hazard");
  expect("[fn] bode GM 1.69, PM 60", W.ctrlBodeTone({ gm: 1.69, pm: 60 }), "warn");
  expect("[fn] bode GM 1.7, PM 30", W.ctrlBodeTone({ gm: 1.7, pm: 30 }), "safe");
  expect("[fn] bode GM 2, PM 29.9", W.ctrlBodeTone({ gm: 2, pm: 29.9 }), "warn");
  expect("[fn] bode GM 없음, PM 45", W.ctrlBodeTone({ pm: 45 }), "safe");
  expect("[fn] bode GM 없음, PM −5", W.ctrlBodeTone({ pm: -5 }), "hazard");
};
