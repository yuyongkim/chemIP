/* Hub filter (inlined by hub.py and glossary_pages.py): shows the filter box and hides items whose text does not match
   the typed text, and initial groups left empty. Groups that are <details> (glossary hub) open while a query is typed
   and close again when it is cleared. Without JavaScript the box stays hidden and every link is reachable as before. */
(function () {
  var openHash = function () { /* a jump link to a closed <details> group opens it */
    var t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && t.tagName === "DETAILS") t.open = true;
  };
  window.addEventListener("hashchange", openHash);
  openHash();
  var box = document.getElementById("hub-filter-box"), input = document.getElementById("hub-filter");
  var root = document.getElementById("hub-initials");
  if (!box || !input || !root) return;
  box.hidden = false;
  var items = root.querySelectorAll("li"), groups = root.querySelectorAll(".ini"), jump = document.querySelector(".jump");
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    for (var i = 0; i < items.length; i++) items[i].hidden = !!q && items[i].textContent.toLowerCase().indexOf(q) < 0;
    for (var j = 0; j < groups.length; j++) {
      groups[j].hidden = !!q && !groups[j].querySelector("li:not([hidden])");
      if (groups[j].tagName === "DETAILS") groups[j].open = !!q;
    }
    if (jump) jump.hidden = !!q;
  });
})();
