/* Claude, from Zero to Expert — shared behavior: theme + widgets.
   Loaded with `defer` on every page. All wiring is defensive:
   it only runs for elements that exist on the current page. */
(function () {
  "use strict";
  var root = document.documentElement;

  /* ---------- Theme (persists across pages) ---------- */
  var SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  var MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    var icon = document.getElementById("tIcon");
    var label = document.getElementById("tLabel");
    if (icon) icon.innerHTML = t === "dark" ? MOON : SUN;
    if (label) label.textContent = t === "dark" ? "Dark" : "Light";
  }
  var saved = null;
  try { saved = localStorage.getItem("claude-guide-theme"); } catch (e) {}
  if (!saved) {
    saved = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
  }
  applyTheme(saved);
  var btn = document.getElementById("themeBtn");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("claude-guide-theme", next); } catch (e) {}
    });
  }

  /* ---------- "Which model for my task" picker ----------
     Markup:
     <div class="picker">
       <p class="q">Question…</p>
       <div class="opts">
         <button class="opt" data-pick="Claude Sonnet 5" data-why="reason">Task label</button>
         …
       </div>
       <div class="result"><span class="none">Pick a task…</span></div>
     </div>                                                      */
  document.querySelectorAll(".picker").forEach(function (p) {
    var opts = p.querySelectorAll(".opt");
    var out = p.querySelector(".result");
    opts.forEach(function (o) {
      o.addEventListener("click", function () {
        opts.forEach(function (x) { x.classList.remove("active"); });
        o.classList.add("active");
        if (out) {
          out.innerHTML =
            '<div class="pick">' + (o.getAttribute("data-pick") || "") + "</div>" +
            '<div class="why">' + (o.getAttribute("data-why") || "") + "</div>";
        }
      });
    });
  });

  /* ---------- Tier toggle ----------
     Markup:
     <div class="tierbox">
       <div class="tabs">
         <button class="tab active" data-target="t-free">Free</button> …
       </div>
       <div class="panel active" id="t-free">…</div> …
     </div>                                                      */
  document.querySelectorAll(".tierbox").forEach(function (box) {
    var tabs = box.querySelectorAll(".tab");
    var panels = box.querySelectorAll(".panel");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var id = tab.getAttribute("data-target");
        tabs.forEach(function (t) { t.classList.remove("active"); });
        panels.forEach(function (pl) { pl.classList.remove("active"); });
        tab.classList.add("active");
        var target = document.getElementById(id);
        if (target) target.classList.add("active");
      });
    });
  });
})();
