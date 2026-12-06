// 최상위 화면 "공학 계산기" 셸 — 고른 계산기(주소 ?calc= 또는 첫 계산기)와 목록·본문 배치만. 문구: CALC_LABELS.
// 주소로 받은 값은 주소가 가리킨 계산기에만 채운다(calc_link.jsx). 스타일: calc.css(.calc-*).
// 위쪽 "안전 도구" 바로가기 줄은 두지 않는다(디자인 표준 5.7 — 메뉴 "도구·질문"이 대신함). 도구 화면끼리의 줄(SafetyToolsNav)은 각 도구 화면에 남아 있다.

function CalcView() {
  const L = CALC_LABELS;
  const [link] = useState(() => calcReadLink(window.location.search));
  const [key, setKey] = useState(() => (calcFind(link?.calc) || CALC_REGISTRY[0]).key);
  const def = calcFind(key);
  const prefill = link && link.calc === key ? link.values : null;
  return (
    <div className="calc-view">
      <h1 className="calc-title">{L.title}{L.titleSub && <> <span className="title-en">{L.titleSub}</span></>}</h1>
      <p className="calc-lede">{L.lede}</p>
      <div className="calc-layout">
        <CalcNav current={key} onPick={setKey} />
        <CalcForm key={key} def={def} prefill={prefill} from={prefill ? link.name : ""} />
      </div>
    </div>
  );
}

Object.assign(window, { CalcView });
