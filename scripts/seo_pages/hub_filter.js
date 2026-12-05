/* Hub filter (inlined by hub.py): shows the filter box and hides substances whose name/CAS does not match the typed
   text, and initial groups left empty. Without JavaScript the box stays hidden and every link is visible as before. */
(function () {
  var box = document.getElementById("hub-filter-box"), input = document.getElementById("hub-filter");
  var root = document.getElementById("hub-initials");
  if (!box || !input || !root) return;
  box.hidden = false;
  var items = root.querySelectorAll("li"), groups = root.querySelectorAll(".ini"), jump = document.querySelector(".jump");
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    for (var i = 0; i < items.length; i++) items[i].hidden = !!q && items[i].textContent.toLowerCase().indexOf(q) < 0;
    for (var j = 0; j < groups.length; j++) groups[j].hidden = !!q && !groups[j].querySelector("li:not([hidden])");
    if (jump) jump.hidden = !!q;
  });
})();
