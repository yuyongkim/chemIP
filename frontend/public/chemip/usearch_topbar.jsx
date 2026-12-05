// 머리글의 통합 검색칸(site_header.jsx, 넓은 화면 >960px) — 넓은 입력칸, "/" 키로 초점(입력 중이 아닐 때). Enter → 통합 검색 화면.
// 좁은 화면은 머리글의 돋보기 단추가 통합 검색 화면을 연다(이 칸은 nav.css 가 숨긴다).
// 통합 검색 화면에서는 그리지 않는다(화면 안에 큰 검색창이 있다). 스타일: nav.css .site-hd .us-top*

// "/" 단축키를 가로채지 않을 곳: 글을 쓰는 칸
function usTopIsTyping(el) {
  if (!el) return false;
  const tag = (el.tagName || "").toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
}

function TopbarSearch({ view, setView }) {
  const L = USEARCH_LABELS.topbar;
  const [q, setQ] = useState("");
  const inputRef = useRef(null);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || usTopIsTyping(e.target)) return;
      if (!inputRef.current || !inputRef.current.offsetParent) return; // 숨겨진 칸(좁은 화면)
      e.preventDefault();
      inputRef.current.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  if (view === USEARCH_VIEW) return null;
  const submit = (e) => { e.preventDefault(); usearchOpen(q, setView); setQ(""); };
  return (
    <form className="us-top" onSubmit={submit} role="search" aria-label={L.aria}>
      <Icon name="search" size={16} className="us-top-icon" />
      <input ref={inputRef} className="us-top-input" type="search" value={q} onChange={e => setQ(e.target.value)}
        placeholder={L.placeholder} aria-label={L.aria} aria-keyshortcuts="/" enterKeyHint="search" />
      <kbd className="us-top-kbd" aria-hidden="true">/</kbd>
    </form>
  );
}

Object.assign(window, { TopbarSearch });
