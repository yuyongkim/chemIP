// 특허 매핑 · 기록 표(번호·명칭·관할·연도·원문 링크만 — 초록·발췌는 보이지 않는다). 행: pmRecordRows. 문구: PATENT_MAPPING_LABELS.
// 표(디자인 표준 4.6): 머리 행 붙임(.pd-table-scroll), 빈 칸 "—"(pdCell). 50건씩 쪽 나누기(PmPager)가 있어 "나머지 N개 보기" 접기는 쓰지 않는다.

function PmRecordTable({ rows }) {
  const L = PATENT_MAPPING_LABELS;
  return (
    <div className="pd-table-scroll">
      <table className="pat-table pd-pm-table">
        <thead><tr>{L.cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>
                {r.link
                  ? <a className="pid" href={r.link} target="_blank" rel="noopener noreferrer" title={L.open}>{r.id} ↗</a>
                  : <span className="pid">{r.id}</span>}
              </td>
              <td className="title-cell"><b>{pdCell(r.title)}</b></td>
              <td className="mono pd-td-sm" title={pmJurisdictionName(r.jur)}>{pdCell(r.jur)}</td>
              <td className="mono">{pdCell(r.year)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

Object.assign(window, { PmRecordTable });
