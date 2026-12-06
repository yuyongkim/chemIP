// 계산기: 안전계장기능 PFDavg·SIL — IEC 61508-6:2010 부록 B.3.2 단순식(저요구 모드), 구조 1oo1·1oo2·2oo2·2oo3.
// 순수 식은 calc_sil_math.jsx(calcSilPfdavg·calcSilFromPfd·calcSilSff), 공용 주의는 calc_integrity_common.jsx.

const CALC_DEF_SIL_PFD = {
  key: "sil_pfd",
  group: "integrity",
  title: tr("SIL 검증 PFDavg (IEC 61508-6)", "SIL verification PFDavg (IEC 61508-6)"),
  summary: tr("안전계장 하위 시스템의 고장률·보증 시험 주기·공통원인 계수로 저요구 모드 평균 요구 시 고장확률(PFDavg)을 구하고, SIL 띠·위험감소계수(RRF)·HFT·SFF 를 냅니다.",
    "Calculates the low-demand average probability of failure on demand (PFDavg) of a safety instrumented subsystem from failure rates, proof test interval and common cause factors, and gives the SIL band, risk reduction factor (RRF), HFT and SFF."),
  inputs: [
    { key: "arch", type: "choice", label: tr("구조 (MooN)", "Architecture (MooN)"), term: "hft", default: "1oo1",
      options: [{ v: "1oo1", label: "1oo1" }, { v: "1oo2", label: "1oo2" }, { v: "2oo2", label: "2oo2" }, { v: "2oo3", label: "2oo3" }] },
    { key: "lDU", label: tr("위험 미검출 고장률 λ_DU (채널당)", "Dangerous undetected failure rate λ_DU (per channel)"), term: "failure_rate", unit: "1/h", default: 2e-6, positive: true },
    { key: "lDD", label: tr("위험 검출 고장률 λ_DD (채널당)", "Dangerous detected failure rate λ_DD (per channel)"), term: "failure_rate", unit: "1/h", default: 0, min: 0 },
    { key: "beta", label: tr("공통원인 계수 β (미검출)", "Common cause factor β (undetected)"), term: "beta_factor", unit: "—", default: 0.1, min: 0, max: 1,
      when: c => CALC_SIL_ARCH[c.arch].ccf, hint: tr("IEC 61508-6 부록 D 점수표로 정함(보통 0.01–0.1)", "From the IEC 61508-6 Annex D scoring (typically 0.01–0.1)") },
    { key: "betaD", label: tr("공통원인 계수 β_D (검출)", "Common cause factor β_D (detected)"), term: "beta_factor", unit: "—", default: 0.05, min: 0, max: 1,
      when: c => CALC_SIL_ARCH[c.arch].ccf },
    { key: "T1", label: tr("보증 시험 주기 T₁", "Proof test interval T₁"), term: "proof_test_interval", unit: "h", default: 8760, positive: true,
      hint: tr("1년 = 8 760 h", "1 year = 8,760 h") },
    { key: "mttr", label: tr("평균 수리 시간 MTTR (= MRT)", "Mean time to restoration MTTR (= MRT)"), term: "mttr", unit: "h", default: 8, min: 0 },
    { key: "ptc", label: tr("보증 시험 적용률 PTC", "Proof test coverage PTC"), term: "proof_test_coverage", unit: "%", default: 100, min: 0, max: 100 },
    { key: "T2", label: tr("임무 시간 T₂ (PTC < 100 % 일 때)", "Mission time T₂ (when PTC < 100 %)"), term: "proof_test_coverage", unit: "h", default: 87600, optional: true, positive: true,
      hint: tr("시험이 못 찾는 고장이 남는 시간(새것으로 되돌릴 때까지)", "How long failures the test misses stay (until restored to as-new)") },
    { key: "lS", label: tr("안전 고장률 λ_S (선택, SFF 용)", "Safe failure rate λ_S (optional, for SFF)"), term: "sff", unit: "1/h", default: 3e-6, optional: true, min: 0 },
  ],
  outputs: [
    { key: "pfd", label: "PFDavg", term: "pfd", unit: "—", digits: 4 },
    { key: "sil", label: tr("달성 SIL 띠 (PFDavg 기준)", "SIL band achieved (by PFDavg)"), term: "sil", type: "text" },
    { key: "rrf", label: tr("위험감소계수 RRF = 1/PFDavg", "Risk reduction factor RRF = 1/PFDavg"), term: "pfd", unit: "—", digits: 4 },
    { key: "tCE", label: tr("채널 등가 정지 시간 t_CE", "Channel equivalent downtime t_CE"), unit: "h" },
    { key: "tGE", label: tr("그룹 등가 정지 시간 t_GE", "Group equivalent downtime t_GE"), unit: "h" },
    { key: "hft", label: tr("하드웨어 고장 허용 HFT = N − M", "Hardware fault tolerance HFT = N − M"), term: "hft", unit: "—", digits: 1 },
    { key: "sff", label: tr("안전 고장 비율 SFF", "Safe failure fraction SFF"), term: "sff", unit: "—", digits: 4 },
  ],
  compute(v) {
    const ptc = v.ptc / 100;
    if (ptc < 1 && v.T2 != null && v.T2 < v.T1) return { error: tr("임무 시간 T₂ 는 보증 시험 주기 T₁ 보다 짧을 수 없습니다.", "Mission time T₂ cannot be shorter than the proof test interval T₁.") };
    const a = CALC_SIL_ARCH[v.arch];
    const r = calcSilPfdavg({ arch: v.arch, lDU: v.lDU, lDD: v.lDD, beta: a.ccf ? v.beta : 0, betaD: a.ccf ? v.betaD : 0,
      T1: v.T1, T2: ptc < 1 ? v.T2 : null, mttr: v.mttr, ptc });
    const warnings = [];
    if ((v.lDU + v.lDD) * v.T1 > CALC_SIL_LAMBDA_T_MAX) warnings.push(tr("λ_D·T₁ > 0.1 — 단순식의 적용 범위를 넘습니다. Markov·고장수목 등으로 다시 계산하십시오.",
      "λ_D·T₁ > 0.1 — beyond the range of the simplified equations. Recalculate with Markov models or fault trees."));
    if (ptc < 1 && v.T2 == null) warnings.push(tr("PTC < 100 % 인데 T₂ 가 없어 T₂ = T₁ 로 계산했습니다.", "PTC < 100 % but no T₂ was given, so T₂ = T₁ was used."));
    const sil = calcSilFromPfd(r.pfd);
    const out = {
      pfd: r.pfd, rrf: r.pfd > 0 ? 1 / r.pfd : undefined, tCE: r.tCE, tGE: a.ccf ? r.tGE : undefined, hft: a.hft, warnings,
      sil: sil ? tr(`SIL ${sil}${r.pfd < CALC_SIL_PFD_LIMIT[4] ? " (SIL 4 띠 아래)" : ""}`, `SIL ${sil}${r.pfd < CALC_SIL_PFD_LIMIT[4] ? " (below the SIL 4 band)" : ""}`)
        : tr("SIL 1 미만 (PFDavg ≥ 0.1)", "Below SIL 1 (PFDavg ≥ 0.1)"),
    };
    if (v.lS != null) out.sff = calcSilSff(v.lS, v.lDD, v.lDU);
    return out;
  },
  formula: [
    tr("t_CE = (λ_DU/λ_D)(T₁/2 + MRT) + (λ_DD/λ_D) MTTR,  t_GE = (λ_DU/λ_D)(T₁/3 + MRT) + (λ_DD/λ_D) MTTR",
      "t_CE = (λ_DU/λ_D)(T₁/2 + MRT) + (λ_DD/λ_D) MTTR,  t_GE = (λ_DU/λ_D)(T₁/3 + MRT) + (λ_DD/λ_D) MTTR"),
    tr("1oo1: PFDavg = λ_D t_CE  (λ_DD = 0, MTTR = 0 이면 λ_DU T₁/2),  2oo2: 2 λ_D t_CE", "1oo1: PFDavg = λ_D t_CE  (λ_DU T₁/2 when λ_DD = 0 and MTTR = 0),  2oo2: 2 λ_D t_CE"),
    "1oo2: PFDavg = 2 [(1−β_D)λ_DD + (1−β)λ_DU]² t_CE t_GE + β_D λ_DD MTTR + β λ_DU (T₁/2 + MRT)",
    "2oo3: PFDavg = 6 [(1−β_D)λ_DD + (1−β)λ_DU]² t_CE t_GE + β_D λ_DD MTTR + β λ_DU (T₁/2 + MRT)",
    tr("PTC < 1: 각 T₁/n 항을 PTC·T₁/n + (1 − PTC)·T₂/n 으로 바꿈", "PTC < 1: each T₁/n term becomes PTC·T₁/n + (1 − PTC)·T₂/n"),
    tr("SIL(저요구): 1 = 10⁻²–10⁻¹, 2 = 10⁻³–10⁻², 3 = 10⁻⁴–10⁻³, 4 = 10⁻⁵–10⁻⁴;  SFF = (λ_S + λ_DD)/(λ_S + λ_DD + λ_DU)",
      "SIL (low demand): 1 = 10⁻²–10⁻¹, 2 = 10⁻³–10⁻², 3 = 10⁻⁴–10⁻³, 4 = 10⁻⁵–10⁻⁴;  SFF = (λ_S + λ_DD)/(λ_S + λ_DD + λ_DU)"),
  ],
  notes: [
    CALC_MI_NOTES.screening,
    tr("한 하위 시스템(센서·로직·최종 요소 가운데 하나)의 값입니다. 안전계장기능 전체 PFDavg 는 하위 시스템 값의 합입니다. 고장률은 채널 하나의 값이며 MRT = MTTR 로 둡니다.",
      "This is one subsystem (sensor, logic solver or final element). The SIF PFDavg is the sum of its subsystems. Failure rates are per channel, and MRT is taken equal to MTTR."),
    tr("SIL 은 PFDavg 만으로 정해지지 않습니다. 구조 제약(HFT·SFF, IEC 61508-2 Route 1H/2H, IEC 61511-1 11.4)과 체계적 능력도 만족해야 합니다. 이 계산기는 구조 제약 표를 판정하지 않습니다.",
      "SIL is not set by PFDavg alone: architectural constraints (HFT and SFF, IEC 61508-2 Route 1H/2H, IEC 61511-1 11.4) and systematic capability must also be met. This calculator does not apply the architectural constraint tables."),
    tr("고요구·연속 모드(PFH)는 다루지 않습니다.", "High-demand and continuous modes (PFH) are not covered."),
  ],
  reference: [
    tr("IEC 61508-6:2010 부록 B.3.2 — 저요구 모드 PFDavg 단순식(1oo1·1oo2·2oo2·2oo3), B.3.2.5 보증 시험 적용률",
      "IEC 61508-6:2010 Annex B.3.2 — simplified low-demand PFDavg equations (1oo1, 1oo2, 2oo2, 2oo3), B.3.2.5 proof test coverage"),
    tr("IEC 61508-1:2010 표 2, IEC 61511-1:2016 표 4 — 저요구 모드 SIL 과 PFDavg 범위", "IEC 61508-1:2010 Table 2, IEC 61511-1:2016 Table 4 — low-demand SIL and PFDavg ranges"),
    tr("IEC 61508-6:2010 부록 D — 공통원인 계수 β 정하기", "IEC 61508-6:2010 Annex D — determining the common cause factor β"),
  ],
  keywords: ["SIL", "PFDavg", "RRF", "1oo2", "2oo3", "IEC 61508", "IEC 61511", "HFT", "SFF"],
};

Object.assign(window, { CALC_DEF_SIL_PFD });
