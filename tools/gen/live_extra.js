  /* ---------------- Garage additions: saved data ---------------- */
  function data() { var d = api.mod("live"); if (!d) { d = { trips: [], scans: [], runs: [] }; api.setMod("live", d); } return d; }
  function saveScan(r) {
    var d = data();
    d.scans.push({ date: r.date, mil: !!r.mil, codes: (r.codes || []).slice(0, 40), monitors: (r.monitors || []).slice(0, 12), freeze: r.freeze || null, since: r.since || {}, sim: !!(link && link.name === "Simulated V60") });
    if (d.scans.length > 30) d.scans.shift();
    api.save(); api.updateHud();
  }
  function fmtDur(s) { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function renderHistory() {
    var d = data();
    $("trips").innerHTML = d.trips.length ? d.trips.slice().reverse().slice(0, 8).map(function (t) {
      return '<li><span class="pill info">' + esc(String(t.date).slice(5, 10)) + "</span><b>" + t.mi.toFixed(1) + " mi in " + fmtDur(t.dur) + (t.sim ? " (simulated)" : "") + '</b><span class="d">Top ' + Math.round(t.maxMph) + " mph · moving average " + Math.round(t.avgMph) + " mph · idling " + Math.round(t.idlePct) + "%" + (isNum(t.maxCoolF) ? " · coolant peak " + Math.round(t.maxCoolF) + " °F" : "") + (isNum(t.ltft) ? " · long-term trim " + t.ltft.toFixed(1) + "%" : "") + "</span></li>";
    }).join("") : '<li><span class="pill info">None</span><span>Record a drive to log a trip.</span></li>';
    $("scans").innerHTML = d.scans.length ? d.scans.slice().reverse().slice(0, 8).map(function (s) {
      var nr = (s.monitors || []).filter(function (m) { return !m.ready; }).length, codes = (s.codes || []).map(function (c) { return c.code + " (" + c.kind + ")"; });
      return '<li><span class="pill ' + (s.mil ? "bad" : (codes.length ? "watch" : "ok")) + '">' + (s.mil ? "Light on" : (codes.length ? "Codes" : "Clean")) + "</span><b>" + esc(String(s.date).slice(0, 10)) + (s.sim ? " (simulated)" : "") + '</b><span class="d">' + (codes.length ? esc(codes.join(", ")) : "No codes") + " · " + nr + " monitor" + (nr === 1 ? "" : "s") + " not ready" + (s.freeze ? " · freeze frame from " + esc(s.freeze.dtc) + ": " + esc(s.freeze.values.map(function (v) { return v[0] + " " + v[1]; }).join(", ")) : "") + "</span></li>";
    }).join("") : '<li><span class="pill info">None</span><span>Save a health check to start the history.</span></li>';
  }

  /* ---------------- gauge cluster ---------------- */
  var DIALS = [
    { k: "rpm", n: "RPM", pids: [0x0C], lo: 0, hi: 7000, hot: 6000, v: function (r) { return r[0x0C]; }, f: function (v) { return Math.round(v / 10) * 10; } },
    { k: "spd", n: "mph", pids: [0x0D], lo: 0, hi: 130, v: function (r) { return isNum(r[0x0D]) ? r[0x0D] * 0.621371 : null; }, f: function (v) { return Math.round(v); } },
    { k: "boost", n: "boost psi", pids: [0x0B, 0x33], lo: -15, hi: 22, v: function (r) { return isNum(r[0x0B]) && isNum(lastBaro) ? (r[0x0B] - lastBaro) * 0.145038 : null; }, f: function (v) { return v.toFixed(1); } },
    { k: "cool", n: "coolant °F", pids: [0x05], lo: 100, hi: 260, hot: 230, v: function (r) { return isNum(r[0x05]) ? r[0x05] * 1.8 + 32 : null; }, f: function (v) { return Math.round(v); } },
    { k: "volt", n: "volts", pids: [0x42], lo: 10, hi: 16, v: function (r) { return r[0x42]; }, f: function (v) { return v.toFixed(1); } },
    { k: "ltft", n: "LT fuel trim %", pids: [0x07], lo: -25, hi: 25, hot: 10, abs: true, v: function (r) { return r[0x07]; }, f: function (v) { return (v > 0 ? "+" : "") + v.toFixed(1); } }
  ];
  var lastBaro = null;
  function activeDials() { return DIALS.filter(function (g) { return g.pids.every(function (p) { return live.sel[p] && pidSupported(p); }); }); }
  function renderCluster() {
    var ds = activeDials();
    $("cluster").innerHTML = ds.length ? ds.map(function (g) {
      return '<div class="dial"><svg viewBox="0 0 120 92" aria-hidden="true"><path class="dtrack" d="M17 84 A50 50 0 1 1 103 84" pathLength="100"/><path class="dfill" id="lk-df-' + g.k + '" d="M17 84 A50 50 0 1 1 103 84" pathLength="100" stroke-dasharray="0 100"/></svg><div class="dv" id="lk-dv-' + g.k + '">--</div><div class="dl">' + esc(g.pids.length === 1 && window.V60_CB && !window.V60_CB.decoded("pid:" + hex2(g.pids[0])) ? "PID " + hex2(g.pids[0]) : g.n) + "</div></div>";
    }).join("") : '<p class="status">Connect and pick channels such as RPM, speed, coolant or intake pressure to see gauges.</p>';
  }
  function updateDials(row) {
    driveUpdate(row);
    activeDials().forEach(function (g) {
      var v = g.v(row); if (!isNum(v)) return;
      var pct = Math.max(0, Math.min(100, (v - g.lo) / (g.hi - g.lo) * 100)), f = $("df-" + g.k), t = $("dv-" + g.k);
      if (f) { f.setAttribute("stroke-dasharray", pct.toFixed(1) + " 100"); f.classList.toggle("hot", g.hot != null && (g.abs ? Math.abs(v) >= g.hot : v >= g.hot)); }
      if (t) t.textContent = g.f(v);
    });
  }

  /* ---------------- the dashboard's own start button: the gauges fill only while live data is being read ----------------
     It drives the same recording as Live data's Start recording, so the two always agree (a MutationObserver keeps the label in step). */
  function dashSync() {
    var go = $("dashGo"); if (!go) return;
    if (link && link.native) { /* inside the V60 iPhone app the gauges fill from the app's own readings (live_native.js) */
      go.disabled = true; go.textContent = "Gauges run by themselves";
      $("driveSt").textContent = "Reading the car through the V60 app.";
      if (drive && drive.el && !drive.el.hidden) $("dvMsg").textContent = "";
      return;
    }
    go.disabled = !link; go.textContent = live.on ? "Stop gauges" : "Start gauges";
    $("driveSt").textContent = !link ? "Connect the adapter first." : (live.on ? "Reading the car." : "Connected. Tap Start gauges.");
    if (drive && drive.el && !drive.el.hidden) $("dvMsg").textContent = !link ? "Not connected. Close this, connect the adapter, then open the gauges again." : (live.on ? "" : "Starting...");
  }
  function startGauges(chans) {
    if (!link || live.on || link.native) return;
    (chans || []).forEach(function (p) { if (pidSupported(p)) live.sel[p] = true; });
    renderCluster(); $("btnLive").click();
  }
  $("dashGo").addEventListener("click", function () { if (live.on) $("btnLive").click(); else startGauges(); });
  new MutationObserver(dashSync).observe($("btnLive"), { attributes: true, childList: true, characterData: true, subtree: true });

  /* ---------------- gauge screen: oversized readouts for a phone mount ----------------
     Open to everyone (it was a skill perk until 2026-10-15; a locked button read as broken). Opening it starts the gauges
     if the adapter is connected, and stops them again on exit if it started them. 2026-12-18 (Kyle): he picks up to six
     gauges, named hidden readings included (live_find.js), and a low or high alert for each; an alert turns the tile red
     and beeps. Saved under mod "live".gauges {pick: [key], al: {key: {lo, hi}}, sound}. */
  var drive = { el: null, started: false, last: {}, hid: {}, timer: null, beepAt: 0, audio: null };
  var GAUGES = [
    { k: "spd", n: "mph", t: "Speed", pids: [0x0D], d: 0, v: function (r) { return r[0x0D] * 0.621371; } },
    { k: "rpm", n: "rpm", t: "Engine speed", pids: [0x0C], d: 0, v: function (r) { return Math.round(r[0x0C] / 10) * 10; } },
    { k: "cool", n: "coolant °F", t: "Engine temperature", pids: [0x05], d: 0, v: function (r) { return r[0x05] * 1.8 + 32; } },
    { k: "volt", n: "volts", t: "Battery and charging", pids: [0x42], d: 1, v: function (r) { return r[0x42]; } },
    { k: "mix", n: "fuel mix %", t: "Fuel mix", pids: [0x06, 0x07], d: 0, v: function (r) { return r[0x06] + r[0x07]; } },
    { k: "boost", n: "boost psi", t: "Turbo boost", pids: [0x0B, 0x33], d: 1, v: function (r) { return (r[0x0B] - r[0x33]) * 0.145038; } },
    { k: "load", n: "load %", t: "Engine load", pids: [0x04], d: 0, v: function (r) { return r[0x04]; } },
    { k: "iat", n: "intake °F", t: "Intake air", pids: [0x0F], d: 0, v: function (r) { return r[0x0F] * 1.8 + 32; } },
    { k: "oat", n: "outside °F", t: "Outside air", pids: [0x46], d: 0, v: function (r) { return r[0x46] * 1.8 + 32; } },
    { k: "fuel", n: "fuel %", t: "Fuel level", pids: [0x2F], d: 0, v: function (r) { return r[0x2F]; } }
  ];
  var GMAX = 6;
  /* the standard gauges, then every hidden reading Kyle has named */
  function gaugeList() {
    var F = (data().find || {}).mods || {}, out = GAUGES.slice();
    Object.keys(F).forEach(function (req) { var g = F[req].got || {}; Object.keys(g).forEach(function (id) { if (g[id].n && !g[id].t) out.push({ k: req + ":" + id, n: g[id].n, t: g[id].n, hid: [req, id], d: 0 }); }); });
    return out;
  }
  function gcfg() {
    var d = data(); if (!d.gauges) d.gauges = { pick: ["spd", "rpm", "cool", "volt"], al: { cool: { hi: 230 }, volt: { lo: 12.6, hi: 15.2 } }, sound: true };
    return d.gauges;
  }
  function gpicks() { var G = gaugeList(), c = gcfg(); return c.pick.map(function (k) { return G.filter(function (g) { return g.k === k; })[0]; }).filter(Boolean).slice(0, GMAX); }
  function gid(k) { return "lk-dv2-" + k.replace(":", "-"); }
  function driveOpen() {
    if (!drive.el) {
      drive.el = document.createElement("div"); drive.el.className = "drivemode"; drive.el.id = "lk-drive"; drive.el.setAttribute("role", "dialog"); drive.el.setAttribute("aria-label", "Gauge screen");
      drive.el.innerHTML = '<div class="dvg" id="lk-dvg"></div><p class="dvmsg" id="lk-dvMsg" role="status"></p><button type="button" class="dvx" id="lk-driveX">Close gauges</button>';
      document.body.appendChild(drive.el);
      drive.el.addEventListener("click", function (e) { if (e.target.closest(".dvx")) driveClose(); });
    }
    var P = gpicks(); drive.hid = {};
    $("dvg").setAttribute("data-n", P.length);
    $("dvg").innerHTML = P.map(function (g) { return '<div class="dvt" id="' + gid(g.k) + '-t"><b id="' + gid(g.k) + '">--</b><span>' + esc(g.n) + "</span></div>"; }).join("");
    drive.el.hidden = false; document.body.classList.add("cine-open"); wake(true);
    /* iOS lets a page make sound only after a tap: this tap opens the sound */
    if (gcfg().sound && !drive.audio) try { var AC = window.AudioContext || window.webkitAudioContext; if (AC) drive.audio = new AC(); } catch (e) {}
    if (drive.audio && drive.audio.resume) try { drive.audio.resume(); } catch (e) {}
    drive.started = false;
    if (link && !live.on && !link.native) { drive.started = true; startGauges([].concat.apply([], P.map(function (g) { return g.pids || []; }))); }
    clearTimeout(drive.timer); pollHid();
    dashSync();
  }
  function driveClose() {
    if (drive.el) drive.el.hidden = true; document.body.classList.remove("cine-open");
    clearTimeout(drive.timer); drive.timer = null;
    if (drive.started && live.on) $("btnLive").click();
    drive.started = false;
    if (!live.on) wake(false);
    dashSync();
  }
  /* values come in a few at a time (the app reads the slow ones in turn), so the last of each is kept for 60 s */
  function driveUpdate(row) {
    var now = Date.now(); Object.keys(row).forEach(function (k) { if (k !== "t" && isNum(row[k])) drive.last[k] = { v: row[k], at: now }; });
    if (window.V60_READER) window.V60_READER.live(row, !!(link && link.name === "Simulated V60"));
    driveDraw();
  }
  function driveDraw() {
    if (!drive.el || drive.el.hidden) return;
    var now = Date.now(), r = {}, al = gcfg().al, warn = [];
    Object.keys(drive.last).forEach(function (k) { if (now - drive.last[k].at < 60000) r[k] = drive.last[k].v; });
    gpicks().forEach(function (g) {
      var v = g.hid ? drive.hid[g.k] : g.pids.every(function (p) { return isNum(r[p]); }) ? g.v(r) : null, el = document.getElementById(gid(g.k)), t = document.getElementById(gid(g.k) + "-t"); if (!el || !isNum(v)) return;
      el.textContent = v.toFixed(g.d); el.classList.toggle("long", el.textContent.length > 4);
      var a = al[g.k] || {}, hot = isNum(a.hi) && v > a.hi ? "above " + a.hi : isNum(a.lo) && v < a.lo ? "below " + a.lo : "";
      if (g.k === "volt" && !(r[0x0C] > 300)) hot = ""; /* engine off: the battery alone is always lower */
      t.classList.toggle("hot", !!hot); if (hot) warn.push(g.t + " " + hot);
    });
    if (warn.length) { $("dvMsg").textContent = warn.join(". ") + "."; drive.warned = true; if (now - drive.beepAt > 8000) { drive.beepAt = now; beep(); } }
    else if (drive.warned) { drive.warned = false; $("dvMsg").textContent = ""; }
  }
  function beep() {
    var A = drive.audio; if (!A || !gcfg().sound) return;
    try { [0, 0.25].forEach(function (dt) { var o = A.createOscillator(), g = A.createGain(); o.frequency.value = 880; g.gain.value = 0.25; o.connect(g); g.connect(A.destination); o.start(A.currentTime + dt); o.stop(A.currentTime + dt + 0.15); }); } catch (e) {}
  }
  /* several commands with nothing in between, so a live reading never goes to the wrong computer */
  function batch(list) {
    var p = busy.then(function () { var l = link, res = []; if (!l) throw new Error("Not connected"); return list.reduce(function (q, c) { return q.then(function () { return l.send(c, 1500); }).then(function (r) { res.push(r); }, function () { res.push(""); }); }, Promise.resolve()).then(function () { return res; }); });
    busy = p.catch(function () {}); return p;
  }
  function pollHid() {
    if (!drive.el || drive.el.hidden) return;
    var P = gpicks().filter(function (g) { return g.hid; }), again = function () { if (P.length && drive.el && !drive.el.hidden) drive.timer = setTimeout(pollHid, 2500); };
    if (!P.length || !link || find.busy || deep.busy) { again(); return; }
    P.reduce(function (p, g) {
      return p.then(function () { var m = findMod(g.hid[0]); return m && batch(["ATSH" + m[0], "ATCRA" + m[1], "22" + g.hid[1], "ATCRA", "ATSH7DF"]); }).then(function (res) {
        if (!res) return; var e = parseResponse(res[2]).ecus; Object.keys(e).forEach(function (h) { e[h].forEach(function (b) { if (b[0] === 0x62 && hex2(b[1]) + hex2(b[2]) === g.hid[1]) drive.hid[g.k] = rawNum(b.slice(3)); }); });
      });
    }, Promise.resolve()).catch(function () {}).then(function () { driveDraw(); again(); });
  }
  /* ---------- choose gauges and alerts ---------- */
  function renderGset() {
    var box = $("gset"); if (!box || box.contains(document.activeElement) && document.activeElement.type === "number") return;
    var c = gcfg(), val = function (x) { return isNum(x) ? x : ""; };
    box.innerHTML = gaugeList().map(function (g) {
      var on = c.pick.indexOf(g.k) >= 0, a = c.al[g.k] || {};
      return '<div class="gs"><label class="clsw"><input type="checkbox" data-gpick="' + esc(g.k) + '"' + (on ? " checked" : "") + (!on && c.pick.length >= GMAX ? " disabled" : "") + "> " + esc(g.t) + "</label>" +
        (on ? '<div class="gs-a"><label>Alert below<input type="number" inputmode="decimal" step="any" data-gal="lo" data-gk="' + esc(g.k) + '" value="' + val(a.lo) + '"></label><label>Alert above<input type="number" inputmode="decimal" step="any" data-gal="hi" data-gk="' + esc(g.k) + '" value="' + val(a.hi) + '"></label></div>' : "") + "</div>";
    }).join("") + '<label class="clsw"><input type="checkbox" data-gsound="1"' + (c.sound ? " checked" : "") + "> Beep on an alert</label>";
  }
  $("gset").addEventListener("change", function (e) {
    var t = e.target, c = gcfg(), k;
    if ((k = t.getAttribute("data-gpick"))) { c.pick = c.pick.filter(function (x) { return x !== k; }); if (t.checked && c.pick.length < GMAX) c.pick.push(k); t.blur(); }
    else if ((k = t.getAttribute("data-gk"))) { var v = parseFloat(t.value), a = c.al[k] = c.al[k] || {}; if (isFinite(v)) a[t.getAttribute("data-gal")] = v; else delete a[t.getAttribute("data-gal")]; api.save(); return; }
    else if (t.hasAttribute("data-gsound")) c.sound = t.checked;
    api.save(); renderGset();
  });
  window.__lkGauges = driveOpen;
  $("driveBtn").addEventListener("click", driveOpen);
  dashSync();

  /* ---------------- 0-60 timer ---------------- */
  var zero = { armed: false, running: false, start: 0, prevT: 0, prevMph: 0 };
  function renderZero() {
    var runs = data().runs, best = runs.filter(function (r) { return !r.sim; }).reduce(function (b, r) { return b == null || r.t < b ? r.t : b; }, null);
    $("zruns").innerHTML = runs.slice().reverse().slice(0, 5).map(function (r) { return "<li><b>" + r.t.toFixed(2) + " s</b> " + esc(String(r.date).slice(0, 10)) + (r.sim ? " (simulated)" : "") + "</li>"; }).join("");
    $("zs").textContent = best != null ? "Your best: " + best.toFixed(2) + " s. Polestar's sheet lists 6.4 s for a stock car like yours." : (zero.armed ? "" : "Polestar's sheet lists 6.4 s for a stock car like yours.");
  }
  $("zArm").addEventListener("click", function () {
    if (zero.armed || zero.running) { zero.armed = zero.running = false; $("zArm").textContent = "Arm 0–60"; $("zs").textContent = "Disarmed."; return; }
    if (!pidSupported(0x0D)) { $("zs").textContent = "The car is not reporting speed."; return; }
    PIDS.forEach(function (p) { live.sel[p.pid] = p.pid === 0x0D; });
    zero.armed = true; zero.running = false; $("zt").textContent = "0.00"; $("zArm").textContent = "Disarm";
    $("zs").textContent = "Armed. Recording speed only for the fastest updates. Come to a full stop first.";
    if (!live.on) { renderPicks(); live.on = true; live.t0 = Date.now(); live.rows = []; $("btnLive").textContent = "Stop recording"; trip.reset(); wake(true); loop(); }
  });
  function zeroSpeed(kmh) {
    var now = Date.now(), mph = kmh * 0.621371;
    if (zero.armed && !zero.running) {
      if (kmh <= 0.5) { zero.prevT = now; zero.prevMph = 0; $("zs").textContent = "Ready. Timing starts when the wheels roll."; return; }
      if (zero.prevT && zero.prevMph === 0) { zero.running = true; zero.start = (zero.prevT + now) / 2; $("zs").textContent = "Timing..."; }
    }
    if (zero.running) {
      if (mph >= 60) {
        var tCross = zero.prevT + (now - zero.prevT) * ((60 - zero.prevMph) / Math.max(0.1, mph - zero.prevMph));
        var secs = (tCross - zero.start) / 1000;
        zero.running = false; zero.armed = false; $("zArm").textContent = "Arm 0–60"; $("zt").textContent = secs.toFixed(2);
        var d = data(); d.runs.push({ date: api.todayStr(), t: +secs.toFixed(2), sim: !!(link && link.name === "Simulated V60") }); if (d.runs.length > 30) d.runs.shift(); api.save(); renderZero();
        $("zs").textContent = secs.toFixed(2) + " s. Saved.";
      } else { $("zt").textContent = ((now - zero.start) / 1000).toFixed(1); if (kmh <= 0.5) { zero.running = false; $("zs").textContent = "Stopped before 60. Still armed."; zero.prevT = now; zero.prevMph = 0; return; } }
    }
    zero.prevT = now; zero.prevMph = mph;
  }

  /* ---------------- trips + drive-cycle coach ---------------- */
  var coach = { cold: null, warm: false, idleEarly: 0, cruise: 0, decels: 0, peak: 0 };
  var trip = {
    s: null,
    reset: function () { trip.s = { start: new Date().toISOString(), n: 0, lastT: 0, km: 0, maxKmh: 0, movSec: 0, movKm: 0, idleSec: 0, maxCool: null, ltSum: 0, ltN: 0 }; },
    add: function (row) {
      var s = trip.s; if (!s) return;
      var dt = Math.max(0, Math.min(5, row.t - s.lastT)); s.lastT = row.t; s.n++;
      var kmh = row[0x0D], rpm = row[0x0C];
      if (isNum(kmh)) {
        s.km += kmh * dt / 3600; s.maxKmh = Math.max(s.maxKmh, kmh);
        if (kmh > 1) { s.movSec += dt; s.movKm += kmh * dt / 3600; } else if (!isNum(rpm) || rpm > 300) s.idleSec += dt;
        var mph = kmh * 0.621371;
        if (mph >= 40 && mph <= 62 && Math.abs(mph - (coach.lastMph || mph)) < 3) coach.cruise += dt;
        if (mph > coach.peak) coach.peak = mph;
        if (coach.peak >= 40 && mph < 25) { coach.decels++; coach.peak = mph; }
        if (mph < 1 && row.t < 300) coach.idleEarly += dt;
        coach.lastMph = mph;
      }
      if (isNum(row[0x05])) { s.maxCool = s.maxCool == null ? row[0x05] : Math.max(s.maxCool, row[0x05]); if (coach.cold == null) coach.cold = row[0x05] < 40; if (row[0x05] >= 80) coach.warm = true; }
      if (isNum(row[0x07])) { s.ltSum += row[0x07]; s.ltN++; }
      if (s.n % 10 === 0) renderCoach();
    },
    finish: function () {
      var s = trip.s; trip.s = null; if (!s || s.lastT < 60 || s.n < 10) return;
      var d = data(), dur = s.lastT;
      d.trips.push({ date: s.start, dur: dur, mi: s.km * 0.621371, maxMph: s.maxKmh * 0.621371, avgMph: s.movSec ? s.movKm / s.movSec * 3600 * 0.621371 : 0, idlePct: dur ? s.idleSec / dur * 100 : 0, maxCoolF: s.maxCool == null ? null : s.maxCool * 1.8 + 32, ltft: s.ltN ? s.ltSum / s.ltN : null, sim: !!(link && link.name === "Simulated V60") });
      if (d.trips.length > 60) d.trips.shift();
      api.save(); renderHistory(); renderCoach();
    }
  };
  var STEPS = [
    { k: "cold", t: "Start from cold", d: "Parked at least 8 hours, fuel between 1/4 and 3/4 tank. The evaporative test usually runs only after a cold soak.", mons: ["Evaporative system"], done: function () { return coach.cold === true; } },
    { k: "idle", t: "Idle 2 minutes, then drive off gently", d: "Lets the oxygen sensor heaters and early checks run.", mons: ["Oxygen sensor heater"], done: function () { return coach.idleEarly >= 120; } },
    { k: "warm", t: "Reach full temperature", d: "Coolant at 176 °F (80 °C) or more.", mons: ["Oxygen sensor heater", "Components"], done: function () { return coach.warm; } },
    { k: "cruise", t: "Steady cruise at 45–60 mph for 5 minutes", d: "Light, even throttle. This is when the catalyst and oxygen sensor tests run.", mons: ["Catalyst", "Oxygen sensor", "Heated catalyst"], done: function () { return coach.cruise >= 300; } },
    { k: "decel", t: "Three long coast-downs from 40+ mph", d: "Lift off and coast without hard braking where it is safe. Fuel cut-off lets the sensors and valve timing be checked.", mons: ["Oxygen sensor", "EGR / VVT", "Fuel system"], done: function () { return coach.decels >= 3; } }
  ];
  function renderCoach() {
    var R = report || (data().scans.length ? data().scans[data().scans.length - 1] : null);
    var pending = R ? (R.monitors || []).filter(function (m) { return !m.ready; }).map(function (m) { return m.n; }) : [];
    var head = R ? (pending.length ? '<li class="chead">Not ready: ' + pending.map(function (n) { return '<span class="pill watch">' + esc(n) + "</span>"; }).join(" ") + "</li>" : '<li class="chead"><span class="pill ok">All ready</span> Nothing to complete. The steps still show what the computer tests.</li>') : '<li class="chead">Run a health check to see which monitors are unfinished.</li>';
    $("coach").innerHTML = head + STEPS.map(function (s) {
      var rel = s.mons.some(function (m) { return pending.indexOf(m) >= 0; }), ok = s.done();
      return '<li class="' + (ok ? "done" : "") + (rel ? " rel" : "") + '"><span class="cdot" aria-hidden="true">' + (ok ? "✓" : "") + "</span><span><b>" + esc(s.t) + "</b>" + (rel ? ' <span class="pill watch">helps</span>' : "") + '<span class="d">' + esc(s.d) + "</span></span></li>";
    }).join("");
  }
  function onValue(pid, v) {
    if (pid === 0x33) lastBaro = v;
    if (pid === 0x0D && (zero.armed || zero.running)) zeroSpeed(v);
  }
  var wl = null;
  function wake(on) {
    try {
      if (on && $("wake").checked && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { wl = l; }).catch(function () {});
      else if (!on && wl) { wl.release(); wl = null; }
    } catch (e) {}
  }
