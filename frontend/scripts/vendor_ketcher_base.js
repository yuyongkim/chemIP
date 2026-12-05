// Ketcher iframe 머리 맨 앞에서 도는 작은 스크립트 — vendor_ketcher.mjs 가 vendor/ketcher/chemip_base.js 로 복사하고
// index.html <head> 첫 줄에 <script src="./chemip_base.js"></script> 를 넣는다(동기 실행이라 Ketcher 번들보다 먼저 돈다).
// 왜: 운영(chemip.org)에서는 iframe 문서가 chemip.org 이고 Worker 가 <script src>·<link> 만 Pages 주소로 바꾼다. Ketcher 는
// 조각(874 등, 21 MB)을 문서 기준 "./" 로 불러 chemip.org → Worker → 미국 엣지를 거쳐 한 번은 16.8 s 가 걸렸다
// (2026-12-05 진단; 테스트 사이트 pages.dev 는 0.5 s). 그래서 <base> 를 부모 화면의 vendor 주소(Pages)로 둔다.
// 문서 출처는 그대로라 부모가 window.ketcher 를 부르는 방식은 같다. 부모를 못 읽거나 이미 같은 출처면 아무것도 하지 않는다.
(function () {
  try {
    var s = window.parent.document.querySelector('script[src*="vendor/react"]');
    if (!s || !s.src) return;
    var href = s.src.replace(/vendor\/[^/]*$/, "vendor/ketcher/");
    if (new URL(href).origin === window.location.origin) return;
    var b = document.createElement("base");
    b.href = href;
    document.head.insertBefore(b, document.head.firstChild);
  } catch (e) { /* 부모를 못 읽으면 문서 주소 그대로 */ }
})();
