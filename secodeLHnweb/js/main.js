/* Mobile menu, policy pop-ups and the photo viewer. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var toggle = $("#navToggle"), nav = $("#nav");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  all("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { document.getElementById(btn.dataset.open).showModal(); });
  });
  all("dialog").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  });

  var box = $("#lightbox"), shots = all(".shot"), at = 0;
  function show(i) {
    at = (i + shots.length) % shots.length;
    $("#lbImage").src = shots[at].dataset.src;
    $("#lbImage").alt = shots[at].dataset.alt;
  }
  if (box) {
    shots.forEach(function (s, i) { s.addEventListener("click", function () { show(i); box.showModal(); }); });
    $("#lbPrev").addEventListener("click", function () { show(at - 1); });
    $("#lbNext").addEventListener("click", function () { show(at + 1); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
  }

  $("#year").textContent = String(new Date().getFullYear());
})();
