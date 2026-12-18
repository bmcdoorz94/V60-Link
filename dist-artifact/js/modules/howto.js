/* Step by step (Kyle, 2026-11-28: instructions "almost like a work training video and diagrams ... like building
   something from IKEA"). window.V60_HOWTO.open(jobId) shows one how-to job (window.V60_DIY, diy.js) as a player over the
   app: "Before you start" (tools as drawings, a check-first list, the warnings, time and level, outside videos), then one
   step per screen with its drawing (data/howto.js) and the job's own step sentence unchanged, then a finish screen whose
   Mark done is the job card's own button. Jobs without drawings play the same way, words only.
   The player is a dialog appended to <body>: × and Escape close it, ‹ Back and Done, next › (or the arrow keys, or a
   swipe) move through it, focus moves to each screen's heading, and the app's crumb trail is never touched.
   Nothing is saved here: marking done goes through diy.js exactly as the card does. */
(function () {
  var S = { api: null, id: null, i: -1, opener: null, x0: null, y0: 0 };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var CAPTION = "Schematic drawing, not Volvo's artwork.";
  function job(id) { return (window.V60_DIY || []).filter(function (j) { return j.id === id; })[0] || null; }
  function extra(id) { var D = window.V60_HOWTO_DATA; return (D && D.jobs && D.jobs[id]) || null; }
  function source(j) { return j.pgLabel ? j.pgLabel : j.pg ? "Volvo owner's manual " + (/[–,-]/.test(j.pg) ? "pp. " : "p. ") + j.pg : ""; }
  function toolName(t) { var x = (window.V60_TOOLS || []).filter(function (a) { return a[0] === t; })[0]; return x ? x[1] : t; }
  function owns(t) { var g = S.api && S.api.mod("glove"); return !!(g && g.tools && g.tools[t]); }
  function doneOn(id) { var d = S.api && S.api.mod("diy"); return d && d.done ? d.done[id] : null; }

  function ensure() {
    if ($("htOv")) return;
    var d = document.createElement("div");
    d.innerHTML = '<div class="ht-ov" id="htOv" role="dialog" aria-modal="true" aria-labelledby="htJob" hidden><div class="ht-box">' +
      '<div class="ht-top"><p class="ht-job" id="htJob"></p><button type="button" class="ht-x" data-ht="close" aria-label="Close step by step">×</button></div>' +
      '<div class="ht-prog" id="htProg" aria-hidden="true"></div><div class="ht-scr" id="htScr"></div>' +
      '<div class="ht-nav"><button type="button" class="quiet ht-back" data-ht="back" id="htBack">‹ Back</button><button type="button" class="ht-next" data-ht="next" id="htNext">Done, next ›</button></div></div></div>';
    var ov = d.firstChild; document.body.appendChild(ov);
    ov.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-ht]"); if (!b) return;
      var k = b.getAttribute("data-ht");
      if (k === "close") close(); else if (k === "back") back(); else if (k === "next") next(); else if (k === "done") markDone();
    });
    ov.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") { trap(e); return; }
      var t = e.target, typing = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if (typing || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); } else if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
    });
    /* a swipe: left for the next screen, right for the one before (vertical drags still scroll the screen) */
    var scr = $("htScr");
    scr.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") return; S.x0 = e.clientX; S.y0 = e.clientY; });
    scr.addEventListener("pointercancel", function () { S.x0 = null; });
    scr.addEventListener("pointerup", function (e) {
      if (S.x0 == null) return; var dx = e.clientX - S.x0, dy = e.clientY - S.y0; S.x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) { if (dx < 0) next(); else back(); }
    });
  }
  function trap(e) {
    var f = Array.prototype.filter.call($("htOv").querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])"), function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return; var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !$("htOv").contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- screens ---------- */
  function beforeHtml(j, x) {
    var esc2 = esc, warnT = j.pgLabel ? "Warnings" : "Volvo's warnings", h = "";
    h += '<p class="ht-n">' + window.V60_HARD[j.lvl].toUpperCase() + " · ABOUT " + j.min + ' MIN</p><h2 class="ht-l" id="htH" tabindex="-1">Before you start</h2>';
    h += '<p class="ht-meta">Cost: ' + esc2(j.cost) + "</p>";
    var T = (window.V60_HOWTO_DATA || {}).tools || {};
    h += '<section class="ht-sec"><h3>Tools</h3>' + (j.tools.length ? '<ul class="ht-tools">' + j.tools.map(function (t) {
      return '<li><svg viewBox="-4 0 68 64" aria-hidden="true" focusable="false">' + (T[t] || T.any || "") + '</svg><span class="t">' + esc2(toolName(t)) + '</span><span class="d">' + (owns(t) ? "In your Glovebox list" : "Not in your Glovebox list") + "</span></li>";
    }).join("") + "</ul>" : '<p class="ht-meta">No tools listed for this job.</p>') + "</section>";
    if (x && x.check && x.check.length) h += '<section class="ht-sec"><h3>Check first</h3><ul class="ht-check">' + x.check.map(function (c) { return "<li>" + esc2(c) + "</li>"; }).join("") + "</ul></section>";
    if (j.warn.length) h += '<section class="ht-sec"><h3>' + warnT + "</h3>" + j.warn.map(function (w) { return '<div class="note">' + esc2(w) + "</div>"; }).join("") + "</section>";
    if (x && x.videos && x.videos.length) h += '<section class="ht-sec"><h3>Watch it done</h3><ul class="ht-vids">' + x.videos.map(function (v) {
      return '<li><a class="ht-vid" href="' + esc2(v[1]) + '" target="_blank" rel="noopener"><span class="t">' + esc2(v[0]) + ' ↗</span><span class="d">CarCareKiosk · ' + esc2(v[2]) + '</span><span class="lab">Outside video · not checked against your car</span></a>' + (v[3] ? '<p class="ht-vnote">' + esc2(v[3]) + "</p>" : "") + "</li>";
    }).join("") + '</ul><p class="ht-meta">CarCareKiosk says its pages cover the 2015–2018 V60. They open in your browser.</p></section>';
    h += '<p class="ht-src">' + esc2(source(j)) + "</p>";
    return h;
  }
  function stepHtml(j, x, i) {
    var st = x && x.steps && x.steps[i], n = j.steps.length, h = "";
    if (st && st.svg) h += '<figure class="ht-fig"><div class="ht-draw"><svg viewBox="0 0 358 380" role="img" aria-label="' + esc("Drawing: " + (st.l || "step " + (i + 1))) + '" focusable="false">' + st.svg + "</svg></div><figcaption>" + esc(CAPTION) + (st.note ? " " + esc(st.note) : "") + "</figcaption></figure>";
    h += '<p class="ht-n">' + (i + 1) + " OF " + n + "</p>";
    h += '<h2 class="ht-l" id="htH" tabindex="-1">' + esc(st && st.l ? st.l : "Step " + (i + 1)) + "</h2>";
    h += '<p class="ht-s">' + esc(j.steps[i]) + "</p>";
    h += '<p class="ht-src">' + esc(source(j)) + "</p>";
    return h;
  }
  function finishHtml(j) {
    var d = doneOn(j.id);
    return '<p class="ht-n">ALL ' + j.steps.length + ' STEPS</p><h2 class="ht-l" id="htH" tabindex="-1">Finished</h2>' +
      '<p class="ht-s">Mark the job done to log it, the same as on the job card.</p>' +
      '<div class="row"><button type="button" data-ht="done" id="htDone">' + (d ? "Done again" : "Mark done") + '</button></div>' +
      '<p class="ht-meta" id="htDoneMsg" role="status">' + (d ? "Last done " + esc(d) + "." : "") + "</p>";
  }
  function render() {
    var j = job(S.id); if (!j) return close();
    var x = extra(j.id), n = j.steps.length;
    $("htJob").textContent = j.t;
    $("htProg").innerHTML = j.steps.map(function (s, k) { return '<i class="' + (k < S.i || (S.i >= n) ? "on" : k === S.i ? "now" : "") + '"></i>'; }).join("");
    $("htScr").innerHTML = S.i < 0 ? beforeHtml(j, x) : S.i < n ? stepHtml(j, x, S.i) : finishHtml(j);
    $("htScr").scrollTop = 0;
    var bk = $("htBack"), nx = $("htNext");
    bk.textContent = S.i < 0 ? "‹ Close" : "‹ Back";
    bk.setAttribute("aria-label", S.i < 0 ? "Close step by step" : S.i === 0 ? "Back to Before you start" : S.i >= n ? "Back to step " + n : "Back to step " + S.i);
    nx.textContent = S.i < 0 ? "Start: step 1 ›" : S.i < n - 1 ? "Done, next ›" : S.i === n - 1 ? "Done, finish ›" : "Close";
    nx.setAttribute("aria-label", S.i < 0 ? "Start with step 1 of " + n : S.i < n - 1 ? "Step " + (S.i + 1) + " done, go to step " + (S.i + 2) : S.i === n - 1 ? "Last step done, finish" : "Close step by step");
    var hd = $("htH"); if (hd) try { hd.focus({ preventScroll: true }); } catch (e) { hd.focus(); }
  }
  function next() { var j = job(S.id); if (!j) return; if (S.i >= j.steps.length) { close(); return; } S.i++; render(); }
  function back() { if (S.i < 0) { close(); return; } S.i--; render(); }

  /* Mark done: press the job card's own button when it is on the page (the part page or the job list redraws itself as
     before); otherwise record it through diy.js and redraw. */
  function markDone() {
    var id = S.id, api = S.api; if (!id || !api) return;
    var b = document.querySelector('#djCard-' + id + ' [data-djdone="' + id + '"]') || document.querySelector('#djCard [data-djdone="' + id + '"]');
    if (b) b.click(); else if (window.V60_DIYUI) { window.V60_DIYUI.done(api, id); try { api.renderAll(); } catch (e) {} }
    var d = doneOn(id), m = $("htDoneMsg"), btn = $("htDone");
    if (m) m.textContent = d ? "Logged as done " + d + "." : "";
    if (btn) btn.textContent = "Done again";
  }

  function open(id, opener) {
    var j = job(id); if (!j || !S.api) return false;
    ensure();
    S.id = id; S.i = -1; S.opener = opener || document.activeElement;
    $("htOv").hidden = false; document.documentElement.classList.add("ht-open");
    render();
    return true;
  }
  function close() {
    var ov = $("htOv"); if (!ov || ov.hidden) return;
    ov.hidden = true; $("htScr").innerHTML = ""; document.documentElement.classList.remove("ht-open");
    var o = S.opener, id = S.id; S.id = null; S.opener = null;
    if (!(o && document.contains(o) && o.offsetParent !== null)) o = Array.prototype.filter.call(document.querySelectorAll('[data-howto="' + id + '"]'), function (b) { return b.offsetParent !== null; })[0];
    if (o && o.focus) try { o.focus({ preventScroll: true }); } catch (e) { o.focus(); }
  }

  window.V60_HOWTO = {
    open: function (id, opener) { return open(id, opener); },
    close: function () { close(); },
    has: function (id) { return !!job(id); },
    drawn: function (id) { var x = extra(id); return !!(x && x.steps && x.steps.length); }
  };
  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "howto",
    init: function (api) {
      S.api = api;
      document.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("[data-howto]"); if (!b) return;
        e.preventDefault(); open(b.getAttribute("data-howto"), b);
      });
    }
  });
})();
