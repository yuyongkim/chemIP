// Language auto-switch on static pages (2026-12-06, replaces the notice bar geo_en_banner.js). Inlined by layout.lang_switch
// right after the language link of every page with a pair, behind frontend/public/chemip/geo_lang_core.jsx (the rules,
// shared with the app); __CFG__ = {"to": language of the linked page, "href": its path}.
// - Click on the language link (either direction): records an explicit choice (localStorage + cookie chemip-lang-choice,
//   Path=/) so the auto-switch never runs again in this browser; the app reads the same value.
// - Korean page (link to English): when geoAutoLang says "en" (not a bot, no Korean in the browser languages, no explicit
//   choice, country known and not KR) the visitor is sent to the English page with location.replace (no history entry).
//   Country: cookie chemip-geo set by the Worker (synchronous, before first paint), else /cdn-cgi/trace once within
//   GEO_LANG.traceTimeoutMs and only while the visitor has not touched the page.
// - English pages never redirect. Storage blocked -> never redirect (the choice could not be remembered; avoids loops).
// ES5 only, full-line comments only (layout.py drops them when inlining).
(function () {
  try {
    var C = __CFG__;
    var me = document.currentScript;
    var box = me && me.previousElementSibling;
    var link = box && box.querySelector ? box.querySelector("a") : null;
    var secure = location.protocol === "https:";
    var ls = null;
    try {
      localStorage.setItem("chemip-storage-test", "1");
      localStorage.removeItem("chemip-storage-test");
      ls = localStorage;
    } catch (e) {}

    function choose() {
      if (ls) { try { ls.setItem(GEO_LANG.choiceKey, C.to); } catch (e) {} }
      try { document.cookie = geoLangChoiceCookie(C.to, secure); } catch (e) {}
    }
    if (link) {
      link.addEventListener("click", choose);
      link.addEventListener("auxclick", choose);
    }
    if (C.to !== "en" || !ls) return;

    var nav = navigator;
    var env = {
      country: "",
      uaIsBot: geoLangIsBot(nav.userAgent),
      browserLangs: nav.languages && nav.languages.length ? nav.languages : [nav.language],
      explicitChoice: geoLangExplicit(ls.getItem(GEO_LANG.choiceKey), document.cookie)
    };
    function go(cc) {
      env.country = cc;
      if (geoAutoLang(env) === "en") location.replace(C.href);
    }
    var cc = geoLangCountryFromCookie(document.cookie);
    if (cc) { go(cc); return; }

    env.country = "US";
    if (geoAutoLang(env) !== "en" || typeof fetch !== "function") return;
    var touched = false;
    var evs = ["pointerdown", "keydown", "wheel", "touchstart"];
    function onTouch() { touched = true; }
    for (var i = 0; i < evs.length; i++) addEventListener(evs[i], onTouch, { capture: true, once: true, passive: true });
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var started = Date.now();
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, GEO_LANG.traceTimeoutMs);
    fetch(GEO_LANG.trace, { cache: "no-store", credentials: "omit", signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (text) {
        clearTimeout(timer);
        var t = geoLangCountryFromTrace(text);
        if (!t) return;
        document.cookie = geoLangGeoCookie(t, secure);
        if (touched || Date.now() - started > GEO_LANG.traceTimeoutMs) return;
        go(t);
      })
      .catch(function () {});
  } catch (e) {}
})();
