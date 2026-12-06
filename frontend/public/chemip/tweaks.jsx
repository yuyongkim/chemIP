// 표시 설정 패널(테마·강조색·글꼴 등). 문구는 app_labels.jsx
// 2026-12-06 디자인 표준 4.1·4.2: 강조색 indigo, 제목 글꼴 serif·mono 선택지를 뺐다. 예전에 저장한 값은 기본값으로 돌린다(tweakSanitize).

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "accent": "blue",
  "type": "default",
  "density": "default",
  "fs": "default",
  "layout": "2col",
  "dataviz": "spark",
  "showGrid": true,
  "showChips": true,
  "mobileFrames": true,
  "banner": true
}/*EDITMODE-END*/;

// 문구는 APP_LABELS.tweakPanel(app_labels.jsx). 여기는 값과 배치만 둔다.
const TWEAK_TEXT = APP_LABELS.tweakPanel;
const TWEAK_ON_OFF = [[true, TWEAK_TEXT.options.on], [false, TWEAK_TEXT.options.off]];
const tweakOpts = (vals) => vals.map(v => [v, TWEAK_TEXT.options[v]]);
const TWEAK_SCHEMA = [
  { key: "theme", options: tweakOpts(["light", "dark"]) },
  { key: "accent", options: tweakOpts(["blue", "teal", "copper", "mono"]), cols: 4 },
  { key: "type", options: tweakOpts(["default", "korean"]), cols: 2 },
  { key: "fs", options: tweakOpts(["sm", "default", "lg"]), cols: 3 },
  { key: "density", options: tweakOpts(["compact", "default", "comfy"]), cols: 3 },
  { key: "layout", options: tweakOpts(["2col", "3col", "wide"]), cols: 3 },
  { key: "dataviz", options: tweakOpts(["spark", "heat", "bar"]), cols: 3 },
  { key: "banner", options: TWEAK_ON_OFF, cols: 2 },
  { key: "showGrid", options: TWEAK_ON_OFF, cols: 2 },
  { key: "mobileFrames", options: TWEAK_ON_OFF, cols: 2 },
].map(g => ({ ...g, label: TWEAK_TEXT.groups[g.key] }));

// 저장된 값 중 지금 선택지에 없는 것(예: 없앤 indigo·serif)은 기본값으로
function tweakSanitize(t) {
  const out = { ...t };
  for (const g of TWEAK_SCHEMA) {
    if (!g.options.some(([v]) => v === out[g.key])) out[g.key] = TWEAK_DEFAULTS[g.key];
  }
  return out;
}

function applyTweaks(t) {
  const r = document.documentElement;
  if (t.theme === "dark") r.setAttribute("data-theme", "dark"); else r.removeAttribute("data-theme");
  if (t.accent !== "blue") r.setAttribute("data-accent", t.accent); else r.removeAttribute("data-accent");
  if (t.type !== "default") r.setAttribute("data-type", t.type); else r.removeAttribute("data-type");
  if (t.fs && t.fs !== "default") r.setAttribute("data-fs", t.fs); else r.removeAttribute("data-fs");
  if (t.density !== "default") r.setAttribute("data-density", t.density); else r.removeAttribute("data-density");
}

function useTweaks() {
  const [t, setT] = useState(() => {
    try { return tweakSanitize({ ...TWEAK_DEFAULTS, ...(JSON.parse(localStorage.getItem("chemip-tweaks") || "{}")) }); }
    catch { return { ...TWEAK_DEFAULTS }; }
  });
  useEffect(() => {
    applyTweaks(t);
    localStorage.setItem("chemip-tweaks", JSON.stringify(t));
  }, [t]);
  const update = (edits) => setT(prev => {
    const next = { ...prev, ...edits };
    try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits }, "*"); } catch(e){}
    return next;
  });
  return [t, update];
}

function TweaksPanel({ tweaks, setTweak, onClose }) {
  return (
    <div className="tweaks-panel">
      <h3>
        <b>{TWEAK_TEXT.title}</b>
        <button className="tweaks-close" onClick={onClose}><Icon name="close" size={14} /></button>
      </h3>
      {TWEAK_SCHEMA.map(g => (
        <div key={g.key} className="tweak-group">
          <div className="tweak-label">
            <span>{g.label}</span>
            <span className="mono">{(g.options.find(([v]) => v === tweaks[g.key]) || [])[1] || String(tweaks[g.key])}</span>
          </div>
          <div className={`tweak-row ${g.cols ? `cols-${g.cols}` : ""}`}>
            {g.options.map(([val, lbl]) => (
              <button
                key={String(val)}
                aria-pressed={tweaks[g.key] === val}
                onClick={() => setTweak({ [g.key]: val })}
              >
                {g.key === "accent" && (
                  <span className={`tweak-swatch sw-${val}`} />
                )}
                {lbl}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="tweaks-foot">
        {TWEAK_TEXT.footnote}
      </div>
    </div>
  );
}

Object.assign(window, { useTweaks, TweaksPanel, applyTweaks, TWEAK_DEFAULTS });
