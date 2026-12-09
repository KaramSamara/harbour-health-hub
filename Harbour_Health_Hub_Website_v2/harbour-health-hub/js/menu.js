"use strict";
// Menu button: opens and closes the main menu on tablet and phone
(function () {
  var btn = document.getElementById("menu-btn");
  var nav = document.getElementById("main-nav");
  if (!btn || !nav) { return; }
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.focus();
    }
  });
})();
