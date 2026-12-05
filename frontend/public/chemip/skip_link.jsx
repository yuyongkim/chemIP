// "본문으로 건너뛰기" — 문서 맨 앞 링크, 키보드 초점을 받을 때만 보인다(디자인 표준 2.2-6·4.13). 스타일: nav.css .skip-link
// index.html 의 <base href="/chemip/"> 때문에 href="#main" 만으로는 base 주소로 이동하므로, 누르면 본문(id=targetId)으로 초점만 옮긴다.

function SkipLink({ targetId }) {
  const go = (e) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    e.preventDefault();
    el.focus();
  };
  return <a className="skip-link" href={`#${targetId}`} onClick={go}>{NAV_LABELS.skip}</a>;
}

Object.assign(window, { SkipLink });
