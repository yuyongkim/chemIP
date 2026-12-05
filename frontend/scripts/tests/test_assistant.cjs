// 질문하기(assistant_*.jsx, api_assistant.jsx) — 순수 함수·요청 본문·오류 종류·주소·답 속 [n]·문구 ko/en, 서버 호출은 가짜 fetch.
// 화면·서버 없이 1초.
//   node frontend/scripts/tests/test_assistant.cjs
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { CHEMIP } = require("./static_vm_loader.cjs");

const babel = require(path.join(CHEMIP, "vendor", "babel.min.js"));
const BABEL_OPTIONS = {
  presets: ["react", "env"],
  plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
  targets: { browsers: undefined }, compact: false, comments: false,
};
const PURE = ["lang.jsx", "assistant_core.jsx", "assistant_labels.jsx", "assistant_labels_en.jsx", "api_assistant.jsx"];

function load(lang, { reachable = true, respond } = {}) {
  const calls = [];
  const sandbox = {
    console, URL, URLSearchParams, AbortController, setTimeout, clearTimeout,
    location: { search: `?lang=${lang}`, href: `http://t/?lang=${lang}&view=assistant` },
    localStorage: { getItem: () => null, setItem: () => {} },
    API_BASE: "/api",
    originReachable: async () => reachable,
    originGet: async () => { throw new Error("unused"); },
    useApi: () => ({}),
    fetch: async (url, init) => {
      calls.push({ url, init });
      return respond ? respond(url, init) : { ok: true, status: 200, json: async () => ({ answer: "a [1]", found: true, citations: [] }) };
    },
  };
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of PURE) {
    const code = babel.transform(fs.readFileSync(path.join(CHEMIP, rel), "utf8"), { ...BABEL_OPTIONS, filename: rel }).code;
    vm.runInContext(code, ctx, { filename: rel });
  }
  return { W: sandbox, calls };
}

const results = [];
function check(name, ok, note = "") {
  results.push(Boolean(ok));
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${note ? ` — ${note}` : ""}`);
}
const reply = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => { if (body === undefined) throw new Error("not json"); return body; } });

async function rejectsWith(promise) {
  try { await promise; return null; } catch (e) { return e; }
}

async function main() {
  const { W, calls } = load("ko");
  const max = W.ASSISTANT_LIMITS.questionMax;

  /* ── 입력 검사·요청 본문 ── */
  check("검사: 빈 질문", W.assistantValidate("  \n ") === "empty");
  check("검사: 500자 통과, 501자 거절", W.assistantValidate("가".repeat(max)) === "" && W.assistantValidate("가".repeat(max + 1)) === "tooLong");
  const body = W.assistantRequestBody({ question: "  톨루엔?  ", lang: "fr", cas: "108-88-3", name: "x".repeat(300) });
  check("본문: 앞뒤 공백 제거·언어 ko 로·CAS 유지·이름 120자", body.question === "톨루엔?" && body.lang === "ko" && body.cas === "108-88-3" && body.name.length === 120);
  check("본문: 잘못된 CAS 는 빈 값", W.assistantRequestBody({ question: "q", lang: "en", cas: "abc" }).cas === "" );

  /* ── 오류 종류 ── */
  const kinds = [[429, { error: "rate_limited" }, "rateLimited"], [429, { error: "busy" }, "busy"], [503, { error: "offline" }, "offline"],
    [502, null, "offline"], [524, null, "offline"], [422, null, "invalid"], [400, null, "invalid"], [413, null, "invalid"], [404, null, "error"], [0, null, "offline"]];
  check("오류 종류: 상태 코드 → kind", kinds.every(([s, b, k]) => W.assistantErrorKind(s, b) === k),
    kinds.map(([s, b]) => `${s}:${W.assistantErrorKind(s, b)}`).join(" "));

  /* ── 주소 ── */
  const link = W.assistantReadLink("?view=assistant&cas=108-88-3&name=%ED%86%A8%EB%A3%A8%EC%97%94&q=%EC%A0%80%EC%9E%A5");
  check("주소 읽기: cas·name·q", link.cas === "108-88-3" && link.name === "톨루엔" && link.q === "저장");
  check("주소 읽기: 잘못된 CAS 버림", W.assistantReadLink("?cas=12345").cas === "");
  check("주소 만들기", W.assistantHref({ cas: "71-43-2", name: "Benzene" }) === "?view=assistant&cas=71-43-2&name=Benzene"
    && W.assistantHref({ cas: "bad" }) === "?view=assistant");

  /* ── 답 속 [n] ── */
  const parts = W.assistantAnswerParts("A [1]. B [1, 3] C [9] D [2]", 3);
  const flat = parts.map(p => p.cite ? `#${p.cite}` : p.text).join("|");
  check("답 나누기: [1], [1, 3] 은 인용, 범위 밖 [9] 는 글", flat === "A |#1|. B |#1|#3| C [9] D |#2", flat);
  check("답 나누기: 인용 없는 글", W.assistantAnswerParts("근거 자료에서 찾지 못했습니다.", 0).length === 1);
  check("대기 분: 0 → 0, 61초 → 2분", W.assistantRetryMinutes(0) === 0 && W.assistantRetryMinutes(61) === 2);

  /* ── 서버 호출(가짜 fetch) ── */
  const ok = await W.assistantAsk({ question: " 톨루엔 저장? ", lang: "ko", cas: "108-88-3", name: "톨루엔" });
  const sent = calls[0];
  check("호출: POST /api/assistant/ask, JSON 본문", sent && sent.url === "/api/assistant/ask" && sent.init.method === "POST"
    && JSON.parse(sent.init.body).question === "톨루엔 저장?" && JSON.parse(sent.init.body).cas === "108-88-3" && ok.found === true);

  const off = load("ko", { reachable: false });
  const e1 = await rejectsWith(off.W.assistantAsk({ question: "q", lang: "ko" }));
  check("정적 배포에서 집 PC 꺼짐 → 요청 없이 offline", e1 && e1.kind === "offline" && off.calls.length === 0);

  const rl = load("ko", { respond: () => reply(429, { error: "rate_limited", retry_after: 600 }) });
  const e2 = await rejectsWith(rl.W.assistantAsk({ question: "q", lang: "ko" }));
  check("429 → rateLimited + retryAfter", e2 && e2.kind === "rateLimited" && e2.retryAfter === 600);

  const down = load("ko", { respond: () => reply(503, { error: "offline", offline: true }) });
  const e3 = await rejectsWith(down.W.assistantAsk({ question: "q", lang: "ko" }));
  check("503 → offline", e3 && e3.kind === "offline");

  const html = load("ko", { respond: () => reply(200, undefined) });
  const e4 = await rejectsWith(html.W.assistantAsk({ question: "q", lang: "ko" }));
  check("200 이지만 JSON 아님(터널 오류 화면) → offline", e4 && e4.kind === "offline");

  const net = load("ko", { respond: () => { throw new TypeError("Failed to fetch"); } });
  const e5 = await rejectsWith(net.W.assistantAsk({ question: "q", lang: "ko" }));
  check("네트워크 실패 → offline", e5 && e5.kind === "offline");

  /* ── 문구 ko/en ── */
  const { W: E } = load("en");
  check("문구: ko 화면은 한국어, en 화면은 영어", W.ASSISTANT_LABELS.title === "질문하기" && E.ASSISTANT_LABELS.title === "Ask");
  check("문구: 예시 질문 3개씩", W.ASSISTANT_LABELS.examples.length === 3 && E.ASSISTANT_LABELS.examples.length === 3);
  check("문구: 꺼짐 안내(중립)", /집 서버가 꺼져/.test(W.ASSISTANT_LABELS.errors.offline) && /home server is off/.test(E.ASSISTANT_LABELS.errors.offline));
  check("문구: 한도 안내에 수치", E.ASSISTANT_LABELS.errors.rateLimited(10, 30, 10).includes("10 per hour, 30 per day") && E.ASSISTANT_LABELS.errors.rateLimited(10, 30, 10).includes("10 min"));
  const hangulInEn = JSON.stringify(E.ASSISTANT_LABELS_EN, (k, v) => typeof v === "function" ? v(1, 2, 3) : v);
  check("문구: 영어 문구에 한글 없음", !/[가-힣]/.test(hangulInEn));

  const failed = results.filter(r => !r).length;
  console.log(failed ? `\n${failed} FAILED` : `\nall ${results.length} assistant checks passed`);
  process.exitCode = failed ? 1 : 0;
}

main().catch(e => { console.error(e); process.exitCode = 1; });
