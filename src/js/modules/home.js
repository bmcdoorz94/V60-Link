/* Home and Maintenance (2026-11-26, Kyle chose the "status board" mock-up): the app as an owner's reference.
   Home: what is wrong with the car now, the top of what is coming due on Volvo's schedule, then the four branches.
   Maintenance (tab "maint", a page under Care): every scheduled item against the service log, with the log itself.
   Care's "Due now and soon" fold (manual.js) draws the whole due list with window.V60_HOME.due(api); Home draws its
   top rows with the same function, so the two never differ.
   manual.js owns the "car" tab and asks window.V60_HOME.html(api) for its content. */
(function () {
  var API = null;
  function esc(s) { return API ? API.esc(s) : String(s); }
  function fmt(n) { return API ? API.fmt(n) : String(n); }

  /* ---------- the schedule: Volvo's items against the log ---------- */
  function interval(it) {
    var p = [];
    if (it.key === "airfilter") return "40k · 80k · 120k mi";
    if (it.key === "plugs") return "60k · 120k mi";
    if (it.mi) p.push(fmt(it.mi) + " mi");
    if (it.mo) p.push(it.mo % 12 ? it.mo + " months" : (it.mo / 12) + (it.mo === 12 ? " year" : " years"));
    return p.join(" or ");
  }
  /* one row per scheduled item: rank (lower = more urgent), pill class and label, a short line */
  function sched(api) {
    var odo = api.odoEst ? api.odoEst().miles : api.state.odo;
    return api.ITEMS.filter(function (it) { return it.mi || it.mo; }).map(function (it) {
      var s = api.statusFor(it), last = api.lastFor(it.key), due = api.dueWithin ? api.dueWithin(it, 0, 0) : null, r;
      if (s.cls === "over") r = { rank: 0, pill: "bad", label: "Overdue", line: s.detail };
      else if (s.cls === "soon") r = { rank: 2, pill: "watch", label: "Due soon", line: s.detail };
      else if (s.cls === "ok") r = { rank: 4, pill: "ok", label: "On track", line: s.detail };
      else if (!last && due && (it.key === "timingbelt" || it.key === "accbelt")) r = { rank: 1, pill: "bad", label: "Due", line: "No record. " + due.replace(/^No record, and /, "").replace(/^./, function (c) { return c.toUpperCase(); }) + "." };
      else if (!last) r = { rank: 3, pill: "watch", label: "No record", line: "Not on your log." + (it.mi && odo != null && odo >= it.mi ? " The car is past " + fmt(it.mi) + " miles" + (api.odoEst && api.odoEst().est ? " (estimated)" : "") + "." : "") };
      if (!last && window.V60_HISTORY) { var hn = window.V60_HISTORY.note(it.key); if (hn) r.line = (r.line ? r.line + " " : "") + hn; }
      else r = { rank: 5, pill: "none", label: s.label, line: "" };
      r.it = it; r.last = last; r.interval = interval(it);
      return r;
    }).sort(function (a, b) { return a.rank - b.rank; });
  }
  function lastLine(api, last) { return last ? "Last: " + last.date + " at " + fmt(last.miles) + " mi" + (last.src === "carfax" ? " (CARFAX)" : "") : ""; }

  /* ---------- the car's history before you (CARFAX, data/history.js) ---------- */
  function histHtml() {
    var H = window.V60_HISTORY; if (!H || !H.has()) return "";
    var recs = H.records(), un = H.unmentioned(), rd = H.read();
    return '<section class="hm-sec hm-hist"><div class="mn-kick"><span>SERVICE HISTORY ON CARFAX</span><span>' + recs.length + " RECORDS</span></div>" +
      '<p class="status">CARFAX lists ' + recs.length + " record" + (recs.length === 1 ? "" : "s") + " from " + esc(recs[recs.length - 1].date.slice(0, 4)) + " to " + esc(recs[0].date.slice(0, 4)) + ". A dealer's numbered service is named, not itemized. " +
      (un.length ? "None of the records mentions " + esc(un.length > 1 ? un.slice(0, -1).join(", ") + " or " + un[un.length - 1] : un[0]) + ". " : "") +
      "Lines that name an item (oil, spark plugs, brakes, tires) count toward the schedule above, marked (CARFAX); your own log wins. Kept on your PC and this device only.</p>" +
      '<details class="hm-rest"><summary>All ' + recs.length + " records</summary>" + recs.map(function (r) {
        return '<div class="hm-row hm-static"><span class="hm-b"><span class="hm-t">' + esc(r.shop) + '</span><span class="hm-i mono">' + esc(r.date + (r.miles != null ? " · " + fmt(r.miles) + " mi" : "")) + '</span><span class="hm-s">' + esc(r.lines.join(". ")) + ".</span></span></div>";
      }).join("") + "</details>" +
      '<p class="status">Source: ' + esc(H.title) + (rd ? ", read " + esc(rd) : "") + ". CARFAX only has what shops and offices report to it.</p></section>";
  }

  /* ---------- home ---------- */
  /* what is wrong now: Health's findings, minus the schedule (which has its own list) and minor reminders */
  function nowList(api) {
    var names = api.ITEMS.map(function (i) { return i.name.toLowerCase(); });
    return api.computeHealth().actions.filter(function (a) {
      if (a.sev < 40) return false;
      var t = String(a.text || "").toLowerCase();
      if (/^no record of /.test(t)) return false;
      return !names.some(function (n) { return t.indexOf(n + " is overdue") === 0 || t.indexOf(n + " is due soon") === 0; });
    });
  }
  function row(jump, title, line, pill, label) {
    return '<button type="button" class="hm-row" data-jump="' + esc(jump) + '"><span class="hm-b"><span class="hm-t">' + esc(title) + "</span>" + (line ? '<span class="hm-s">' + esc(line) + "</span>" : "") + '</span><span class="pill ' + pill + '">' + esc(label) + "</span></button>";
  }
  /* the four branches as cards (Kyle, 2026-11-28): name, one plain line, same names and colours as the bar */
  var CARDS = [["care", "Care", "tab:care"], ["fix", "Fix", "tab:fix"], ["car", "The car", "tab:thecar"], ["papers", "Papers", "tab:papers"]];
  function cardsHtml() {
    var T = window.V60_TREE, root = { care: "care", fix: "fix", car: "thecar", papers: "papers" };
    return '<nav class="hm-brs" aria-label="Sections of the app">' + CARDS.map(function (c) {
      var n = T && T.node ? T.node(root[c[0]]) : null;
      return '<button type="button" class="hm-br" data-br="' + c[0] + '" data-jump="' + c[2] + '"><span class="hm-brn">' + esc(c[1]) + '</span><span class="hm-brd">' + esc(n && n.d ? n.d : "") + '</span><span class="hm-bra" aria-hidden="true">→</span></button>';
    }).join("") + "</nav>";
  }
  var NOW_SHOWN = 4, DUE_SHOWN = 3;
  function nowRow(a) { return row(a.jump || "tab:maint", a.text, "", a.sev >= 80 ? "bad" : "watch", a.sev >= 80 ? "Look into" : "Watch"); }
  /* what is coming due (Kyle, 2026-11-28): one list, Volvo's schedule against the log. Care's "Due now and soon" fold shows
     all of it; Home shows its top rows. A row opens the item in Plan & shop (check it, do it, have it done, ask Claude)
     where the catalog has one, else Maintenance. */
  function dueList(api) { return sched(api).filter(function (r) { return r.rank < 4; }); }
  function dueJump(r) {
    var e = ((window.V60_SHOP_DATA || {}).items || []).filter(function (x) { return x.sched === r.it.key; })[0];
    return e ? "shop:" + e.id : "tab:maint";
  }
  function dueHtml(api, limit) {
    var all = dueList(api), due = limit ? all.slice(0, limit) : all, h = "";
    if (api.state.odo == null) h += row("tab:maint", "Enter your odometer", "Type the miles in the box at the top so intervals can be checked.", "watch", "Needed");
    h += due.length ? due.map(function (r) { return row(dueJump(r), r.it.name, r.interval + ". " + (r.last ? lastLine(api, r.last) + ". " : "") + r.line, r.pill, r.label); }).join("") : '<p class="hm-empty">Everything on Volvo\'s schedule is on track.</p>';
    var oe = api.odoEst ? api.odoEst() : null;
    if (oe && oe.est) h += '<p class="status hm-est">Miles: about <b class="mono">' + esc(fmt(oe.miles)) + "</b>, estimated from recorded drives since your last reading.</p>";
    return h;
  }
  function homeHtml(api) {
    var now = nowList(api).sort(function (a, b) { return b.sev - a.sev; }), all = dueList(api), h = '<div class="hm">';
    h += '<!--hm-link--><div id="hmSearch" class="hm-slot" data-slot="search"></div>';
    h += '<section class="hm-sec"><div class="mn-kick"><span>ON THE CAR NOW</span></div>';
    if (now.length) {
      h += now.slice(0, NOW_SHOWN).map(nowRow).join("");
      if (now.length > NOW_SHOWN) h += '<details class="hm-rest"><summary>' + (now.length - NOW_SHOWN) + " more</summary>" + now.slice(NOW_SHOWN).map(nowRow).join("") + "</details>";
    } else h += '<p class="hm-empty">Nothing urgent on record. A health check on Link reads the car\'s codes and warning lights.</p>';
    h += "</section>";
    if (window.V60_DRIVES && window.V60_DRIVES.homeHtml) h += window.V60_DRIVES.homeHtml(api);
    if (window.V60_RECO) h += window.V60_RECO.homeHtml(api);
    h += '<section class="hm-sec" id="hmDue"><div class="mn-kick"><span>COMING DUE</span><span>VOLVO 2016 SCHEDULE</span></div>' + dueHtml(api, DUE_SHOWN);
    h += '<button type="button" class="mn-link hm-more" data-jump="fold:due">' + (all.length > DUE_SHOWN ? "See all " + all.length + " in Care" : "Schedule and service log in Care") + "</button></section>";
    h += '<div id="hmDraw" class="hm-slot" data-slot="drawing"></div>';
    h += '<button type="button" class="hm-sos" data-jump="tab:fix"><span class="mn-sosi" aria-hidden="true"></span><span class="hm-b"><span class="hm-t">Something\'s wrong with the car</span><span class="hm-s">Warning lights, noises, codes. Red lights first: Volvo\'s manual says stop for those.</span></span></button>';
    h += cardsHtml();
    h += '<div class="row hm-foot"><button type="button" class="quiet" data-jump="tab:index">Index: every page</button></div>' +
      '<p class="status">Facts come from Volvo\'s 2016 owner\'s manual, maintenance schedule and bulletins. Each page lists its sources.</p>';
    return h + "</div>";
  }

  /* ---------- Maintain ---------- */
  function renderMaint(api) {
    var el = api.$("mtBody"); if (!el) return;
    var rows = sched(api), st = api.state, oe = api.odoEst ? api.odoEst() : { est: false }, h = "";
    h += '<p class="status">' + (st.odo != null ? (oe.est ? "At about <b class=\"mono\">" + fmt(oe.miles) + " mi</b>, estimated from recorded drives. " : "At <b class=\"mono\">" + fmt(st.odo) + " mi</b>. ") : "No odometer reading yet. ") + (window.V60_HISTORY && window.V60_HISTORY.has() ? "Your log and the car's CARFAX history count; anything on neither shows as No record.</p>" : "Anything not on your log shows as No record.</p>");
    h += '<div class="row"><button type="button" data-jump="tab:records">Log a service</button><button type="button" class="quiet" data-jump="tab:glove">Add a receipt</button></div>';
    h += '<section class="hm-sec"><div class="mn-kick"><span>REPLACE ON SCHEDULE</span></div>' + rows.map(function (r) {
      return '<div class="hm-row hm-static"><span class="hm-b"><span class="hm-t">' + esc(r.it.name) + (r.it.verify ? ' <span class="tag verify">verify</span>' : "") + '</span><span class="hm-i mono">' + esc(r.interval) + "</span>" +
        '<span class="hm-s">' + esc([lastLine(api, r.last), r.line].filter(Boolean).join(". ")) + "</span>" +
        '<details class="hm-note"><summary>Volvo\'s note</summary><p>' + esc(r.it.note) + "</p>" + (vrow(r.it.key) ? "<p>Volvo\'s schedule: " + esc(vquote(vrow(r.it.key))) + ' <button type="button" class="mn-link" data-jump="tab:vsched">See the rows</button></p>' : "") + (mechFor(r.it.key) ? "<p>Your mechanic (" + esc(MECH_DATE) + "): " + esc(mechFor(r.it.key).shop) + "</p>" : "") + "</details></span>" + '<span class="pill ' + r.pill + '">' + esc(r.label) + "</span></div>";
    }).join("") + "</section>";
    var trans = api.lastFor("trans"), cool = api.ITEMS.filter(function (i) { return !i.mi && !i.mo; });
    h += '<section class="hm-sec"><div class="mn-kick"><span>CHECK ONLY</span></div>' +
      cool.map(function (it) { var l = api.lastFor(it.key); return '<div class="hm-row hm-static"><span class="hm-b"><span class="hm-t">' + esc(it.name) + '</span><span class="hm-s">' + esc((l ? lastLine(api, l) + ". " : "") + it.note) + '</span></span><span class="pill none">Check</span></div>'; }).join("") +
      '<div class="hm-row hm-static"><span class="hm-b"><span class="hm-t">Automatic transmission fluid</span><span class="hm-s">' + esc((trans ? lastLine(api, trans) + ". " : "") + "Volvo AW1. Volvo publishes no fixed interval for normal driving.") + '</span></span><span class="pill none">Check</span></div>' +
      row("tab:records", "Oil level", (st.oil || []).length ? (st.oil.length + " check" + (st.oil.length === 1 ? "" : "s") + " logged. The level is read in the driver display; there is no dipstick.") : "No checks logged yet. The level is read in the driver display; there is no dipstick.", "none", "Log") +
      "</section>";
    h += histHtml();
    h += '<p class="status">Source: <button type="button" class="mn-link" data-jump="tab:vsched">Volvo 2016 US maintenance schedule</button>; Volvo 2016 V60 owner\'s manual (coolant, transmission fluid).</p>';
    el.innerHTML = h;
  }

  /* ---------- Volvo's 2016 schedule, as printed (tab "vsched") ----------
     The PDF (V60_SOURCES.ms) opens blank in some iPhone browsers, so every link to it lands here first: the rows that
     apply to this car's engine (engine code 40, one of Volvo's "A2/26/40/49: 4-cylinder" engines), word for word, with the
     printed page and footnote, then the PDF. Read from Volvo's PDF on 2026-11-27. */
  var EVERY = "Every 10,000 mi, 10,000 to 150,000";
  var VROWS = [
    { key: "oil", row: "Engine oil and filter, replace", at: EVERY, page: 15 },
    { key: "airfilter", row: "Engine Air cleaner (ACL), clean the air cleaner housing/replace filter (engines A2/26/40/49: 4-cylinder, engine 61: 5-cylinder)", at: "40,000 · 80,000 · 120,000 mi", page: 15, fn: "B" },
    { key: "plugs", row: "Spark plugs, replace (engines A2/26/40/49: 4-cylinder)", at: "60,000 · 120,000 mi", page: 15 },
    { key: "coolant", row: "Engine coolant check & adjust antifreeze rating & anti-corrosion agent", at: EVERY, page: 16 },
    { key: "accbelt", row: "Accessory drive belt, belt tensioner & idler pulley, replace (engines A2/26/40/49: 4-cylinder, engines 90/A9: 6-cylinder)", at: "150,000 mi", page: 16, fn: "D" },
    { key: "timingbelt", row: "Timing belt tensioner & idler pulley, replace (engines A2/26/40/49: 4-cylinder only)", at: "150,000 mi", page: 16, fn: "D" },
    { key: "cabin", row: "Cabin air filter, replace", at: "20,000 · 40,000 · 60,000 · 80,000 · 100,000 · 120,000 · 140,000 mi", page: 18, fn: "H" },
    { key: "brakefluid", row: "Brake fluid, replace", at: "40,000 · 80,000 · 120,000 mi", page: 18, fn: "I" },
    { key: "brakes", row: "Brake pads/discs, check", at: EVERY, page: 18 },
    { key: "trans", row: "Automatic transmission fluid level, check/adjust", at: "50,000 · 100,000 · 150,000 mi", page: 17, fn: "F" }
  ];
  var VFN = {
    B: "May be necessary to change more frequently when driving in dusty/dirty areas.",
    D: "Replace at 150,000 miles/240,000 kilometers or 10 years, whichever comes first.",
    F: "Check automatic transmission fluid level only if an external leak is identified. Volvo recommends changing transmission fluid every 50,000 miles/80,000 kilometers, only on vehicles used for towing, or when a message appears in the instrument panel text window.",
    H: "Recommended to replace at least once a year or more often in heavy traffic or dirty/dusty areas.",
    I: "Recommended to replace every 3 years or 40,000 miles (if driven in mountainous areas or humid climates \u2013 every one year) at owner's request."
  };
  /* ---------- your mechanic's advice (Kyle's notes from the shop, 2026-11-28), next to Volvo's schedule ----------
     Kyle asked for it in Care beside Volvo's rows. The shop's words are Kyle's shorthand; "volvo" is the printed row. The
     shop's name is kept off this public repo. A row with key also shows in that item's note in Maintenance. */
  var MECH_DATE = "28 Nov 2026";
  var MECH = [
    { key: "oil", t: "Engine oil first", shop: "With no service records, start with an oil change, then keep up with maintenance.", volvo: "Oil and filter every 10,000 mi (schedule p. 15).", v: ["ok", "Agrees"] },
    { key: "plugs", t: "Spark plugs", shop: "Every 30,000 mi.", volvo: "At 60,000 and 120,000 mi (schedule p. 15).", v: ["info", "Twice as often"] },
    { key: "trans", t: "Transmission fluid", shop: "Drain and fill every 30,000 mi. The Aisin automatic runs really well.", volvo: "No change in normal driving. Every 50,000 mi only if you tow, or when a message asks (schedule p. 17).", v: ["info", "More than Volvo"] },
    { key: "brakefluid", t: "Brakes", shop: "Every 3 years or 35,000 mi.", volvo: "Brake fluid every 3 years or 40,000 mi, every year in humid climates or mountains; pads and discs checked every 10,000 mi (schedule p. 18).", v: ["ok", "About the same"] },
    { key: null, t: "Fluids", shop: "Factory-spec (OE) fluids only, to avoid carbon and sludge. Don't use quick-lube chains.", volvo: "The owner's manual names each fluid's specification (pp. 383–385).", v: ["ok", "Agrees"] },
    { key: null, t: "Inspection, PCV valve, borescope", shop: "A post-purchase inspection, the PCV valve, and a borescope (a small camera inside the engine).", volvo: "Not on Volvo's schedule. The PCV valve fits the lead for your check-engine codes (P0171, P0507); a lead, not a diagnosis.", v: ["none", "Extra"] },
    { key: "timingbelt", t: "Timing belt (the shop didn't mention it)", shop: "Not in your notes.", volvo: "Replace at 150,000 mi or 10 years, whichever comes first (schedule p. 16). A 2016 car reaches 10 years in 2026, and no belt change is on record. Ask them to quote it.", v: ["watch", "Ask them"] }
  ];
  function mechFor(key) { return MECH.filter(function (m) { return m.key === key; })[0] || null; }
  function mechHtml() {
    return '<section class="hm-sec hm-mech"><div class="mn-kick"><span>YOUR MECHANIC SAYS</span><span>' + esc(MECH_DATE.toUpperCase()) + "</span></div>" +
      MECH.map(function (m) {
        return '<div class="hm-row hm-static"><span class="hm-b"><span class="hm-t">' + esc(m.t) + '</span><span class="hm-s"><b>Mechanic:</b> ' + esc(m.shop) + '</span><span class="hm-s"><b>Volvo:</b> ' + esc(m.volvo) + '</span></span><span class="pill ' + m.v[0] + '">' + esc(m.v[1]) + "</span></div>";
      }).join("") +
      '<p class="status">From your notes after talking to the shop. Doing something more often than Volvo asks does no harm; it costs more. Volvo\'s schedule is the minimum. <button type="button" class="mn-link" data-jump="tab:vsched">Volvo\'s rows</button></p></section>';
  }
  function vrow(key) { return VROWS.filter(function (r) { return r.key === key; })[0] || null; }
  function vquote(r) { return "\u201c" + r.row + "\u201d" + (r.fn ? ", footnote " + r.fn + ": \u201c" + VFN[r.fn] + "\u201d" : "") + " (page " + r.page + (r.fn ? ", footnote on page 19" : "") + ")"; }
  function renderVsched(api) {
    var el = api.$("vsBody"); if (!el) return;
    var S = (window.V60_SOURCES || {}).ms;
    el.innerHTML = '<p class="status">The rows of Volvo\'s 2016 US/Canada maintenance schedule that apply to this car. Its engine is code 40 in Volvo\'s bulletins, one of the schedule\'s \u201cA2/26/40/49: 4-cylinder\u201d engines. Wording as printed; page numbers are the booklet\'s own.</p>' +
      '<section class="hm-sec"><div class="mn-kick"><span>SERVICE OPERATION</span><span>SCHEDULED AT</span></div>' + VROWS.map(function (r) {
        return '<div class="hm-row hm-static" id="vs-' + r.key + '"><span class="hm-b"><span class="hm-t">' + esc(r.row) + "</span>" +
          (r.at ? '<span class="hm-i mono">' + esc(r.at) + "</span>" : "") +
          (r.fn ? '<span class="hm-s">' + esc(r.fn + ": " + VFN[r.fn]) + "</span>" : "") +
          '<span class="hm-s">Page ' + r.page + (r.fn ? ", footnote on page 19" : "") + "</span></span></div>";
      }).join("") + "</section>" +
      '<p class="status">The schedule gives no time limit for the other rows; the months in Maintenance come from the owner\'s manual where it gives them.</p>' +
      (S ? '<p class="status">Source: <a data-direct href="' + esc(S[1]) + '" target="_blank" rel="noopener">' + esc(S[0]) + "</a> (PDF, 5 pages). If it opens blank on the phone, open it on a computer.</p>" : "");
  }

  /* ---------- Settings: sync, backup, detail level (moved here from the Cases page) ---------- */
  var DEPTH = [["short", "Short"], ["det", "Detailed"], ["mech", "Mechanic"]];
  function renderSettings(api) {
    var el = api.$("setBody"); if (!el) return;
    var dp = (api.mod("story") || {}).depth || "det";
    el.innerHTML = '<div id="syncBox" class="syncbox"></div>' +
      '<section class="card"><h3>Detail level</h3><p class="status">How much each lesson and explanation says.</p><div class="seg" role="group" aria-label="Detail level">' +
      DEPTH.map(function (x) { return '<button type="button" data-sdepth="' + x[0] + '" aria-pressed="' + (dp === x[0]) + '">' + x[1] + "</button>"; }).join("") + "</div></section>" +
      '<p class="status">Your data is saved on this device in this browser. Sync keeps every device the same.</p>';
    if (window.V60_SYNC && window.V60_SYNC.renderBox) window.V60_SYNC.renderBox();
  }

  window.V60_HOME = { html: function (api) { API = api; return homeHtml(api); }, schedule: function (api) { return sched(api); },
    due: function (api, limit) { API = api; return dueHtml(api, limit); }, dueCount: function (api) { return dueList(api).length; }, mech: function (api) { API = api; return mechHtml(); }, vrow: function (k) { var r = vrow(k); return r ? { row: r.row, at: r.at, page: r.page, fn: r.fn ? VFN[r.fn] : null, quote: vquote(r) } : null; } };

  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "home",
    tabs: [{ id: "maint", section: "maint", label: "Maintain", order: 1, html: '<section><h2>Maintenance</h2><p class="lede">Volvo\'s 2016 schedule against your service log.</p><div id="mtBody"></div></section>' },
      { id: "vsched", section: "maint", label: "Volvo's 2016 schedule", order: 98, hidden: true, html: '<section><h2>Volvo\'s 2016 schedule</h2><p class="lede">The printed rows for this car, with page numbers.</p><div id="vsBody"></div></section>' },
      { id: "settings", section: "car", label: "Settings", order: 99, hidden: true, html: '<section><h2>Settings</h2><p class="lede">Sync, backup and how much detail the app shows.</p><div id="setBody"></div></section>' }],
    init: function (api) {
      API = api;
      /* every link to Volvo's schedule PDF opens the in-app rows instead (the PDF opens blank in some iPhone browsers) */
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[href]"), S = (window.V60_SOURCES || {}).ms;
        if (!a || !S || a.hasAttribute("data-direct") || a.getAttribute("href") !== S[1]) return;
        e.preventDefault(); api.jump("tab:vsched");
      }, true);
      document.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("[data-sdepth]"); if (!b) return;
        var d = api.mod("story") || {}; d.depth = b.getAttribute("data-sdepth"); api.setMod("story", d); api.save(); renderSettings(api);
      });
    },
    render: function (api, tab) { API = api; if (tab === "maint") renderMaint(api); else if (tab === "settings") renderSettings(api); else if (tab === "vsched") renderVsched(api); },
    clean: function (v) { return v && typeof v === "object" ? v : null; }
  });
})();
