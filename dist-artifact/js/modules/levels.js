/* Level 1 to 10 (Kyle, 2026-12-18). Page "levels": ten levels from reading the dash to being your own mechanic, all open,
   no points. A step is ticked by hand, or by marking its how-to job done; "I already know this level" ticks a whole one.
   The level you are on is the first one with a step left. Data: src/js/data/levels.js. Saved: mod "levels"
   {t: {stepId: date}}. The same module keeps the owner's oil-change miles: mod "levels".oil (3000, 4000, 5000, 10000),
   read by core's oil item (its mi), so every due date follows it. Volvo's own 10,000 stays beside it.
   window.V60_LEVEL: at(api) the level you are on (null when all ten are done), homeHtml(api), shortHtml(api, partId),
   oilHtml(api). */
(function () {
  var open = null, OIL = [3000, 4000, 5000, 10000];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function L() { return window.V60_LEVELS || []; }
  function data(api) { var d = api.mod("levels"); if (!d) { d = { t: {} }; api.setMod("levels", d); } if (!d.t) d.t = {}; return d; }
  function seen(api) { return (api.mod("levels") || {}).t || {}; }
  function jobDone(api, s) { return !!(s.diy && ((api.mod("diy") || {}).done || {})[s.diy]); }
  function done(api, s) { return !!seen(api)[s.id] || jobDone(api, s); }
  function left(api, l) { return l.steps.filter(function (s) { return !done(api, s); }); }
  function at(api) { return L().filter(function (l) { return left(api, l).length; })[0] || null; }
  function oilItem(api) { return api.ITEMS.filter(function (i) { return i.key === "oil"; })[0]; }

  function stepHtml(api, s) {
    var d = done(api, s), job = jobDone(api, s);
    return '<div class="lv-s' + (d ? " done" : "") + '"><button type="button" class="lv-t" data-lv="' + s.id + '" aria-pressed="' + d + '"' + (job ? " disabled" : "") + ' aria-label="' + (d ? "Done: " : "Mark done: ") + esc(s.t) + '">' + (d ? "✓" : "") + '</button><button type="button" class="lv-g" data-jump="' + esc(s.go) + '"><span>' + esc(s.t) + '</span><span aria-hidden="true">›</span></button></div>';
  }
  function render(api) {
    var el = api.$("lvBody"); if (!el) return;
    var cur = at(api), next = cur && left(api, cur)[0], op = open == null ? (cur ? cur.n : 0) : open, h;
    h = '<section class="lv-now"><p class="lv-big">' + (cur ? "Level " + cur.n + ": " + esc(cur.t) : "All ten levels done") + "</p>" +
      (cur ? "<p>When you finish: " + esc(cur.can.charAt(0).toLowerCase() + cur.can.slice(1)) + '</p><button type="button" data-jump="' + esc(next.go) + '">Next: ' + esc(next.t) + "</button>" : "<p>Open any level to look something up again.</p>") + "</section>";
    h += L().map(function (l) {
      var n = left(api, l).length;
      return '<details class="lv" data-n="' + l.n + '"' + (op === l.n ? " open" : "") + '><summary><span class="lv-n">' + l.n + '</span><span class="lv-b"><b>' + esc(l.t) + "</b><span>" + esc(l.can) + '</span></span><span class="pill ' + (n ? (cur === l ? "info" : "none") : "ok") + '">' + (n ? l.steps.length - n + " of " + l.steps.length : "Done") + "</span></summary>" +
        l.steps.map(function (s) { return stepHtml(api, s); }).join("") + (l.note ? '<p class="lv-note">' + esc(l.note) + "</p>" : "") +
        (n ? '<button type="button" class="quiet" data-lvall="' + l.n + '">I already know this level</button>' : "") + "</details>";
    }).join("");
    el.innerHTML = h;
  }
  function homeHtml(api) {
    var cur = at(api), next = cur && left(api, cur)[0];
    return '<section class="hm-sec" id="hmLevel"><div class="mn-kick"><span>LEARN YOUR CAR</span></div><button type="button" class="hm-row" data-jump="tab:levels"><span class="hm-b"><span class="hm-t">' + (cur ? "Level " + cur.n + " of 10: " + esc(cur.t) : "All ten levels done") + '</span><span class="hm-s">' + (cur ? "Next: " + esc(next.t) + "." : "Look anything up again.") + '</span></span><span class="pill none">Open</span></button></section>';
  }
  function shortHtml(api, id) {
    var s = (window.V60_SHORT || {})[id]; if (!s) return "";
    return '<dl class="lv-short">' + s.map(function (t, i) { return "<div><dt>" + ["What it does", "Check", "Do"][i] + "</dt><dd>" + esc(t.replace("{oil}", api.fmt(oilItem(api).mi))) + "</dd></div>"; }).join("") + "</dl>";
  }
  function oilHtml(api) {
    var mi = oilItem(api).mi;
    return '<div class="seg" role="group" aria-label="Change the oil every">' + OIL.map(function (m) { return '<button type="button" data-oilmi="' + m + '" aria-pressed="' + (mi === m) + '">' + api.fmt(m) + (m === 10000 ? " (Volvo)" : "") + "</button>"; }).join("") + "</div>";
  }
  window.V60_LEVEL = { at: at, homeHtml: homeHtml, shortHtml: shortHtml, oilHtml: oilHtml };
  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "levels",
    tabs: [{ id: "levels", section: "today", label: "Level 1 to 10", order: 5, html: '<section><h2>Level 1 to 10</h2><p class="lede">From reading the dash to being your own mechanic. Start anywhere.</p></section><div id="lvBody"></div>' }],
    clean: function (v) {
      if (!v || typeof v !== "object") return null;
      var o = { t: {} };
      if (v.t && typeof v.t === "object") Object.keys(v.t).forEach(function (k) { if (/^\d{1,2}[a-z]$/.test(k) && typeof v.t[k] === "string") o.t[k] = v.t[k].slice(0, 10); });
      if (OIL.indexOf(v.oil) >= 0) o.oil = v.oil;
      return o;
    },
    render: render,
    init: function (api) {
      document.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("[data-lv],[data-lvall],[data-oilmi]"); if (!b) return;
        var d = data(api), id = b.getAttribute("data-lv"), all = +b.getAttribute("data-lvall"), mi = +b.getAttribute("data-oilmi");
        if (mi) {
          d.oil = mi; api.save();
          var y = window.scrollY; api.go("car");
          var r = document.querySelector('.rd[data-rd="oil"]'); if (r) r.open = true; window.scrollTo(0, y); return;
        }
        if (id) { if (d.t[id]) delete d.t[id]; else d.t[id] = api.todayStr(); open = +b.closest(".lv").getAttribute("data-n"); }
        else { L().filter(function (l) { return l.n === all; })[0].steps.forEach(function (s) { if (!d.t[s.id]) d.t[s.id] = api.todayStr(); }); open = null; }
        api.save(); render(api);
      });
    }
  });
})();
