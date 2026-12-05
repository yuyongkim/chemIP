// 설비 건전성·안전계장 묶음(calc_vessel_thickness·pipe_wall·remaining_life·ffs_lta·sil_pfd) 기준값 시험.
// test_calculators.cjs 가 한 줄로 불러 같은 run·near·check 로 돌린다(ko·en 비교도 그쪽 run 이 한다).
// 사례 표시: [calc] 손계산(식을 이 파일에서 따로 풀어 비교), [audit] EPC 표준 감사 문서(docs/standards_audit/piping_vessel.md)의 표본값.
// 출력은 기준 단위(압력 Pa, 길이 m)로 나오므로 MPa·mm 로 바꿔 비교한다.
"use strict";

module.exports = function integrityCases({ W, runX, near, check }) {
  const mm = (x) => x * 1000;
  const MPa = (x) => x / 1e6;

  // ── 압력용기 UG-27 ── 기본값: P 1 MPa, D 1500, S 138, E 0.85, CA 3 → 부식 후 R = 753 mm, SE = 117.3
  let r = runX("vessel_thickness");
  near("[calc] UG-27(c)(1) t₁ = PR/(SE − 0.6P) = 753/116.7", mm(r.outputs?.tCirc), 753 / 116.7, 1e-12, "mm");
  near("[calc] UG-27(c)(2) t₂ = PR/(2SE + 0.4P) = 753/235", mm(r.outputs?.tLong), 753 / 235, 1e-12, "mm");
  near("[calc] 동체 필요 두께 = max + CA = 9.452 mm", mm(r.outputs?.tShell), 753 / 116.7 + 3, 1e-12, "mm");
  near("[calc] 2:1 타원 경판 t = PD/(2SE − 0.2P) + CA (E_h 1, D 1506)", mm(r.outputs?.tHead), 1506 / 275.8 + 3, 1e-12, "mm");
  const mawpShell = Math.min(117.3 * 9 / (753 + 5.4), 2 * 117.3 * 9 / (753 - 3.6));
  near("[calc] 동체 MAWP = SEt/(R + 0.6t), t = 12 − 3", MPa(r.outputs?.mawpShell), mawpShell, 1e-12, "MPa");
  near("[calc] 경판 MAWP = 2SEt/(D + 0.2t)", MPa(r.outputs?.mawpHead), 2 * 138 * 9 / (1506 + 1.8), 1e-12, "MPa");
  near("[calc] 용기 MAWP = 작은 값(동체 1.392 MPa)", MPa(r.outputs?.mawp), mawpShell, 1e-12, "MPa");
  near("[calc] UG-99(b) P_T = 1.3 × MAWP × 1", MPa(r.outputs?.PT), 1.3 * mawpShell, 1e-12, "MPa");
  check("기본값 판정: 공칭 두께 적합", r.outputs?.verdict && !/부족/.test(r.outputs.verdict), r.outputs?.verdict);
  r = runX("vessel_thickness", { P: 2, D: 1500, S: 84, ST: 84, E: 0.85, CA: 0, head: "none", tn: "" });
  near("[audit W05] SA-516-70 425 °C, 2 MPa, R 750, S 84, E 0.85 → 21.37 mm", mm(r.outputs?.tCirc), 21.37, 5e-4, "mm");
  check("공칭 두께 없음 → MAWP 없음, 설계 압력으로 P_T + 경고", r.outputs?.mawp == null && Math.abs(MPa(r.outputs?.PT) - 2.6) < 1e-9 && r.warnings.length === 1);
  r = runX("vessel_thickness", { P: 2, D: 1500, S: 124, E: 0.65, CA: 0, head: "none", tn: "" });
  near("[audit W29] E 0.65, 2 MPa, R 750, S 124 → 18.89 mm", mm(r.outputs?.tCirc), 18.89, 5e-4, "mm");
  r = runX("vessel_thickness", { head: "hemispherical", thn: 8 });
  near("[calc] 반구 경판 t = PR/(2SE − 0.2P) + CA (R 753)", mm(r.outputs?.tHead), 753 / 275.8 + 3, 1e-12, "mm");
  near("[calc] 반구 경판 MAWP = 2SEt/(R + 0.2t), t = 5", MPa(r.outputs?.mawpHead), 2 * 138 * 5 / (753 + 1), 1e-12, "MPa");
  r = runX("vessel_thickness", { head: "torispherical", L: 1500, thn: 14 });
  near("[calc] 접시형 경판 t = 0.885PL/(SE − 0.1P) + CA (L 1503)", mm(r.outputs?.tHead), 0.885 * 1503 / 137.9 + 3, 1e-12, "mm");
  near("[calc] 접시형 경판 MAWP = SEt/(0.885L + 0.1t)", MPa(r.outputs?.mawpHead), 138 * 11 / (0.885 * 1503 + 1.1), 1e-12, "MPa");
  r = runX("vessel_thickness", { P: 50 });
  check("P > 0.385SE → 얇은 벽 범위 경고 + 두께 부족 판정", r.warnings.length >= 1 && /부족/.test(r.outputs?.verdict || ""), r.outputs?.verdict);
  r = runX("vessel_thickness", { P: 250 });
  check("SE − 0.6P ≤ 0 → 계산 오류", Boolean(r.error), r.error);
  r = runX("vessel_thickness", { tn: 2 });
  check("공칭 두께 ≤ CA → 계산 오류", Boolean(r.error), r.error);

  // ── 배관 B31.3 식 (3a) ──
  r = runX("pipe_wall", { c: 0 });
  near("[calc] B31.3: P 2 MPa, D 168.3, S 138, E 1, W 1, Y 0.4 → t ≈ 1.21 mm", mm(r.outputs?.t), 1.2125, 1e-3, "mm");
  near("[calc] 같은 사례 정확한 값 2·168.3/(2·138.8)", mm(r.outputs?.t), 2 * 168.3 / (2 * 138.8), 1e-12, "mm");
  r = runX("pipe_wall");
  const tEff = 7.11 * 0.875 - 1.5;
  near("[calc] t_m = t + c (c 1.5)", mm(r.outputs?.tm), 2 * 168.3 / 277.6 + 1.5, 1e-12, "mm");
  near("[calc] 필요 공칭 두께 = t_m / 0.875", mm(r.outputs?.tNom), (2 * 168.3 / 277.6 + 1.5) / 0.875, 1e-12, "mm");
  near("[calc] Sch 40 7.11 mm 유효 두께 = 7.11 × 0.875 − 1.5", mm(r.outputs?.tEff), tEff, 1e-12, "mm");
  near("[calc] 허용 압력 = 2SEWt'/(D − 2Yt')", MPa(r.outputs?.Pmax), 2 * 138 * tEff / (168.3 - 0.8 * tEff), 1e-12, "MPa");
  near("[calc] 식 (24) P_T = 1.5P (S_T = S)", MPa(r.outputs?.PT), 3, 1e-12, "MPa");
  near("[calc] 시험 원주 응력 = P_T D / (2 × 7.11 × 0.875)", MPa(r.outputs?.hoopTest), 3 * 168.3 / (2 * 7.11 * 0.875), 1e-12, "MPa");
  r = runX("pipe_wall", { P: 5, D: 219.1, S: 74.5, E: 0.9, W: 1, Y: 0.5, c: 0 });
  near("[audit W21] P22 510 °C, 5 MPa, OD 219.1, S 74.5, E 0.9, Y 0.5, W 1 → 7.88 mm", mm(r.outputs?.t), 7.88, 1e-3, "mm");
  r = runX("pipe_wall", { P: 5, D: 219.1, S: 74.5, E: 0.9, W: 0.86, Y: 0.5, c: 0 });
  near("[audit W21] 같은 사례 W 0.86 → 9.11 mm", mm(r.outputs?.t), 9.11, 1e-3, "mm");
  r = runX("pipe_wall", { P: 4.5, E: 0.9, c: 0 });
  near("[audit W24] S 138, 4.5 MPa, NPS 6, Y 0.4, E 0.90 → 3.01 mm", mm(r.outputs?.t), 3.01, 2e-3, "mm");
  r = runX("pipe_wall", { P: 4.5, S: 132.1, ST: 138 });
  near("[audit W26] P_T = 1.5 × 4.5 × 138/132.1 = 7.05 MPa", MPa(r.outputs?.PT), 7.05, 1e-3, "MPa");
  r = runX("pipe_wall", { ST: 100 });
  near("[calc] S_T < S → R_r 는 1 아래로 내려가지 않음(1.5P)", MPa(r.outputs?.PT), 3, 1e-12, "MPa");
  r = runX("pipe_wall", { S: 100, ST: 1000 });
  check("R_r > 6.5 → 6.5 로 자르고 경고", Math.abs(r.outputs?.rr - 6.5) < 1e-12 && r.warnings.length >= 1, `${r.outputs?.rr}`);
  r = runX("pipe_wall", { Sy: 30 });
  check("시험 원주 응력 > 항복 → 경고", r.warnings.some(w => /항복/.test(w)));
  r = runX("pipe_wall", { P: 60 });
  check("P/(SE) > 0.385 → 304.1.2(b) 경고 + 두께 부족", r.warnings.length >= 1 && /부족/.test(r.outputs?.verdict || ""), r.outputs?.verdict);

  // ── 부식 속도·잔여 수명(API 510 7.1.1.1·7.2.1·6.5.1.1·7.3.3) ── 기본값: 12 → 9.6 mm (15년), 10.2 → 9.6 (5년), t_req 6.45
  r = runX("remaining_life");
  near("[calc] LT = (12 − 9.6)/15 = 0.16 mm/yr", r.outputs?.lt, 0.16, 1e-12);
  near("[calc] ST = (10.2 − 9.6)/5 = 0.12 mm/yr", r.outputs?.st, 0.12, 1e-12);
  near("[calc] CR = max = 0.16", r.outputs?.cr, 0.16, 1e-12);
  near("[calc] RL = (9.6 − 6.45)/0.16 = 19.6875 년", r.outputs?.rl, 19.6875, 1e-12);
  near("[calc] 용기 주기 = min(RL/2, 10) = 9.84375 년", r.outputs?.interval, 9.84375, 1e-12);
  near("[calc] 7.3.3 MAWP 두께 = 9.6 − 2·0.16·9.84375 = 6.45", r.outputs?.tMawp, 6.45, 1e-12);
  r = runX("remaining_life", { equip: "piping", cap: 5 });
  near("[calc] 배관 등급 상한 5년 → 주기 5", r.outputs?.interval, 5, 1e-12);
  r = runX("remaining_life", { tInit: 30, yLT: 15, tPrev: 10.2, yST: 5, tAct: 9.6, tReq: 6.45 });
  near("[calc] 장기 속도가 크면 장기 속도로 RL", r.outputs?.rl, (9.6 - 6.45) / ((30 - 9.6) / 15), 1e-12);
  check("RL < 4 → 짧은 주기 판정", /4/.test(r.outputs?.verdict || ""), r.outputs?.verdict);
  r = runX("remaining_life", { tAct: 6 });
  check("t_actual < t_required → RL ≤ 0, 주기 0, MAWP 두께 없음", r.outputs?.rl < 0 && r.outputs?.interval === 0 && r.outputs?.tMawp == null, r.outputs?.verdict);
  r = runX("remaining_life", { tInit: 9.6, tPrev: "", yST: "" });
  check("부식 속도 0 → 주기 상한 10년 + 경고", r.outputs?.cr === 0 && r.outputs?.interval === 10 && r.outputs?.rl == null && r.warnings.length === 1);
  r = runX("remaining_life", { tInit: "", tPrev: "" });
  check("두께 쌍 없음 → 계산 오류", Boolean(r.error), r.error);
  r = runX("remaining_life", { yST: "" });
  check("두께·기간 짝이 안 맞으면 그 속도만 빼고 경고", r.outputs?.st == null && r.warnings.length === 1);

  // ── 국부 감육 RSF ── 기본값: D 1000, t_rd 12, FCA 1, t_mm 7, s 200 → t_c 11, D_c 1002
  r = runX("ffs_lta");
  const lam = 1.285 * 200 / Math.sqrt(1002 * 11);
  const mt = Math.sqrt(1 + 0.48 * lam * lam);
  const rt = 6 / 11;
  const rsf = rt / (1 - (1 - rt) / mt);
  near("[calc] R_t = (7 − 1)/11", r.outputs?.rt, rt, 1e-12);
  near("[calc] λ = 1.285 s/√(D t_c) = 2.448", r.outputs?.lambda, lam, 1e-12);
  near("[calc] M_t = √(1 + 0.48λ²) = 1.969", r.outputs?.mt, mt, 1e-12);
  near("[calc] RSF = R_t / [1 − (1 − R_t)/M_t] = 0.709", r.outputs?.rsf, rsf, 1e-12);
  near("[calc] MAWP_r = 1.5 × RSF / 0.9", MPa(r.outputs?.mawpR), 1.5 * rsf / 0.9, 1e-12, "MPa");
  near("[calc] Folias 근사 = B31G 2항 식 √(1 + 0.8 s²/(D t)) (계수 0.48·1.285² = 0.793)", W.calcMiFoliasMt(lam), Math.sqrt(1 + 0.8 * 200 * 200 / (1002 * 11)), 1e-2);
  r = runX("ffs_lta", { tmm: 11 });
  check("얕은 감육(R_t 0.909) → RSF ≥ 0.9, MAWP_r = MAWP", r.outputs?.rsf >= 0.9 && Math.abs(MPa(r.outputs?.mawpR) - 1.5) < 1e-12, `${r.outputs?.rsf}`);
  r = runX("ffs_lta", { mtMode: "user", mt: 1.5 });
  near("[calc] 표 값 M_t 1.5 직접 → RSF", r.outputs?.rsf, rt / (1 - (1 - rt) / 1.5), 1e-12);
  r = runX("ffs_lta", { tmm: 2 });
  check("R_t < 0.2 와 t_mm − FCA < 2.5 mm → 경고 둘", r.warnings.length >= 2, r.warnings.join(" | "));
  r = runX("ffs_lta", { lmsd: 100 });
  check("L_msd < 1.8√(D t_c) → 경고", r.warnings.length === 1);
  r = runX("ffs_lta", { tmm: 13 });
  check("t_mm > t_rd → 계산 오류", Boolean(r.error), r.error);

  // ── SIL PFDavg(IEC 61508-6 B.3.2) ── λ_DU 2e-6/h, T₁ 8760 h
  r = runX("sil_pfd", { mttr: 0 });
  near("[calc] 1oo1 PFDavg = λ_DU·T₁/2 = 8.76e-3", r.outputs?.pfd, 2e-6 * 8760 / 2, 1e-12);
  near("[calc] RRF = 1/PFDavg", r.outputs?.rrf, 1 / (2e-6 * 4380), 1e-12);
  check("1oo1 8.76e-3 → SIL 2, HFT 0", /SIL 2/.test(r.outputs?.sil || "") && r.outputs?.hft === 0, r.outputs?.sil);
  r = runX("sil_pfd");
  near("[calc] 1oo1 MTTR 8 h → λ_DU(T₁/2 + MRT)", r.outputs?.pfd, 2e-6 * (4380 + 8), 1e-12);
  const lt = 0.9 * 2e-6 * 8760;
  r = runX("sil_pfd", { arch: "1oo2", mttr: 0, beta: 0.1 });
  near("[calc] 1oo2 = ((1−β)λT)²/3 + βλT/2 = 9.589e-4", r.outputs?.pfd, lt * lt / 3 + 0.1 * 2e-6 * 8760 / 2, 1e-12);
  check("1oo2 → SIL 3, HFT 1", /SIL 3/.test(r.outputs?.sil || "") && r.outputs?.hft === 1, r.outputs?.sil);
  r = runX("sil_pfd", { arch: "2oo3", mttr: 0, beta: 0.1 });
  near("[calc] 2oo3 = ((1−β)λT)² + βλT/2", r.outputs?.pfd, lt * lt + 0.1 * 2e-6 * 8760 / 2, 1e-12);
  r = runX("sil_pfd", { arch: "2oo2", mttr: 0 });
  near("[calc] 2oo2 = λT = 0.01752 → SIL 1", r.outputs?.pfd, 2e-6 * 8760, 1e-12);
  r = runX("sil_pfd", { lDD: 1e-6, mttr: 8 });
  near("[calc] 1oo1 λ_DD 포함 = λ_DU(T₁/2 + MRT) + λ_DD·MTTR", r.outputs?.pfd, 2e-6 * 4388 + 1e-6 * 8, 1e-12);
  r = runX("sil_pfd", { mttr: 0, ptc: 90, T2: 87600 });
  near("[calc] PTC 90 %, T₂ 10년 → λ(0.9·T₁/2 + 0.1·T₂/2)", r.outputs?.pfd, 2e-6 * (0.9 * 4380 + 0.1 * 43800), 1e-12);
  r = runX("sil_pfd", { lDU: 2e-5 });
  check("λ·T₁ > 0.1 → 단순식 범위 경고", r.warnings.length === 1);
  r = runX("sil_pfd", { lS: 3e-6, lDD: 0 });
  near("[calc] SFF = (λ_S + λ_DD)/(λ_S + λ_DD + λ_DU) = 0.6", r.outputs?.sff, 0.6, 1e-12);
  r = runX("sil_pfd", { ptc: 90, T2: 4000 });
  check("T₂ < T₁ → 계산 오류", Boolean(r.error), r.error);
  check("SIL 띠: 9.9e-5 → 4, 1e-4 → 3, 0.1 → 0", W.calcSilFromPfd(9.9e-5) === 4 && W.calcSilFromPfd(1e-4) === 3 && W.calcSilFromPfd(0.1) === 0);
};
