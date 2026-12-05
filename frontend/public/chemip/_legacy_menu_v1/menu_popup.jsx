// 펼침 메뉴 공용 훅 — 단추 아래에 화면 기준(fixed) 위치로 목록을 띄운다(가로로 밀리는 모바일 메뉴 줄 안에서도 잘리지 않게).
// 열기: 단추. 닫기: Esc(단추로 초점 복귀)·바깥 누르기·Tab·창 크기 바뀜·단추가 화면 밖으로 나감. 위/아래·Home/End 로 항목 이동.
// 스크롤(페이지·가로 메뉴 줄)은 닫지 않고 단추를 따라 자리를 다시 잡는다 — 스크롤 이벤트는 한 박자 늦게 와서, 닫으면
// 메뉴 줄을 밀다가 누른 단추의 목록이 열리자마자 닫혔다.
// 쓰는 곳: topbar_menu_group.jsx. (family_menu.jsx 도 같은 동작을 따로 들고 있다 — 세 번째가 생기면 이 훅으로 합친다.)

const MENU_POPUP_GAP = 6;     // 단추와 목록 사이(px)
const MENU_POPUP_EDGE = 8;    // 화면 가장자리 여백(px)

function menuPopupItems(root) {
  return root ? [...root.querySelectorAll('[role="menuitem"]')] : [];
}

// 단추 위치 → 목록 자리 { top, left }(오른쪽 끝을 넘지 않게). 단추가 화면 밖이면 null.
function menuPopupPlace(btn, list) {
  const r = btn.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth) return null;
  const w = list ? list.offsetWidth : 0;
  const left = Math.max(MENU_POPUP_EDGE, Math.min(r.left, window.innerWidth - w - MENU_POPUP_EDGE));
  return { top: Math.round(r.bottom + MENU_POPUP_GAP), left: Math.round(left) };
}

function useMenuPopup() {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);

  React.useLayoutEffect(() => {
    if (!open || !btnRef.current) return;
    setPos(menuPopupPlace(btnRef.current, listRef.current));
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) close(); };
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      close();
      if (btnRef.current) btnRef.current.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    const onScroll = () => {
      if (!btnRef.current) return;
      const next = menuPopupPlace(btnRef.current, listRef.current);
      if (next) setPos(next); else close();
    };
    window.addEventListener("resize", close);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  // 자리를 잡아 보이게 된 뒤 한 번만 첫 항목으로 초점(숨긴 동안에는 초점이 가지 않고, 스크롤로 자리만 옮길 때는 그대로)
  const focusedRef = useRef(false);
  useEffect(() => {
    if (!open) { focusedRef.current = false; return; }
    if (!pos || focusedRef.current) return;
    focusedRef.current = true;
    const first = menuPopupItems(listRef.current)[0];
    if (first) first.focus({ preventScroll: true });
  }, [open, pos]);

  const onMenuKey = (e) => {
    if (e.key === "Tab") { setOpen(false); return; }
    const items = menuPopupItems(listRef.current);
    const i = items.indexOf(document.activeElement);
    const go = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
    if (go === undefined || !items.length) return;
    e.preventDefault();
    items[(go + items.length) % items.length].focus();
  };

  // 위치를 재기 전 첫 그림은 숨겨 두었다가(폭을 재야 하므로) 자리를 잡으면 보인다
  const style = pos ? { top: `${pos.top}px`, left: `${pos.left}px` } : { visibility: "hidden" };
  return {
    open, wrapRef, btnRef, listRef, style, onMenuKey,
    toggle: () => { setPos(null); setOpen(v => !v); },
    close: () => setOpen(false),
  };
}

Object.assign(window, { useMenuPopup });
