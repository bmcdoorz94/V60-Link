  /* ---------------- Hidden readings (Kyle, 2026-12-18: "Hooking up to my car with advanced functionality") ----------------
     Volvo's own data IDs are not published for this car, so the page asks each computer on the high-speed bus which ones
     it answers to: UDS service 22 (ISO 14229 ReadDataByIdentifier) for one ID after another. Reads only: nothing here can
     write, start a routine or open a session. Safeguards: the engine must be running (the battery reads low) and the car
     standing still, checked before every block of 256 IDs; the block F1xx is never asked (it holds the VIN and serial
     numbers) and a reply that is text is kept only as "text", without its content.
     1. Find: a first pass over the blocks most likely to hold live data (the order is a guess, not Volvo's list), then, if
        asked again, the rest. It can be stopped and goes on where it left off.
     2. Watch: the found readings are read over and over, first with everything still, then while Kyle does one thing
        (turns the wheel, presses the brake, revs). The ones that moved come first; he names them.
     3. A named reading can be a gauge (live_extra.js, gaugeList). Its number is raw: no scale is invented.
     Saved under mod "live".find: {mods: {"7E0": {done: [block...], got: {"1E1C": {l: bytes, n: name, t: text}}}}}. */
  var FIND_MODS = [["7E0", "7E8", "Engine"], ["7E1", "7E9", "Transmission"], ["760", "768", "Brakes"], ["726", "72E", "Body"]];
  var find = { busy: null, stop: false, quiet: false, digit: true, mod: "7E0", msg: "", edit: null, w: null,
    quick: [0x40, 0x1E, 0x03, 0x04, 0x05, 0x09, 0x11, 0x16, 0x2B, 0x33, 0xD1, 0xDD, 0xDE, 0xF4] };
  function hex4(n) { return ("000" + n.toString(16).toUpperCase()).slice(-4); }
  function findMod(req) { return FIND_MODS.filter(function (m) { return m[0] === req; })[0]; }
  function findData(req) { var d = data(); d.find = d.find || { mods: {} }; return d.find.mods[req] = d.find.mods[req] || { done: [], got: {} }; }
  function findSay(t) { find.msg = t; $("findSt").textContent = t; }
  /* the next blocks to ask: the quick list first; once that is done, everything else */
  function findNext(req) {
    var done = findData(req).done, q = find.quick.filter(function (b) { return done.indexOf(b) < 0; }), all = [], b;
    if (q.length) return { blocks: q, deep: false };
    for (b = 0; b < 256; b++) if (b !== 0xF1 && done.indexOf(b) < 0) all.push(b);
    return { blocks: all, deep: true };
  }
  function findFail(t) { var e = new Error(t); e.find = true; return e; }
  function askHid(did, whole) {
    return cmd("22" + hex4(did) + (find.digit && !whole ? "1" : ""), 1500).then(function (raw) {
      if (/\?/.test(raw) && find.digit && !whole) { find.digit = false; return askHid(did); } /* the adapter does not take the reply count */
      var r = parseResponse(raw), out = null;
      Object.keys(r.ecus).forEach(function (h) { r.ecus[h].forEach(function (p) {
        if (p[0] === 0x62 && ((p[1] << 8) | p[2]) === did) out = { data: p.slice(3) };
        else if (p[0] === 0x7F && p[1] === 0x22 && p[2] !== 0x78 && !out) out = { neg: p[2] };
      }); });
      return out;
    }, function (e) { if (/timeout/i.test(e && e.message)) return null; throw e; });
  }
  function isText(b) { if (b.length < 5) return false; return b.filter(function (x) { return x >= 0x30 && x <= 0x5A; }).length >= b.length * 0.8; }
  function plain() { return cmd("ATCRA").catch(function () {}).then(function () { return cmd("ATSH7DF").catch(function () {}); }); }
  function address(m) { return cmd("ATSH" + m[0]).then(function () { return cmd("ATCRA" + m[1]); }); }
  /* standing still with the engine running, or it stops */
  function findGuard() {
    return plain().then(function () { return readPid(0x0D).catch(function () { return null; }); }).then(function (s) {
      if (!s) throw findFail("The engine computer did not answer. Check the ignition, then try again.");
      if (s[0] > 0) throw findFail("The car is moving. Park first, then tap again.");
      return readPid(0x0C).catch(function () { return null; });
    }).then(function (r) { if (!r || (r[0] * 256 + r[1]) / 4 < 300) throw findFail("Start the engine first, outdoors. The battery reads low with it off."); });
  }
  function findBlock(m, b, left) {
    var D = findData(m[0]), hits = [], silent = 0, i = 0, t0 = Date.now();
    function step() {
      if (find.stop) throw findFail("Stopped. It goes on from here next time.");
      if (i > 255) return null;
      var did = (b << 8) | i++;
      return askHid(did).then(function (a) {
        if (!a) { if (++silent >= 6) throw findFail(m[2] + " stopped answering."); }
        else {
          silent = 0;
          if (a.neg === 0x11 || a.neg === 0x7F) throw findFail(m[2] + " does not give out readings this way.");
          if (a.data) hits.push(did);
        }
        if (i % 32 === 0) { var per = (Date.now() - t0) / i, mins = Math.ceil((per * (256 - i) + per * 256 * left) / 60000); findSay(m[2] + ": " + (Object.keys(D.got).length + hits.length) + " readings found. About " + mins + " min left."); }
        return step();
      });
    }
    return findGuard().then(function () { return address(m); }).then(step).then(function () {
      /* read each hit again in full: its length, and whether it is text */
      return hits.reduce(function (p, did) {
        return p.then(function () { return sleep(40); }).then(function () { return askHid(did, true); }).then(function (a) {
          if (!a || !a.data || !a.data.length) return;
          var k = hex4(did), old = D.got[k] || {}; D.got[k] = { l: a.data.length, n: old.n || FIND_KNOWN[m[0] + ":" + k] || "", t: isText(a.data) ? 1 : 0 };
        });
      }, Promise.resolve());
    }).then(function () { D.done.push(b); });
  }
  /* two IDs read on this car's platform before (bridge/CLAUDE.md); the scale is unconfirmed, so the name says raw */
  var FIND_KNOWN = { "726:4028": "Battery charge (raw)", "726:402A": "Battery voltage (raw)" };
  function findWrap(kind, run) {
    if (!link || find.busy || deep.busy) return;
    find.busy = kind; find.stop = false; find.quiet = true; find.edit = null;
    if (live.on) { stopLive(); log("..", "recording stopped to look for hidden readings"); }
    var sim = link.name === "Simulated V60" ? link : null; if (sim && sim.park) sim.park(true);
    wake(true); renderFind();
    return run().catch(function (e) { findSay(e && e.find ? e.message : "Stopped: " + ((e && e.message) || e)); })
      .then(plain).catch(function () {}).then(function () { find.busy = null; find.quiet = false; if (sim && sim.park) sim.park(false); wake(false); api.save(); renderFind(); renderGset(); });
  }
  function findRun() {
    var m = findMod(find.mod), N = findNext(m[0]); if (!N.blocks.length) return;
    findWrap("find", function () {
      findSay("Asking " + m[2].toLowerCase() + "...");
      return N.blocks.reduce(function (p, b, i) { return p.then(function () { return findBlock(m, b, N.blocks.length - i - 1); }); }, Promise.resolve())
        .then(function () { var n = Object.keys(findData(m[0]).got).length; findSay("Done. " + m[2] + " has " + n + " reading" + (n === 1 ? "" : "s") + (N.deep ? "." : " in the likely places.") + (n ? " Next: Watch them move." : "")); });
    });
  }

  /* ---------- watch them move ---------- */
  function rawNum(b) { var v = 0; b.slice(0, 4).forEach(function (x) { v = v * 256 + x; }); return v; }
  var WATCH_MAX = 60;
  function findWatch() {
    var m = findMod(find.mod), got = findData(m[0]).got, ids = Object.keys(got).filter(function (k) { return !got[k].t; }).slice(0, WATCH_MAX); if (!ids.length) return;
    findWrap("watch", function () {
      var W = find.w = { req: m[0], still: true, v: {} }, pass = 0, end = Date.now() + 240000;
      function once() {
        return ids.reduce(function (p, k) {
          return p.then(function () { if (find.stop) throw findFail("Stopped. Tap a reading to name it."); return askHid(parseInt(k, 16), true); }).then(function (a) {
            if (!a || !a.data) return; var n = rawNum(a.data), q = W.v[k] = W.v[k] || { b0: n, b1: n, lo: n, hi: n };
            q.now = n; if (W.still) { q.b0 = Math.min(q.b0, n); q.b1 = Math.max(q.b1, n); } q.lo = Math.min(q.lo, n); q.hi = Math.max(q.hi, n);
          });
        }, Promise.resolve());
      }
      function loopW() {
        if (Date.now() > end) throw findFail("Stopped after 4 minutes. Tap a reading to name it.");
        if (pass === 3) { W.still = false; findSay("Now do one thing for 10 seconds: turn the wheel, press the brake, or rev gently. Then tap Stop."); }
        return once().then(function () { pass++; renderMoves(); return pass % 4 === 0 ? findGuard().then(function () { return address(m); }) : null; }).then(loopW);
      }
      findSay("Keep everything still for a moment...");
      return findGuard().then(function () { return address(m); }).then(loopW);
    });
  }
  /* how far a reading moved beyond its own jitter while nothing was touched */
  function moved(q) { var j = q.b1 - q.b0, m = Math.max(q.b0 - q.lo, q.hi - q.b1); return m > j * 0.5 + 1 ? m / (j + 1) : 0; }

  /* ---------- drawing ---------- */
  function renderMoves() {
    var W = find.w, box = $("findMoves"); if (!W || W.req !== find.mod) { box.innerHTML = ""; return; }
    var got = findData(W.req).got, L = Object.keys(W.v).map(function (k) { return { k: k, q: W.v[k], m: moved(W.v[k]) }; }).filter(function (x) { return x.m > 0; }).sort(function (a, b) { return b.m - a.m; }).slice(0, 8);
    box.innerHTML = W.still ? "" : "<h3>These moved</h3>" + (L.length ? '<ul class="fd-l">' + L.map(function (x) { return fdRow(x.k, got[x.k] || {}, x.q.now + " (" + x.q.lo + " to " + x.q.hi + ")"); }).join("") + "</ul>" : '<p class="status">Nothing has moved yet.</p>');
  }
  function fdRow(k, g, v) {
    if (find.edit === k && !find.busy) return '<li class="fd-e" data-k="' + k + '"><label class="clf">What is it?<input type="text" id="lk-fdName" maxlength="40" autocomplete="off" placeholder="e.g. Steering angle" value="' + esc(g.n || "") + '"></label><div class="row"><button type="button" data-fdsave="' + k + '">Save</button></div></li>';
    return '<li><button type="button" class="fd-b" data-fdname="' + k + '"><span><b>' + esc(g.n || "No name yet") + "</b><i>" + esc(find.mod + " " + k) + "</i></span><span>" + esc(v || "") + "</span></button></li>";
  }
  function renderFind() {
    /* a redraw keeps what is being typed */
    var old = $("fdName"), kept = old && find.edit && old.closest(".fd-e").getAttribute("data-k") === find.edit ? old.value : null;
    var D = findData(find.mod), N = findNext(find.mod), keys = Object.keys(D.got), named = keys.filter(function (k) { return D.got[k].n; }), busyF = !!find.busy;
    $("findMods").innerHTML = FIND_MODS.map(function (m) { return '<button type="button" data-fdmod="' + m[0] + '" aria-pressed="' + (m[0] === find.mod) + '"' + (busyF ? " disabled" : "") + ">" + m[2] + "</button>"; }).join("");
    $("findGo").hidden = busyF || !N.blocks.length; $("findGo").disabled = !link;
    $("findGo").textContent = !D.done.length ? "Find readings" : N.deep ? "Search the rest (long)" : "Go on searching";
    $("findWatch").hidden = busyF || !keys.length; $("findWatch").disabled = !link;
    $("findStop").hidden = !busyF;
    $("findSend").hidden = busyF || !keys.length || !deepPc();
    $("findSt").textContent = find.msg || (!link ? "Connect the adapter first." : keys.length ? keys.length + " readings found so far." : "Ready.");
    renderMoves();
    $("findNamed").innerHTML = named.length ? "<h3>Named</h3><ul class=\"fd-l\">" + named.map(function (k) { return fdRow(k, D.got[k], ""); }).join("") + '</ul><p class="status">Named readings can be gauges: Dashboard, Choose gauges and alerts. The numbers are raw.</p>' : "";
    if (kept != null && $("fdName")) $("fdName").value = kept;
  }
  function findSend() {
    var pc = deepPc(), d = data(); if (!pc || !d.find) return;
    var mods = FIND_MODS.map(function (m) { var g = (d.find.mods[m[0]] || {}).got || {}; return { req: m[0], name: m[2], ids: Object.keys(g).slice(0, 1500).map(function (k) { return { id: k, bytes: g[k].l, name: g[k].n || "", text: !!g[k].t }; }) }; }).filter(function (m) { return m.ids.length; });
    findSay("Sending to your PC...");
    fetch("https://" + pc + "/drives/deep", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "readings", date: new Date().toISOString(), modules: mods }) })
      .then(function (r) { findSay(r.ok ? "Claude has the list." : "Your PC did not take it."); }, function () { findSay("Your PC was not reachable. The list is saved here."); });
  }
  $("findGo").addEventListener("click", findRun);
  $("findWatch").addEventListener("click", findWatch);
  $("findStop").addEventListener("click", function () { find.stop = true; findSay("Stopping..."); });
  $("findSend").addEventListener("click", findSend);
  $("find").addEventListener("click", function (e) {
    var b = e.target.closest("button"), k; if (!b) return;
    if ((k = b.getAttribute("data-fdmod")) && !find.busy) { find.mod = k; find.msg = ""; find.edit = null; renderFind(); }
    else if ((k = b.getAttribute("data-fdname"))) { find.edit = k; if (find.busy) { find.stop = true; return; } renderFind(); var i = $("fdName"); if (i) i.focus(); }
    else if ((k = b.getAttribute("data-fdsave"))) { var g = findData(find.mod).got[k]; if (g) g.n = $("fdName").value.trim().slice(0, 40); find.edit = null; api.save(); renderFind(); renderGset(); }
  });
  /* the buttons follow the connection, as the deep scan does */
  new MutationObserver(function () { if (!find.busy) { find.msg = ""; renderFind(); } }).observe($("btnScan"), { attributes: true, attributeFilter: ["disabled"] });
  window.__lkFind = function () { if (!find.busy && !find.edit) renderFind(); renderGset(); };
