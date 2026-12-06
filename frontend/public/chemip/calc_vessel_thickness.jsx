// 계산기: 압력용기 동체·경판 두께와 MAWP — ASME VIII Div. 1 UG-27(원통 동체)·UG-32(성형 경판)·UG-99(b)(수압 시험).
// 순수 식은 calc_wall_math.jsx(calcMi*), 공용 주의는 calc_integrity_common.jsx.

// 경판 식의 크기 인자(부식 후): 2:1 타원은 안지름, 반구는 안반지름, 접시형은 크라운 반지름
function calcVtHeadSize(kind, Dc, Lc) {
  if (kind === "ellipsoidal") return Dc;
  if (kind === "hemispherical") return Dc / 2;
  return Lc;
}

const CALC_VT_THIN_PSE_MAX = 0.385;   // UG-27(c)(1) 얇은 벽 식 범위: P ≤ 0.385SE, t ≤ R/2

// UG-27 얇은 벽 식 범위 밖인가 — v: 기준 단위 입력, tCirc: 원주 응력 두께. 경고와 배지 색이 함께 쓴다.
function calcVtThick(v, tCirc) {
  return v.P > CALC_VT_THIN_PSE_MAX * v.S * v.E || tCirc > (v.D / 2 + v.CA) / 2;
}

// 공칭 두께가 필요 두께보다 얇은 부분(동체·경판) — v: 입력, o: tShell·tHead 가 든 출력. 판정 글자와 배지 색이 함께 쓴다.
function calcVtShortParts(v, o) {
  const short = [];
  if (v.tn != null && v.tn < o.tShell) short.push(tr("동체", "shell"));
  if (v.head !== "none" && v.thn != null && v.thn < o.tHead) short.push(tr("경판", "head"));
  return short;
}

// 판정 배지 색(calc_verdict.jsx) — compute 의 판정과 같은 기준: 공칭 두께 부족 또는 MAWP < 설계 압력 위험, 그 밖 충족.
// 얇은 벽 식 범위 밖이면(부록 1-2 로 확인) 충족으로 칠하지 않는다. 공칭 두께가 없으면(MAWP 없음) 판정 없음.
function calcVtTone(o, v) {
  if (o.mawp == null || v.P == null) return null;
  if (calcVtShortParts(v, o).length || o.mawp < v.P) return "hazard";
  return o.tCirc != null && calcVtThick(v, o.tCirc) ? null : "safe";
}

const CALC_DEF_VESSEL_THICKNESS = {
  key: "vessel_thickness",
  group: "integrity",
  title: tr("압력용기 두께·MAWP (ASME VIII-1 UG-27)", "Pressure vessel thickness & MAWP (ASME VIII-1 UG-27)"),
  summary: tr("내압 원통 동체와 성형 경판의 필요 두께(부식 여유 포함), 공칭 두께에서의 최고허용사용압력(MAWP), UG-99(b) 수압 시험 압력을 구합니다.",
    "Calculates the required thickness of a cylindrical shell and formed head under internal pressure (including corrosion allowance), the MAWP at a given nominal thickness, and the UG-99(b) hydrostatic test pressure."),
  inputs: [
    { key: "P", label: tr("설계 압력 P (게이지)", "Design pressure P (gauge)"), term: "design_pressure", dim: "pressure", unit: "Pa", show: "MPa", default: 1, positive: true,
      hint: tr("정수두(액주 압력)는 따로 더하십시오", "Add liquid static head separately") },
    { key: "D", label: tr("동체 안지름 D (부식 전)", "Shell inside diameter D (uncorroded)"), dim: "length", unit: "m", show: "mm", default: 1500, positive: true },
    { key: "S", label: tr("설계 온도 허용 응력 S", "Allowable stress S at design temperature"), term: "allowable_stress", dim: "pressure", unit: "Pa", show: "MPa", default: 138, positive: true,
      hint: tr("ASME II Part D 에서 재료·온도에 맞는 값", "From ASME II Part D for your material and temperature") },
    { key: "E", label: tr("이음 효율 E (길이 방향 이음 → 원주 응력)", "Joint efficiency E (longitudinal joints → circumferential stress)"), term: "joint_efficiency", unit: "—", default: 0.85, positive: true, max: 1,
      hint: tr("UW-12 표에서 이음 형식·방사선 검사 정도로 고름", "From UW-12 by joint type and extent of radiography") },
    { key: "Ec", label: tr("이음 효율 E (원주 이음 → 길이 방향 응력)", "Joint efficiency E (circumferential joints → longitudinal stress)"), term: "joint_efficiency", unit: "—", default: 0.85, positive: true, max: 1 },
    { key: "CA", label: tr("부식 여유 CA", "Corrosion allowance CA"), term: "corrosion_allowance", dim: "length", unit: "m", show: "mm", default: 3, min: 0 },
    { key: "head", type: "choice", label: tr("경판", "Head"), term: "vessel_head", default: "ellipsoidal", select: true,
      options: [
        { v: "none", label: tr("동체만", "Shell only") },
        { v: "ellipsoidal", label: tr("2:1 반타원 경판", "2:1 semi-ellipsoidal head") },
        { v: "hemispherical", label: tr("반구 경판", "Hemispherical head") },
        { v: "torispherical", label: tr("접시형 경판 (너클 6 %)", "Torispherical head (6 % knuckle)") },
      ] },
    { key: "Eh", label: tr("경판 이음 효율 E", "Head joint efficiency E"), term: "joint_efficiency", unit: "—", default: 1, positive: true, max: 1, when: c => c.head !== "none",
      hint: tr("이음 없는 경판은 1", "1 for a seamless head") },
    { key: "L", label: tr("크라운 안반지름 L (부식 전)", "Inside crown radius L (uncorroded)"), dim: "length", unit: "m", show: "mm", default: 1500, positive: true, when: c => c.head === "torispherical",
      hint: tr("너클 반지름이 L 의 6 % 인 접시형(UG-32(e))", "Torispherical head with knuckle radius 6 % of L (UG-32(e))") },
    { key: "tn", label: tr("동체 공칭 두께 (선택)", "Shell nominal thickness (optional)"), dim: "length", unit: "m", show: "mm", default: 12, optional: true, positive: true },
    { key: "thn", label: tr("경판 공칭 두께 (선택)", "Head nominal thickness (optional)"), dim: "length", unit: "m", show: "mm", default: 12, optional: true, positive: true, when: c => c.head !== "none" },
    { key: "ST", label: tr("시험 온도 허용 응력 S_T", "Allowable stress S_T at test temperature"), term: "allowable_stress", dim: "pressure", unit: "Pa", show: "MPa", default: 138, positive: true },
  ],
  outputs: [
    { key: "tCirc", label: tr("원주 응력 두께 t₁ = PR/(SE − 0.6P)", "Circumferential-stress thickness t₁ = PR/(SE − 0.6P)"), term: "required_thickness", dim: "length", unit: "m", show: "mm" },
    { key: "tLong", label: tr("길이 방향 응력 두께 t₂ = PR/(2SE + 0.4P)", "Longitudinal-stress thickness t₂ = PR/(2SE + 0.4P)"), term: "required_thickness", dim: "length", unit: "m", show: "mm" },
    { key: "tShell", label: tr("동체 필요 두께 max(t₁, t₂) + CA", "Required shell thickness max(t₁, t₂) + CA"), term: "required_thickness", dim: "length", unit: "m", show: "mm" },
    { key: "tHead", label: tr("경판 필요 두께 + CA", "Required head thickness + CA"), term: "required_thickness", dim: "length", unit: "m", show: "mm" },
    { key: "mawpShell", label: tr("동체 MAWP (부식 후)", "Shell MAWP (corroded)"), term: "mawp", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "mawpHead", label: tr("경판 MAWP (부식 후)", "Head MAWP (corroded)"), term: "mawp", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "mawp", label: tr("용기 MAWP (작은 값)", "Vessel MAWP (lower value)"), term: "mawp", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "governs", label: tr("MAWP 를 정하는 부분", "Part governing MAWP"), type: "text" },
    { key: "PT", label: tr("수압 시험 압력 P_T (UG-99(b))", "Hydrostatic test pressure P_T (UG-99(b))"), term: "hydrotest", dim: "pressure", unit: "Pa", show: "MPa" },
    { key: "verdict", label: tr("판정", "Assessment"), type: "text", tone: calcVtTone },
  ],
  compute(v) {
    const R = v.D / 2 + v.CA;                 // 부식 후 안반지름
    if (v.S * v.E - 0.6 * v.P <= 0) return { error: tr("SE − 0.6P 가 0 이하입니다. 압력이 이 식의 범위를 넘습니다(부록 1-2 두꺼운 벽 식).",
      "SE − 0.6P is zero or negative. The pressure is beyond this formula's range (Appendix 1-2 thick-wall formulas).") };
    const warnings = [];
    const tCirc = calcMiShellCirc(v.P, R, v.S, v.E);
    const tLong = calcMiShellLong(v.P, R, v.S, v.Ec);
    if (calcVtThick(v, tCirc)) warnings.push(tr("P > 0.385SE 또는 t > R/2 입니다. UG-27 얇은 벽 식의 범위 밖이므로 부록 1-2 식으로 확인하십시오.",
      "P > 0.385SE or t > R/2. This is outside the UG-27 thin-wall range; check with the Appendix 1-2 formulas."));
    const out = { tCirc, tLong, tShell: Math.max(tCirc, tLong) + v.CA, warnings };

    const hasHead = v.head !== "none";
    const size = hasHead ? calcVtHeadSize(v.head, v.D + 2 * v.CA, (v.L || 0) + v.CA) : 0;
    if (hasHead) {
      const th = calcMiHeadThickness(v.head, v.P, v.S, v.Eh, size);
      if (!(th > 0)) return { error: tr("경판 식의 분모가 0 이하입니다. 압력이 경판 식의 범위를 넘습니다.", "The head formula denominator is zero or negative. The pressure is beyond the head formula's range.") };
      out.tHead = th + v.CA;
    }

    // MAWP: 공칭 두께 − CA, 부식 후 치수
    const parts = [];
    if (v.tn != null) {
      const t = v.tn - v.CA;
      if (t <= 0) return { error: tr("동체 공칭 두께가 부식 여유 이하입니다.", "Shell nominal thickness is not greater than the corrosion allowance.") };
      out.mawpShell = Math.min(calcMiShellMawpCirc(t, R, v.S, v.E), calcMiShellMawpLong(t, R, v.S, v.Ec));
      parts.push([out.mawpShell, tr("동체", "Shell")]);
    }
    if (hasHead && v.thn != null) {
      const t = v.thn - v.CA;
      if (t <= 0) return { error: tr("경판 공칭 두께가 부식 여유 이하입니다.", "Head nominal thickness is not greater than the corrosion allowance.") };
      out.mawpHead = calcMiHeadMawp(v.head, t, v.S, v.Eh, size);
      parts.push([out.mawpHead, tr("경판", "Head")]);
    }
    if (parts.length) {
      const low = parts.reduce((a, b) => (b[0] < a[0] ? b : a));
      out.mawp = low[0];
      out.governs = low[1];
    }
    const base = out.mawp != null ? out.mawp : v.P;
    out.PT = calcMiVesselHydrotest(base, v.ST, v.S);
    if (out.mawp == null) warnings.push(tr("공칭 두께가 없어 설계 압력으로 수압 시험 압력을 구했습니다(UG-99(b)는 MAWP 기준).",
      "No nominal thickness given, so the test pressure uses the design pressure (UG-99(b) is based on MAWP)."));

    const short = calcVtShortParts(v, out);
    if (out.mawp != null) {
      out.verdict = short.length || out.mawp < v.P
        ? tr(`공칭 두께 부족(${short.join(", ") || "MAWP < P"})`, `Nominal thickness insufficient (${short.join(", ") || "MAWP < P"})`)
        : tr("공칭 두께 ≥ 필요 두께, MAWP ≥ 설계 압력", "Nominal ≥ required thickness, MAWP ≥ design pressure");
    }
    return out;
  },
  formula: [
    tr("UG-27(c)(1) 원주 응력: t = PR / (SE − 0.6P),  MAWP = SEt / (R + 0.6t)", "UG-27(c)(1) circumferential stress: t = PR / (SE − 0.6P),  MAWP = SEt / (R + 0.6t)"),
    tr("UG-27(c)(2) 길이 방향 응력: t = PR / (2SE + 0.4P),  MAWP = 2SEt / (R − 0.4t)", "UG-27(c)(2) longitudinal stress: t = PR / (2SE + 0.4P),  MAWP = 2SEt / (R − 0.4t)"),
    tr("UG-32 경판: 2:1 타원 t = PD/(2SE − 0.2P),  반구 t = PR/(2SE − 0.2P),  접시형 t = 0.885PL/(SE − 0.1P)",
      "UG-32 heads: 2:1 ellipsoidal t = PD/(2SE − 0.2P),  hemispherical t = PR/(2SE − 0.2P),  torispherical t = 0.885PL/(SE − 0.1P)"),
    tr("부식 후 치수: R = D/2 + CA, t = t_n − CA.  필요 두께 = 식의 t + CA", "Corroded dimensions: R = D/2 + CA, t = t_n − CA.  Required thickness = formula t + CA"),
    tr("UG-99(b): P_T = 1.3 × MAWP × (S_T / S)", "UG-99(b): P_T = 1.3 × MAWP × (S_T / S)"),
  ],
  notes: [
    CALC_MI_NOTES.screening,
    CALC_MI_NOTES.userValues,
    tr("UG-27 식은 P ≤ 0.385SE·t ≤ R/2(원주), P ≤ 1.25SE(길이 방향)에서 씁니다. 판재 제작 공차(UG-16), 외압(UG-28), 노즐 보강(UG-37), 바람·지진 하중은 따로 봅니다.",
      "The UG-27 formulas apply for P ≤ 0.385SE and t ≤ R/2 (circumferential) and P ≤ 1.25SE (longitudinal). Plate undertolerance (UG-16), external pressure (UG-28), nozzle reinforcement (UG-37) and wind or seismic loads are checked separately."),
    tr("1999년 추록 이전에 만든 용기는 UG-99 계수가 1.5 였습니다(API 510 5.8.3.1). 정수두는 시험 압력에 따로 더합니다.",
      "Vessels built before the 1999 Addenda used a UG-99 factor of 1.5 (API 510 5.8.3.1). Add static head to the test pressure separately."),
    CALC_MI_NOTES.edition,
  ],
  reference: [
    tr("ASME BPVC Section VIII Division 1 — UG-27(c)(1)·(c)(2) 원통 동체, UG-32(d)·(e)·(f) 성형 경판, UG-99(b) 수압 시험, UW-12 이음 효율",
      "ASME BPVC Section VIII Division 1 — UG-27(c)(1) and (c)(2) cylindrical shells, UG-32(d), (e), (f) formed heads, UG-99(b) hydrostatic test, UW-12 joint efficiency"),
    tr("ASME BPVC Section II Part D — 허용 응력 표(값은 사용자가 넣음)", "ASME BPVC Section II Part D — allowable stress tables (values entered by the user)"),
    tr("API 510, Pressure Vessel Inspection Code, 10판(2014) — 5.8.3.1 수압 시험 계수(1999년 추록 전후)", "API 510, Pressure Vessel Inspection Code, 10th ed. (2014) — 5.8.3.1 hydrostatic test factor (before and after the 1999 Addenda)"),
  ],
  keywords: ["MAWP", "UG-27", "UG-32", "UG-99", "ASME VIII", "PR/(SE-0.6P)"],
};

Object.assign(window, { CALC_DEF_VESSEL_THICKNESS, calcVtHeadSize, calcVtThick, calcVtShortParts, calcVtTone });
