/* Overseas notice bar on Korean static pages (inlined by layout.geo_en_banner; __CFG__ is replaced with JSON).
   Never redirects: Google crawls from US IPs and must keep seeing the Korean page. Skipped for bots, Korean-language
   browsers, and after the visitor used or closed it once. Built by script, so crawlers see no extra text. */
(function () {
  try {
    var C = __CFG__;
    if (/bot|crawl|spider|slurp|preview/i.test(navigator.userAgent)) return;
    var langs = (navigator.languages || [navigator.language]).join(",");
    if (/(^|,)ko(-|,|$)/i.test(langs)) return;
    try { if (localStorage.getItem(C.key)) return; } catch (e) {}

    function done() { try { localStorage.setItem(C.key, "1"); } catch (e) {} }
    function show() {
      var main = document.querySelector("main");
      if (!main || document.querySelector(".geo-en")) return;
      var bar = document.createElement("div");
      bar.className = "geo-en"; bar.lang = "en"; bar.setAttribute("role", "note");
      var text = document.createElement("span"); text.textContent = C.text;
      var link = document.createElement("a"); link.href = C.href; link.hreflang = "en"; link.textContent = C.go + " →";
      var close = document.createElement("button"); close.type = "button"; close.textContent = "×";
      close.setAttribute("aria-label", C.close);
      link.addEventListener("click", done);
      close.addEventListener("click", function () { done(); bar.remove(); });
      bar.appendChild(text); bar.appendChild(link); bar.appendChild(close);
      main.insertBefore(bar, main.firstChild);
    }
    function check(cc) {
      if (!/^[A-Z]{2}$/.test(cc) || cc === C.home) return;
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
    }
    var m = new RegExp("(?:^|;\\s*)" + C.cookie + "=([A-Z]{2})").exec(document.cookie);
    if (m) { check(m[1]); return; }
    fetch(C.trace).then(function (r) { return r.ok ? r.text() : ""; }).then(function (x) {
      var g = /(?:^|\n)loc=([A-Z]{2})/.exec(x);
      if (g) check(g[1]);
    }).catch(function () {});
  } catch (e) {}
})();
