// 용어사전 안 링크 하나 — href 는 그 상태의 딥링크(glossaryStateHref)라 새 탭·주소 복사가 되고,
// 보통 누르기(수정키 없는 왼쪽 단추·Enter)는 새로 읽지 않고 화면 안에서 바꾼다(go, glossary_view.jsx).
// 속성은 이름을 적어 넘긴다({...rest} 를 쓰면 번들에 Babel 도우미 _extends 가 파일마다 생겨 이름이 겹친다).

function GlossaryNavLink({ to, go, className, id, label, current, children }) {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to);
  };
  return (
    <a href={glossaryStateHref(to)} className={className} id={id} aria-label={label} aria-current={current ? "true" : undefined}
      onClick={onClick}>{children}</a>
  );
}

Object.assign(window, { GlossaryNavLink });
