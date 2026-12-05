// 최상위 셸 — 상단 바(화면 전환·소스 코드·화면 설정)와 화면 등록 목록(APP_SCREENS). 문구: app_labels.jsx

// Deep links. The papers cite a URL that opens the exact screen they describe:
//   ?view=product&pv=chemical&chem=001008&anchor=handlers
//   ?view=benchmark
//   ?q=벤젠            (shorthand for the search screen)
//   ?view=search&q=LMTD  (통합 검색: 물질·계산기·용어·MSDS 항목·기술지침·화면 — usearch_link.jsx)
//   ?view=board&write=1&cas=71-43-2&name=Benzene   (요청 게시판 글쓰기, CAS 미리 채움)
//   ?view=calc&calc=ppm_mgm3&mw=78.11              (공학 계산기, 칸 값 미리 채움 — calc_link.jsx)
//   ?view=product&pv=chemical&chem=001008&tab=trade (물질 상세의 그 탭으로)
//   ?view=reg&jur=US                                (규제 목록, 그 나라만 — reg_helpers.jsx regReadJurParam)

// 화면은 여기에 한 줄씩 등록한다: 본문과 ?view=<k> 딥링크가 이 목록에서 나온다. 상단 바 어디에 보일지는 APP_MENU(app_menu_data.jsx).
// nav: true 는 메뉴에서 누르면 앱 안에서 바로 바꾸는(그리고 새로고침 때 되살리는) 화면. 이름은 APP_LABELS.screens[k].
// parent: 메뉴에 바로 없는 화면이 어느 메뉴를 눌린 상태로 보일지(연구·개발 아래 등).
const APP_SCREENS = [
  { k: "landing", icon: "layers", nav: true, Component: ({ setView }) => <Landing setView={setView} views={APP_VIEWS} /> },
  { k: "product", icon: "search", nav: true, Component: ({ link }) => <Product initialQuery={link.query} link={link} /> },
  { k: "calc", icon: "flask", nav: true, Component: CalcView },
  { k: "glossary", Component: GlossaryView }, // 용어사전(?view=glossary&term=<key>, glossary_view.jsx) — 통합 검색·화면 바로가기·용어 설명 "?" 로 연다
  { k: "board", icon: "doc", nav: true, Component: FeedbackBoardView },
  { k: "sources", icon: "shield", nav: true, Component: DataSourcesView },
  { k: "dev", icon: "spark", nav: true, Component: DevHubView },
  { k: "research", parent: "dev", Component: ({ setView }) => <Research setView={setView} /> },
  { k: "benchmark", parent: "dev", Component: () => <Benchmark /> },
  { k: "mobile", parent: "dev", Component: () => <MobileBoard /> },
  { k: "reg", Component: RegView }, // 규제 목록·최근 변경·RSS(?view=reg&list=<id>, reg_view.jsx) — 통합 검색·화면 바로가기로 연다
  { k: "prtr", parent: "product", Component: PrtrMapView }, // 취급 사업장 지도(?view=prtr&cas=<CAS>, prtr_map_view.jsx) — 물질 화면 취급 사업장 패널·통합 검색으로 연다
  { k: "ghslabel", parent: "calc", Component: GhsLabelView }, // 경고표지 만들기(?view=ghslabel&chem=<chem_id>, ghs_label_view.jsx) — 물질 머리 링크·통합 검색으로 연다
  { k: "struct", parent: "product", Component: StructView }, // 구조식 검색(?view=struct&smiles=&mode=, struct_view.jsx) — 물질 머리 구조식 "비슷한 구조 찾기"·메뉴·처음 화면 바로 가기로 연다
  { k: "compat", parent: "calc", Component: CompatView }, // 저장 혼촉 매트릭스(?view=compat&cas=CAS1,CAS2, compat_view.jsx) — 계산기 화면 안전 도구 줄·통합 검색으로 연다
  { k: "hazop", parent: "calc", Component: HazopView }, // HAZOP 워크시트 작성기(?view=hazop, hazop_view.jsx) — 계산기 화면 안전 도구 줄·통합 검색으로 연다
  { k: "applicability", parent: "calc", Component: AplView }, // 적용 법규 판정기(?view=applicability, apl_view.jsx) — 계산기 화면 안전 도구 줄·통합 검색으로 연다
  { k: "mixghs", parent: "calc", Component: MixGhsView }, // 혼합물 GHS 분류(?view=mixghs, mixghs_view.jsx) — 계산기 화면 안전 도구 줄·통합 검색으로 연다
  { k: "law", Component: LawView }, // 국내 법령 보기(?view=law&law=<id|이름>&art=<조번호>&q=, law_view.jsx) — 물질 국내 근거 조문 패널·규제 목록·적용 법규 판정기·통합 검색으로 연다
  { k: "feed", Component: IncidentFeedView }, // 화학사고 소식(?view=feed&sub=<물질|CAS>&country=&src=, feed_view.jsx) — 통합 검색으로 연다
  { k: "search", Component: UnifiedSearchView }, // 통합 검색(?view=search&q=, usearch_view.jsx) — 상단 바 검색창으로 연다
];
const APP_VIEWS = APP_SCREENS.map(v => v.k);
function readDeepLink() {
  try {
    const p = new URLSearchParams(window.location.search);
    const q = (p.get("q") || "").trim();
    const view = (p.get("view") || "").trim();
    return {
      query: q,
      view: APP_VIEWS.includes(view) ? view : (q ? "product" : ""),
      productView: (p.get("pv") || "").trim(),
      chem: (p.get("chem") || "").trim(),
      anchor: (p.get("anchor") || "").trim(),
      tab: (p.get("tab") || "").trim(), // 물질 상세 탭(?tab=trade, product_tab_panels.jsx productTabFromLink)
      cas: (p.get("cas") || "").trim(),
      name: (p.get("name") || "").trim(),
      compose: p.get("write") === "1",
      item: (p.get("id") || "").trim(),
    };
  } catch (error) {
    return { query: "", view: "", productView: "", chem: "", anchor: "" };
  }
}

function App() {
  const [link] = useState(readDeepLink);
  // 저장된 화면은 상단 버튼에 있는 화면일 때만 되살린다(예전에 연 모바일 시안 등으로 시작하지 않게).
  const [view, setView] = useState(() => {
    if (link.view) return link.view;
    let saved = "";
    // 같은 탭의 새로고침만 화면을 잇는다. 주소로 새로 들어오면 첫 화면부터 연다(보던 물질은 landing_recent.jsx).
    try { saved = sessionStorage.getItem("chemip-app-view") || ""; } catch (e) {}
    return APP_SCREENS.some(v => v.k === saved && v.nav) ? saved : "landing";
  });
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaks, setTweak] = useTweaks();

  useEffect(() => { try { sessionStorage.setItem("chemip-app-view", view); } catch (e) {} }, [view]);

  useEffect(() => {
    const h = (e) => {
      if (e?.data?.type === "__activate_edit_mode") setTweaksOpen(true);
      if (e?.data?.type === "__deactivate_edit_mode") setTweaksOpen(false);
    };
    window.addEventListener("message", h);
    try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch(e){}
    return () => window.removeEventListener("message", h);
  }, []);

  return (
    <div className="shell" data-screen-label="ChemIP App">
      <Topbar view={view} setView={setView} tweaksOpen={tweaksOpen} setTweaksOpen={setTweaksOpen} />
      <main>
        {APP_SCREENS.filter(v => v.k === view).map(({ k, Component }) => <Component key={k} link={link} setView={setView} />)}
      </main>
      <FamilyFooter />
      {tweaksOpen && <TweaksPanel tweaks={tweaks} setTweak={setTweak} onClose={() => setTweaksOpen(false)} />}
    </div>
  );
}

// 상단 바: 위 작은 줄(TopbarUtil, 스크롤하면 올라감) + 큰 줄(이름 · TopbarMenu · 통합 검색, 붙어 있음).
// 어느 화면이 어느 줄·묶음에 보일지는 APP_MENU · APP_UTIL_MENU(app_menu_data.jsx).
function Topbar({ view, setView, tweaksOpen, setTweaksOpen }) {
  const L = APP_LABELS;
  return (
    <>
      <TopbarUtil view={view} setView={setView} screens={APP_SCREENS} tweaksOpen={tweaksOpen} setTweaksOpen={setTweaksOpen} />
      <header className="topbar">
        <div
          className="brand is-link"
          role="button"
          tabIndex={0}
          onClick={() => setView("landing")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setView("landing"); }}
          aria-label={L.brandAria}
        >
          <div className="mark">Ch</div>
          <span>ChemIP</span>
          <span className="sub">{L.brandSub}</span>
        </div>
        <div className="topbar-nav-wrap">
          <TopbarMenu view={view} setView={setView} screens={APP_SCREENS} />
        </div>
        <div className="right">
          <TopbarSearch view={view} setView={setView} />
        </div>
      </header>
    </>
  );
}
appApplyDocumentMeta(APP_LABELS.meta);
const root = ReactDOM.createRoot(document.getElementById("app-root"));
root.render(<App />);
