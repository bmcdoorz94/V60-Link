/* The reader (Kyle, 2026-12-18: "redesigned as just a reader and not all the extra stuff around it. Easy to read /
   understandable measurements and what they mean. Also add the related repairs / maintenances needed").
   Home is this page: one line that says how the car reads, each measurement with one number, one word and one sentence,
   and, when a measurement is tapped, what it is, what normal looks like and the jobs that go with it.
   Numbers come from the newest recorded drive that has them (window.V60_DRIVES, from Kyle's PC). While the adapter is
   being read, live.js calls V60_READER.live(row) and a "Right now" block fills above them.
   Limits: the app's own alert lines (ios/V60App: coolant 230 F, charging 12.6-15.2 V) and common OBD-II rules of thumb,
   each with its source and never presented as Volvo's. Nothing is saved here. */
(function () {
  var API = null, L = { at: 0, v: {}, t: {}, sim: false };
  function esc(s) { return API ? API.esc(s) : String(s); }
  function fmt(n) { return API ? API.fmt(n) : String(n); }
  function isN(x) { return typeof x === "number" && isFinite(x); }
  function sgn(x) { var r = Math.round(x); return r > 0 ? "+" + r : r < 0 ? "\u2212" + Math.abs(r) : "0"; }
  var SRC = {
    trim: ["Vehicle Service Pros: fuel trim, how it works (2015)", "https://vehicleservicepros.com/industry-news/article/53089900/fuel-trim-how-it-works-and-how-to-make-it-work-for-you-2015-02-11"],
    trim2: ["AA1Car: what is fuel trim", "https://www.aa1car.com/library/what_is_fuel_trim.htm"],
    batt: ["EcoFlow: car battery voltage chart (one vendor's table)", "https://www.ecoflow.com/uk/blog/car-battery-voltage-chart"]
  };
  var OK = ["ok", "Normal"], WATCH = ["watch", "Watch"], BAD = ["bad", "Look into"], INFO = ["none", ""];

  function data() { var D = window.V60_DRIVES; return D && D.data ? D.data() : null; }
  /* the newest drive with a value, and that value over the last five drives that have it (oldest first) */
  function newest(k) { var d = data(); return d ? d.drives.filter(function (x) { return isN(x[k]); })[0] || null : null; }
  function past(k, f) { var d = data(); return d ? d.drives.filter(function (x) { return isN(x[k]); }).slice(0, 5).reverse().map(function (x) { return f(x[k]); }) : []; }
  function when(s) { var d = new Date(s); if (!isFinite(d.getTime())) return ""; try { return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }); } catch (e) { return String(s).slice(0, 10); } }

  /* ---------- how each number reads ---------- */
  function trimWord(x) { var a = Math.abs(x); return a <= 10 ? OK : a <= 20 ? WATCH : BAD; }
  function trimSay(i, c) {
    var m = [i, c].filter(isN).sort(function (a, b) { return Math.abs(b) - Math.abs(a); })[0];
    if (isN(i) && isN(c) && i > 10 && i - c > 10) return "The engine adds extra fuel while stopped and less while moving. That usually means air is leaking in.";
    if (Math.abs(m) <= 10) return "The engine gets about the right mix of fuel and air.";
    return m > 0 ? "The engine keeps adding fuel: too much air or too little fuel is getting in." : "The engine keeps cutting fuel: too much fuel is getting in.";
  }
  function coolWord(f) { return f >= 230 ? BAD : f < 170 ? WATCH : OK; }
  function chargeWord(v) { return v < 12.6 || v > 15.2 ? BAD : OK; }
  function battWord(v) { return v >= 12.4 ? OK : WATCH; }

  function readings(api) {
    var d = data(), out = [], x, y;
    /* the warning light and codes */
    var c = d && d.car, rd = window.V60_DRIVES && window.V60_DRIVES.readiness ? window.V60_DRIVES.readiness() : null;
    var codes = c && c.codes ? [].concat(c.codes.stored || [], c.codes.pending || [], c.codes.permanent || []).filter(function (q, i, a) { return a.indexOf(q) === i; }) : [];
    var mil = c && c.mil != null ? c.mil : rd ? rd.mil : null;
    if (mil != null) {
      var notReady = !!rd && !rd.mil && rd.notReady.length > 1, ready = !!rd && rd.label === "Ready";
      out.push({ id: "light", n: "Warning codes", v: mil ? "Light on" : codes.length ? codes.length + " code" + (codes.length === 1 ? "" : "s") : "None", w: mil ? BAD : codes.length || notReady ? WATCH : OK, at: c && c.at ? c.at : rd && rd.drive.start,
        say: mil ? "The check-engine light is on" + (codes.length ? ": " + codes.join(", ") : "") + ". The emissions test fails with it lit." : codes.length ? "The light is off, but the computer holds " + codes.join(", ") + "." : notReady ? "No codes. Some self-tests are unfinished, so wait before an emissions test." : "The check-engine light is off" + (ready ? " and the car is ready for an emissions test." : "."),
        what: "The engine computer tests itself as you drive. When a test fails it stores a code and can turn on the check-engine light.",
        normal: "Light off, no codes, and no more than one self-test unfinished.",
        more: [c && isN(c.milMiles) && c.milMiles > 0 ? "Driven " + fmt(c.milMiles) + " mi with it on." : "", c && isN(c.clearedMiles) ? fmt(c.clearedMiles) + " mi since the codes were last cleared." : ""].filter(Boolean).join(" "),
        go: [["A light or message is on now", "tab:fix"], ["Look up a code", "tab:diag"], ["Recalls and bulletins", "tab:bulletins"]] });
    }
    /* fuel mix */
    x = newest("idleTrim"); y = newest("cruiseTrim");
    if (x || y) {
      /* stopped and moving are compared only when they come from the same drive */
      if (x && y && x !== y) { if (x.start > y.start) y = null; else x = null; }
      var i = x ? x.idleTrim : null, r = y ? y.cruiseTrim : null, worst = [i, r].filter(isN).sort(function (a, b) { return Math.abs(b) - Math.abs(a); })[0];
      out.push({ id: "mix", n: "Fuel mix", v: sgn(worst) + "%", w: trimWord(worst), at: (x || y).start, say: trimSay(i, r),
        what: "How much the engine computer adds (+) or cuts (\u2212) fuel to keep the mix right. 0% means no correction. Mechanics call it fuel trim.",
        normal: "Between \u221210% and +10%. Closer to 0 is better. A warning code usually sets around 20 to 25%.",
        more: [isN(i) ? "Stopped: " + sgn(i) + "%." : "", isN(r) ? "Moving: " + sgn(r) + "%." : ""].filter(Boolean).join(" "), hist: past("idleTrim", function (v) { return sgn(v) + "%"; }), histN: "Stopped, last drives",
        bad: "High plus: an air leak, a dirty air-flow sensor or weak fuel delivery. High minus: a leaking injector or too much fuel pressure.",
        go: [["Engine air filter", "shop:air"], ["Spark plugs", "shop:plugs"], ["Best gas for this car", "ans:a-gas"]], src: [SRC.trim, SRC.trim2], rule: "A common rule of thumb, not a Volvo figure." });
    }
    /* engine temperature */
    x = newest("coolMax");
    if (x) {
      /* a short drive may end before the engine is warm: that is not a fault */
      var short = x.coolMax < 170 && !(x.minutes >= 20);
      out.push({ id: "cool", n: "Engine temperature", v: Math.round(x.coolMax) + " \u00b0F", w: short ? INFO : coolWord(x.coolMax), at: x.start,
        say: short ? "The drive ended before the engine was fully warm." : x.coolMax >= 230 ? "It ran hot. Check the coolant with the engine cold before the next drive." : x.coolMax < 170 ? "It never got fully warm on a long drive. The thermostat may be stuck open." : "It got warm and did not run hot.",
        what: "The hottest the coolant got on the drive. Coolant carries heat away from the engine.",
        normal: "It climbs after a cold start, then holds steady. The app warns you at 230 \u00b0F.", more: isN(x.warmupMin) ? "Warm (175 \u00b0F) after " + x.warmupMin.toFixed(0) + " minutes." : "", hist: past("coolMax", function (v) { return Math.round(v) + "\u00b0"; }), histN: "Last drives",
        bad: "Hot can mean low coolant, a fan or the thermostat. If the red temperature message shows, stop safely and turn the engine off.",
        go: [["Check the coolant level", "shop:fluids"], ["Coolant and cooling", "item:coolant"], ["Coolant messages on the dash", "msg:coolant-low"]], rule: "230 \u00b0F is the app's own line, not Volvo's." });
    }
    /* battery with the engine off */
    var b = c && c.battery;
    if (b) out.push({ id: "batt", n: "Battery, engine off", v: b.volts.toFixed(1) + " V", w: battWord(b.volts), at: b.at,
      say: b.volts >= 12.4 ? "Enough charge to start the car." : "Low. Have the battery tested.",
      what: "The battery by itself, read with the ignition on before the engine starts.",
      normal: "About 12.4 V or more. 12.2 V is roughly half charged. The ignition draws some power, so this can read slightly low.", hist: b.recent.map(function (v) { return v.toFixed(1); }), histN: "Last starts",
      bad: "A tired battery, many short trips, or something left on.",
      go: [["Battery: test and replace", "shop:battery"], ["About the battery", "item:battery"]], src: [SRC.batt], rule: "A general table for 12 V car batteries, not a Volvo figure." });
    /* charging */
    x = newest("voltsCharging");
    if (x) out.push({ id: "charge", n: "Charging, engine on", v: x.voltsCharging.toFixed(1) + " V", w: chargeWord(x.voltsCharging), at: x.start,
      say: x.voltsCharging < 12.6 ? "The battery is not being charged. Have the charging system checked soon." : x.voltsCharging > 15.2 ? "Charging too high. Have it checked soon." : "The alternator is charging the battery.",
      what: "With the engine running, the alternator powers the car and refills the battery.",
      normal: "About 13.7 to 14.7 V. The app warns you below 12.6 V or above 15.2 V.", hist: past("voltsCharging", function (v) { return v.toFixed(1); }), histN: "Last drives",
      bad: "The alternator, its belt or a battery cable.",
      go: [["Accessory belt", "shop:abelt"], ["About the battery", "item:battery"]], src: [SRC.batt], rule: "The warning lines are the app's own, not Volvo's." });
    /* mileage */
    var m = window.V60_DRIVES && window.V60_DRIVES.mpg ? window.V60_DRIVES.mpg(30) : null;
    if (m) out.push({ id: "mpg", n: "Gas mileage", v: m.mpg.toFixed(0) + " mpg", w: INFO, at: null, sub: "Last 30 days, " + fmt(Math.round(m.miles)) + " miles",
      say: m.mpg >= 25 ? "At or above the EPA's 25 mpg city figure." : "Under the EPA's 25 mpg city figure. Short trips and stop-and-go pull it down.",
      what: "Miles per gallon, worked out from the air going into the engine. It is an estimate. Filling up and dividing is more exact.",
      normal: "EPA: 25 city, 37 highway, 29 combined.", bad: "If it drops while your driving stays the same, check tire pressure first, then the air filter.",
      go: [["Tire pressures", "shop:tpms"], ["Engine air filter", "shop:air"], ["Log a fill-up", "tab:fuel"]] });
    /* oil: miles left to the next change */
    var s = window.V60_HOME ? window.V60_HOME.schedule(api).filter(function (q) { return q.it.key === "oil"; })[0] : null, odo = api.odoEst ? api.odoEst().miles : api.state.odo;
    if (s && s.last && isN(odo)) {
      var left = s.it.mi - (odo - s.last.miles), late = s.rank === 0 || left <= 0;
      out.push({ id: "oil", n: "Oil change", v: late ? "Due" : fmt(Math.round(left / 10) * 10) + " mi left", w: late ? BAD : s.rank === 2 ? ["watch", "Due soon"] : OK, at: null, sub: "Last: " + s.last.date + " at " + fmt(s.last.miles) + " mi" + (s.last.src === "carfax" ? " (CARFAX)" : ""),
        say: late ? "Book an oil and filter change." : s.rank === 2 ? "Coming up. Book an oil and filter change." : "Not due yet.",
        what: "Miles until the next oil and filter change, counted from the last one on record.",
        normal: "Your target: every " + fmt(s.it.mi) + " miles or 12 months, whichever comes first." + (s.it.mi === s.it.volvo ? " That is Volvo's schedule." : " Volvo's 2016 schedule allows 10,000 miles."), oil: true,
        bad: "This engine has no dipstick. Check the level on the dash now and then; some Drive-E engines use oil.",
        go: [["Where to get it changed", "ans:a-oilshop"], ["Change it yourself", "diy:j-oil"], ["Check the oil level", "diy:j-oilcheck"], ["Log an oil change", "tab:records"]] });
    }
    return out;
  }

  /* ---------- drawing ---------- */
  function pill(w) { return w[1] ? '<span class="pill ' + w[0] + '">' + esc(w[1]) + "</span>" : ""; }
  function cardHtml(r) {
    var h = '<details class="rd" data-rd="' + r.id + '"><summary><span class="rd-n">' + esc(r.n) + '</span><span class="rd-v">' + esc(r.v) + "</span>" + pill(r.w) + '<span class="rd-s">' + esc(r.say) + '</span></summary><div class="rd-b">';
    if (r.more) h += "<p>" + esc(r.more) + "</p>";
    h += "<h4>What it is</h4><p>" + esc(r.what) + "</p><h4>Normal</h4><p>" + esc(r.normal) + "</p>";
    if (r.oil && window.V60_LEVEL) h += "<h4>Change it every (miles)</h4>" + window.V60_LEVEL.oilHtml(API);
    if (r.bad) h += "<h4>" + (r.id === "oil" ? "Good to know" : "If it's off") + "</h4><p>" + esc(r.bad) + "</p>";
    if (r.hist && r.hist.length > 1) h += "<h4>" + esc(r.histN) + '</h4><p class="mono rd-h">' + esc(r.hist.join(" \u2192 ")) + "</p>";
    h += '<h4>Related jobs</h4><div class="rd-go">' + r.go.map(function (g) { return '<button type="button" class="rd-j" data-jump="' + esc(g[1]) + '">' + esc(g[0]) + ' <span aria-hidden="true">\u203a</span></button>'; }).join("") + "</div>";
    var ft = [r.sub || (r.at ? "Read " + when(r.at) : ""), r.rule || ""].filter(Boolean).map(function (q) { return esc(q.replace(/\.$/, "")) + "."; }).join(" ");
    var src = (r.src || []).map(function (q) { return '<a href="' + esc(q[1]) + '" target="_blank" rel="noopener">' + esc(q[0]) + "</a>"; }).join(" \u00b7 ");
    if (ft || src) h += '<p class="status">' + ft + (src ? " Source: " + src + "." : "") + "</p>";
    return h + "</div></details>";
  }
  function html(api) {
    API = api;
    var R = readings(api), off = R.filter(function (r) { return r.w[0] === "bad" || r.w[0] === "watch"; }), bad = off.some(function (r) { return r.w[0] === "bad"; });
    var dr = data() && data().drives[0], h = '<section class="rd-top" data-state="' + (!R.length ? "none" : bad ? "bad" : off.length ? "watch" : "ok") + '">';
    if (!R.length) h += '<p class="rd-big">No readings yet</p><p class="rd-sub">Readings come from your recorded drives. Open Link in the car to read it now.</p><button type="button" data-jump="tab:live">Open Link</button>';
    else h += '<p class="rd-big">' + (off.length ? off.length + (off.length === 1 ? " thing" : " things") + " to check" : "Readings look normal") + '</p><p class="rd-sub">' + (off.length ? esc(off.map(function (r) { return r.n; }).join(" \u00b7 ")) + ". " : "") + (dr ? "Last drive " + esc(when(dr.start)) + "." : "") + "</p>";
    h += '</section><div id="rdLive">' + liveHtml() + "</div>";
    if (R.length) h += '<section class="rd-list"><div class="mn-kick"><span>READINGS</span><span>TAP ONE TO LEARN MORE</span></div>' + R.map(cardHtml).join("") + "</section>";
    return h;
  }

  /* ---------- right now: fed by live.js while the adapter is read ---------- */
  var FRESH = 15000;
  function liveHtml() {
    var now = Date.now(); if (now - L.at > FRESH) return "";
    var g = function (p) { return isN(L.v[p]) && now - L.t[p] < 60000 ? L.v[p] : null; }, rows = [], rpm = g(0x0C), on = rpm != null && rpm > 300, f;
    if ((f = g(0x05)) != null) { f = f * 1.8 + 32; rows.push(["Engine temperature", Math.round(f) + " \u00b0F", f >= 230 ? ["bad", "Too hot"] : f < 160 ? ["info", "Warming up"] : OK]); }
    if ((f = g(0x42)) != null && f > 5) rows.push(on ? ["Charging", f.toFixed(1) + " V", chargeWord(f)] : ["Battery", f.toFixed(1) + " V", battWord(f)]);
    if (on && g(0x06) != null && g(0x07) != null) { f = g(0x06) + g(0x07); rows.push(["Fuel mix", sgn(f) + "%", trimWord(f)]); }
    if (rpm != null) rows.push(["Engine speed", fmt(Math.round(rpm / 10) * 10) + " rpm", on ? INFO : ["none", "Off"]]);
    if (!rows.length) return "";
    return '<section class="rd-live"><div class="mn-kick"><span>RIGHT NOW</span><span>' + (L.sim ? "SIMULATED CAR" : "LIVE") + "</span></div>" + rows.map(function (r) { return '<div class="rd-l"><span class="rd-n">' + esc(r[0]) + '</span><span class="rd-v">' + esc(r[1]) + "</span>" + pill(r[2]) + "</div>"; }).join("") +
      '<button type="button" class="mn-link" data-jump="gauges:open">Full-screen gauges</button></section>';
  }
  var drawn = 0;
  function live(row, sim) {
    var now = Date.now(); L.at = now; L.sim = !!sim;
    Object.keys(row).forEach(function (k) { if (k !== "t" && isN(row[k])) { L.v[k] = row[k]; L.t[k] = now; } });
    if (now - drawn < 900) return; drawn = now; paint();
  }
  function paint() {
    var el = document.getElementById("rdLive"); if (!el || !API || el.closest(".panel").hidden) return;
    var h = liveHtml(), b = el.querySelector("button");
    /* keep the button in place between redraws, so a tap is never lost: only the numbers are replaced */
    if (h && b) { var t = document.createElement("div"); t.innerHTML = h; var s = el.querySelector(".rd-live"); s.querySelectorAll(".rd-l").forEach(function (q) { q.remove(); }); t.querySelectorAll(".rd-l").forEach(function (q) { s.insertBefore(q, b); }); return; }
    el.innerHTML = h;
  }
  setInterval(function () { if (L.at && Date.now() - L.at > FRESH) { L.at = 0; paint(); } }, 5000);

  window.V60_READER = { html: html, readings: function (api) { API = api; return readings(api); }, live: live };
})();
