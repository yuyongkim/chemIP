// 노출기준 비교 · 표 — 줄 = 관할 + 출처, 열 = TWA·STEL·C·IDLH·표시·기준일. 값 모양은 oel_helpers.jsx(oelCellValues).
// 좁은 화면에서는 표만 옆으로 밀린다(.pd-oel-wrap). 표 규칙(디자인 표준 4.6): 머리 행 붙임(.pd-table-scroll), 값 열 오른쪽·tabular-nums(.num).
// 단위는 칸마다 둔다 — 원문 단위 보기에서는 한 열에 ppm·mg/m³ 이 섞이고, 바꿔 보기에서도 바꿀 수 없는 값은 원문 단위로 남는다.
// 관할·출처 열은 줄 이름이라 첫 열에 둔다(출처 꼬리표 열이 아니다).

function OelTable({ groups, sources, mode, mw, vapour }) {
  const L = OEL_LABELS;
  return (
    <div className="pd-oel-wrap pd-table-scroll">
      <table className="pat-table pd-oel-table">
        <thead>
          <tr>
            <th>{L.cols.source}</th>
            {OEL_KINDS.map(k => <th key={k} className="num" title={L.kindHints[k]}>{L.cols[k]}</th>)}
            <th>{L.cols.note}</th>
            <th>{L.cols.asOf}</th>
          </tr>
        </thead>
        <tbody>
          {groups.map(g => (
            <tr key={g.key}>
              <td><OelSourceBadge j={g.j} src={g.src} source={sources[g.src]} /></td>
              {OEL_KINDS.map(k => <OelCell key={k} values={oelCellValues(g.cells[k], mode, mw, vapour)} />)}
              <td className="muted pd-oel-note-col">{g.notes.map(n => oelNoteText(n, L.noteTerms)).join(" · ") || L.empty}</td>
              <td className="mono muted pd-oel-date">{g.asOf || L.asOfNone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

Object.assign(window, { OelTable });
