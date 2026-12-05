// 설비 건전성·안전계장 묶음(integrity) 공용 문구 — 여러 정의 파일이 같은 주의를 쓴다(한 곳에서만 정의).

const CALC_MI_NOTES = {
  screening: tr("공학적 선별(스크리닝)용입니다. 설계 코드 검토·법정 검사·FFS 평가를 대신하지 않습니다. 최종 판단은 현행판 코드 원문과 자격 있는 검사원·설계자가 합니다.",
    "Engineering screening only — not a design code check, statutory inspection or fitness-for-service assessment. Final decisions rest on the current code edition and a qualified inspector or designer."),
  userValues: tr("허용 응력·용접 이음 효율·Y 계수 같은 코드 표 값은 싣지 않았습니다. 재료·온도·이음 형식에 맞는 값을 현행판에서 읽어 넣으십시오.",
    "Code table values such as allowable stress, joint efficiency and the Y coefficient are not built in. Enter the values for your material, temperature and joint type from the current edition."),
  edition: tr("조항 번호와 계수는 판마다 바뀔 수 있습니다. 쓰는 판을 확인하십시오.",
    "Clause numbers and factors can change between editions. Check the edition you work to."),
};

Object.assign(window, { CALC_MI_NOTES });
