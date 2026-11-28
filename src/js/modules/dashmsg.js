/* A message on the dash (Kyle, 2026-11-28): look up a message the driver display shows. Fix > What is happening?, tab
   dashmsg. A search-as-you-type box over the messages (window.V60_DASHMSG, data/dashmsg.js: Volvo's 2016 manual, word for
   word, with the page), then every message grouped by system in folds, red (stop) first. A message opens in place: what
   it means, what to do, the page, and "It keeps coming back", which opens Problem cases with the message filled in
   (window.V60_CASES.prefill). The coolant group starts with a note on Kyle's own case. Jump msg:<id> opens one message.
   Nothing is saved. */
(function () {
  var API = null, $ = function (id) { return document.getElementById(id); };
  var st = { q: "", want: null, tm: null };
  var SEV = { stop: ["bad", "Stop", 0], soon: ["watch", "Soon", 1], info: ["info", "Info", 2] };
  var COOL = "Engine temperature and coolant";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function list() { return window.V60_DASHMSG || []; }
  function byId(id) { return list().filter(function (x) { return x.id === id; })[0] || null; }
  function rank(x) { return (SEV[x.sev] || SEV.info)[2]; }
  function sysName(x) { return x.sys + (x.opt ? " (if fitted)" : ""); }
  function pdf(pg) { var s = (window.V60_SOURCES || {}).om; return s ? s[1] + "#page=" + (pg + 2) : ""; }
  function words(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9<\s]/g, " ").split(/\s+/).filter(Boolean); }

  /* the messages whose text, other printing or system holds every word typed (each word as the start of a word) */
  function find(q) {
    var toks = words(q); if (!toks.length) return [];
    var has = function (ws) { return toks.every(function (t) { return ws.some(function (w) { return w.indexOf(t) === 0; }); }); };
    /* a match in the message itself comes before a match on the system's name only */
    return list().map(function (x, i) { var mw = words(x.m + " " + (x.alt || "")); return { x: x, i: i, inM: has(mw), all: has(mw.concat(words(x.sys))) }; })
      .filter(function (r) { return r.all; })
      .sort(function (a, b) { return (a.inM ? 0 : 1) - (b.inM ? 0 : 1) || rank(a.x) - rank(b.x) || a.i - b.i; }).map(function (r) { return r.x; });
  }
  /* systems in order: those with a stop message first, then the rest; the car's own systems before the options */
  function groups() {
    var out = [], by = {};
    list().forEach(function (x, i) { var g = by[x.sys]; if (!g) { g = by[x.sys] = { sys: x.sys, opt: !!x.opt, i: i, rows: [] }; out.push(g); } g.rows.push(x); });
    out.forEach(function (g) { g.top = Math.min.apply(null, g.rows.map(rank)); g.rows = g.rows.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return rank(a.x) - rank(b.x) || a.i - b.i; }).map(function (r) { return r.x; }); });
    return out.sort(function (a, b) { return (a.top ? 1 : 0) - (b.top ? 1 : 0) || (a.opt ? 1 : 0) - (b.opt ? 1 : 0) || a.i - b.i; });
  }

  function msgHtml(x, withSys, where) {
    var s = SEV[x.sev] || SEV.info, u = pdf(x.pg);
    return '<details class="dm-msg" data-dm="' + esc(x.id) + '" data-where="' + where + '"><summary class="dm-sum"><span class="dm-b"><span class="dm-m">' + esc(x.m) + "</span>" +
      (withSys ? '<span class="dm-s">' + esc(sysName(x)) + "</span>" : "") + '</span><span class="pill ' + s[0] + '">' + s[1] + '</span><span class="dm-pm" aria-hidden="true"></span></summary>' +
      '<div class="dm-body"><p><b>What it means.</b> ' + esc(x.means) + "</p><p><b>What to do.</b> " + esc(x.todo) + "</p>" +
      (x.opt ? '<p class="status">' + esc(x.sys) + " is an option in Volvo's manual. This car's options are not confirmed, so it may not have it.</p>" : "") +
      '<p class="status dm-pg">Volvo owner\'s manual p. ' + x.pg + (u ? ' · <a href="' + esc(u) + '" target="_blank" rel="noopener">the manual (PDF)</a>' : "") + "</p>" +
      '<div class="row"><button type="button" class="quiet" data-dm-case="' + esc(x.id) + '">It keeps coming back</button></div></div></details>';
  }
  /* Kyle's own case (2026-11-28): "Coolant level low" when he slows down quicker than usual */
  function coolNote() {
    return '<div class="dm-note"><p class="dm-k">If "Coolant level low" shows only when you brake harder</p>' +
      '<p><b>The app\'s reading, not Volvo\'s:</b> the level may be close to the sensor\'s limit, and the coolant moves in the tank when the car slows, so the sensor briefly reads low. A level that keeps falling between checks points to a leak to find.</p>' +
      '<p><b>Volvo (pp. 75, 337-338):</b> check the coolant regularly, and let the engine cool before checking. Never open the expansion tank cap while the engine is warm. The level must be between MIN and MAX. Top up only with Volvo Genuine Coolant/Antifreeze, a 50/50 mix of water and antifreeze; never with water only, and never mix coolant types.</p>' +
      '<div class="row"><button type="button" class="quiet" data-dm-case="coolant-braking">It keeps coming back</button></div></div>';
  }
  function resultsHtml() {
    var q = st.q.trim(); if (!q) return "";
    var r = find(q);
    if (!r.length) return '<p class="hm-empty">No message in the manual matches "' + esc(q) + '". Type a few words as they show on the dash, like "coolant", "service" or "tire".</p>';
    return '<div class="mn-kick"><span>MATCHES</span><span>' + r.length + "</span></div>" + r.map(function (x) { return msgHtml(x, true, "r"); }).join("");
  }
  function render(api) {
    API = api;
    var inp = $("dmIn"), box = $("dmRes"), all = $("dmAll"); if (!inp || !box || !all) return;
    if (inp.value !== st.q) inp.value = st.q;
    box.innerHTML = resultsHtml();
    var want = st.want; st.want = null;
    var wantX = want && byId(want);
    all.innerHTML = '<div class="mn-kick"><span>BY SYSTEM</span><span>' + list().length + " messages</span></div>" + groups().map(function (g) {
      var open = wantX && wantX.sys === g.sys, top = g.rows[0], s = SEV[top.sev] || SEV.info;
      return '<details class="dm-sys" data-sys="' + esc(g.sys) + '"' + (open ? " open" : "") + '><summary class="dm-sum"><span class="dm-b"><span class="dm-m">' + esc(g.sys + (g.opt ? " (if fitted)" : "")) + '</span><span class="dm-s">' + g.rows.length + (g.rows.length === 1 ? " message" : " messages") + "</span></span>" +
        (top.sev !== "info" ? '<span class="pill ' + s[0] + '">' + s[1] + "</span>" : "") + '<span class="dm-pm" aria-hidden="true"></span></summary><div class="dm-rows">' +
        (g.sys === COOL ? coolNote() : "") + g.rows.map(function (x) { return msgHtml(x, false, "s"); }).join("") + "</div></details>";
    }).join("");
    if (wantX) {
      var d = all.querySelector('details.dm-msg[data-dm="' + wantX.id + '"]');
      if (d) { d.open = true; if (d.scrollIntoView) try { d.scrollIntoView({ block: "start" }); } catch (e) {} }
    }
  }
  /* "It keeps coming back": Problem cases with the message filled in */
  function toCase(api, id) {
    var x = byId(id), o;
    if (id === "coolant-braking") o = { what: "Something else", text: 'The dash shows "Coolant level low". It shows when I slow down or brake harder than usual. ', when: ["Braking"] };
    else if (x) o = { what: "Something else", text: 'The dash shows "' + x.m.replace(/\//g, " ") + '" (' + x.sys + "). It keeps coming back. It shows when: " };
    else return;
    if (window.V60_CASES && window.V60_CASES.prefill) window.V60_CASES.prefill(o);
    api.go("cases");
  }

  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "dashmsg",
    tabs: [{ id: "dashmsg", section: "trouble", label: "A message on the dash", order: 15, html:
      '<section><h2>A message on the dash</h2><p class="lede">Every message Volvo\'s 2016 V60 manual prints for the driver display: what it means, what to do, and the page. Type a few words of the message as it shows.</p>' +
      '<form class="askbar light" id="dmForm" role="search"><label for="dmIn" class="sr">Search the messages</label><input id="dmIn" type="search" placeholder="Coolant, service required, tire…" autocomplete="off" enterkeyhint="search"><button type="submit">Find</button></form>' +
      '<p class="status">The words are Volvo\'s. Stop, Soon and Info are this app\'s grouping of Volvo\'s wording. "(if fitted)": the manual lists the system as an option, and this car\'s options are not confirmed.</p></section>' +
      '<div id="dmRes" class="dm-list" aria-live="polite"></div><div id="dmAll" class="dm-list"></div>' }],
    init: function (api) {
      API = api;
      var p = $("p-dashmsg"); if (!p) return;
      p.addEventListener("input", function (e) {
        if (!e.target || e.target.id !== "dmIn") return;
        clearTimeout(st.tm); st.tm = setTimeout(function () { st.q = ($("dmIn").value || "").trim(); var b = $("dmRes"); if (b) b.innerHTML = resultsHtml(); }, 120);
      });
      p.addEventListener("submit", function (e) { if (e.target && e.target.id === "dmForm") { e.preventDefault(); st.q = ($("dmIn").value || "").trim(); var b = $("dmRes"); if (b) b.innerHTML = resultsHtml(); try { $("dmIn").blur(); } catch (er) {} } });
      p.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-dm-case]"); if (b) toCase(api, b.getAttribute("data-dm-case")); });
    },
    render: function (api, tab) { if (tab === "dashmsg") render(api); },
    jump: function (api, kind, id) { if (kind !== "msg") return false; st.want = byId(id) ? id : null; api.go("dashmsg"); return true; },
    clean: function (v) { return v == null ? null : v; }
  });
  window.V60_DASH = { find: find, byId: byId, sysName: sysName };
})();
