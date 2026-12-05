// 구조식 그리기 칸 — Ketcher 3.21(EPAM, Apache-2.0) standalone 을 같은 출처 iframe 으로 띄운다(vendor/ketcher, 받기:
// frontend/scripts/vendor_ketcher.mjs). 같은 출처라 부모가 iframe 의 window.ketcher 를 바로 부른다.
// ref 로 내보내는 것: getSmiles() · getMolfile() · setMolecule(text) — 모두 Promise. 준비 전에는 null 을 돌려준다.
// 문구: STRUCT_LABELS.draw. 스타일: struct.css .st-draw*

const STRUCT_KETCHER_SRC = "vendor/ketcher/index.html";
const STRUCT_KETCHER_WAIT_MS = 45000;      // 이 안에 window.ketcher 가 안 생기면 실패 안내를 보인다
const STRUCT_KETCHER_GIVE_UP_MS = 180000;  // 그 뒤에도 이때까지는 계속 본다

const StructDrawFrame = React.forwardRef(function StructDrawFrame({ onReady }, ref) {
  const L = STRUCT_LABELS.draw;
  const frameRef = React.useRef(null);
  const [state, setState] = useState("loading");   // loading | ready | failed

  const ketcher = () => {
    try { return (frameRef.current && frameRef.current.contentWindow && frameRef.current.contentWindow.ketcher) || null; } catch (e) { return null; }
  };

  React.useImperativeHandle(ref, () => ({
    ready: () => !!ketcher(),
    getSmiles: async () => { const k = ketcher(); return k ? String(await k.getSmiles()).trim() : null; },
    getMolfile: async () => { const k = ketcher(); return k ? String(await k.getMolfile()) : null; },
    setMolecule: async (text) => { const k = ketcher(); if (k) await k.setMolecule(text || ""); },
  }), []);

  React.useEffect(() => {
    let done = false;
    const t0 = Date.now();
    // 45 s 가 지나면 실패 안내를 보이되 계속 본다 — 늦게라도 뜨면 준비로 바꾼다(2026-12-05: 실패로 굳어 있던 것을 고침). 3분 뒤 멈춘다.
    const timer = setInterval(() => {
      if (done) return;
      const waited = Date.now() - t0;
      if (ketcher()) { done = true; clearInterval(timer); setState("ready"); if (onReady) onReady(); }
      else if (waited > STRUCT_KETCHER_GIVE_UP_MS) { done = true; clearInterval(timer); }
      else if (waited > STRUCT_KETCHER_WAIT_MS) setState("failed");
    }, 400);
    return () => { done = true; clearInterval(timer); };
  }, []);

  return (
    <div className={`st-draw is-${state}`}>
      <iframe ref={frameRef} className="st-draw-frame" src={chemipAsset(STRUCT_KETCHER_SRC)} title={L.title}
        onError={() => setState("failed")} />
      {state !== "ready" && <div className="st-draw-cover" role="status">{state === "failed" ? L.failed : L.loading}</div>}
    </div>
  );
});

Object.assign(window, { StructDrawFrame });
