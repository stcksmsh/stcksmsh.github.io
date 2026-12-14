/* kostavukicevic.com site header. Project sites at kostavukicevic.com/<repo>/ load it with
   <script src="/site-header.js" defer></script> and get the header in a shadow root. On the
   portfolio, Profile.astro renders the markup (keep CSS/links in step) and this only adds the
   hide/reveal behaviour. No dependencies or requests; loading it twice is a no-op. */
(function () {
  "use strict";
  if (window.__kvSiteHeader) return;
  window.__kvSiteHeader = 1;
  var d = document;

  function build() {
    var H = "https://kostavukicevic.com";
    var c = "#111", p = "#fdfdfb", y = "#ffd400", mono = '"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace';
    var css =
      ":host{all:initial}" +
      ".kvh{position:fixed;top:0;left:0;right:0;z-index:2147483000;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 20px;padding:9px clamp(12px,3vw,28px);background:" + p + ";color:" + c + ";border-bottom:2px solid " + c + ";font:400 14px/1.4 Archivo,system-ui,-apple-system,'Segoe UI',sans-serif;box-sizing:border-box;box-shadow:0 4px 0 rgb(17 17 17/.12);transform:translateY(calc(-100% - 8px));transition:transform .18s ease-out;-webkit-text-size-adjust:100%}" +
      ".kvh *{box-sizing:border-box}" +
      "[data-open] .kvh,.kvh:focus-within{transform:none}" +
      ".kvh-id{display:flex;align-items:center;gap:12px;min-width:0}" +
      ".kvh-mark{display:inline-flex;align-items:center;gap:10px;color:inherit;text-decoration:none;font-weight:700;white-space:nowrap}" +
      ".kvh-logo{background:" + c + ";color:" + y + ";font-weight:900;padding:2px 8px;letter-spacing:.04em}" +
      ".kvh-mark:hover .kvh-logo{background:" + y + ";color:" + c + "}" +
      ".kvh-nav{display:flex;gap:4px 10px;font:400 13px/1.4 " + mono + "}" +
      ".kvh-nav a{color:inherit;text-decoration:none;padding:2px 6px;white-space:nowrap}" +
      ".kvh-nav a:hover{box-shadow:inset 0 -3px 0 " + y + "}" +
      ".kvh-nav a[aria-current]{background:" + y + ";color:" + c + ";font-weight:600;box-shadow:none}" +
      "a:focus-visible,button:focus-visible{outline:3px solid #0b4fb3;outline-offset:2px}" +
      ".kvh-tab{position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2147482999;height:28px;margin:0;border:0;border-radius:0;padding:0 14px;background:" + c + ";color:" + y + ";font:600 12px/28px " + mono + ";letter-spacing:.08em;cursor:pointer}" +
      "@media (max-width:620px){.kvh-nav{justify-content:space-between;width:100%}}" +
      "@media (prefers-color-scheme:dark){.kvh{background:" + c + ";color:" + p + ";border-color:#555;box-shadow:0 4px 0 rgb(0 0 0/.35)}.kvh-logo{background:" + y + ";color:" + c + "}.kvh-tab{background:" + y + ";color:" + c + "}a:focus-visible,button:focus-visible{outline-color:#6aa7ff}}" +
      "@media (prefers-reduced-motion:reduce){.kvh{transition:none}}" +
      "@media print{.kvh,.kvh-tab{display:none}}";
    var links = [["projects", "Projects"], ["music", "Music"], ["devlog", "Build log"], ["cv", "CV"]];
    var nav = "";
    for (var i = 0; i < links.length; i++)
      nav += '<a href="' + H + "/" + links[i][0] + '/"' + (i ? "" : ' aria-current="true"') + ">" + links[i][1] + "</a>";
    var host = d.createElement("div");
    host.id = "kv-site-header";
    var shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML =
      "<style>" + css + "</style>" +
      '<div class="kvh-wrap" data-kvh="auto"><header class="kvh"><div class="kvh-id">' +
      '<a class="kvh-mark" href="' + H + '/"><span class="kvh-logo" aria-hidden="true">KV</span><span>← kostavukicevic.com</span></a></div>' +
      '<nav class="kvh-nav" aria-label="kostavukicevic.com">' + nav + "</nav></header>" +
      '<button class="kvh-tab" type="button" aria-expanded="false" aria-label="Show kostavukicevic.com navigation">KV ▾</button></div>';
    d.body.insertBefore(host, d.body.firstChild);
    return shadow;
  }

  function init() {
    var root = d.querySelector(".kvh-wrap") ? d : build();
    var wrap = root.querySelector(".kvh-wrap");
    if (!wrap || wrap.getAttribute("data-kvh") !== "auto") return;
    var bar = wrap.querySelector(".kvh"), tab = wrap.querySelector(".kvh-tab");
    var open = false, why = "", lastY = scrollY, acc = 0;
    var label = tab.getAttribute("aria-label");

    function set(v, w) {
      if (v === open) return;
      open = v;
      why = v ? w : "";
      if (v) wrap.setAttribute("data-open", "");
      else wrap.removeAttribute("data-open");
      tab.setAttribute("aria-expanded", String(v));
      tab.setAttribute("aria-label", v ? label.replace("Show", "Hide") : label);
    }
    function focused() { var a = root.activeElement; return !!a && bar.contains(a); }

    addEventListener("scroll", function () {
      var y = scrollY, dy = y - lastY;
      lastY = y;
      if (!dy) return;
      acc = (dy < 0) === (acc < 0) ? acc + dy : dy;
      if (acc < -10) set(true, "scroll");
      else if (acc > 10 && !focused() && !bar.matches(":hover")) set(false);
    }, { passive: true });
    d.addEventListener("mousemove", function (e) {
      if (e.clientY < 8) set(true, "edge");
      else if (why === "edge" && e.clientY > bar.offsetHeight + 24 && !focused()) set(false);
    }, { passive: true });
    bar.addEventListener("focusin", function () { set(true, "focus"); });
    bar.addEventListener("focusout", function (e) { if (why === "focus" && !bar.contains(e.relatedTarget)) set(false); });
    tab.addEventListener("click", function () { set(!open, "tab"); });
    d.addEventListener("pointerdown", function (e) {
      if (open && e.composedPath().indexOf(wrap) < 0) set(false);
    }, true);
    d.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !open) return;
      var f = focused();
      set(false);
      if (f) tab.focus();
    });
  }

  if (d.body) init();
  else d.addEventListener("DOMContentLoaded", init);
})();
