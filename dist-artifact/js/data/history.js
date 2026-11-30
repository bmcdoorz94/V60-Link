/* The car's service history from CARFAX (Kyle found it on 2026-11-30). The records are private: they live on Kyle's PC in
   bridge/data/notes/history.json (gitignored) and reach the app inside summary.json (drives.js validates them and keeps the
   cached copy on the device, never synced). This file holds no records, only how the app reads them:
   - a record's "Services Performed" lines, word for word as CARFAX prints them, count toward a scheduled item only where a
     line names the work (LINES below); core.js lastFor() merges them with Kyle's own log, which wins;
   - a dealer's numbered service ("40,000 mile service performed") is not itemized by CARFAX, so Volvo's rows that fall on it
     are shown as probably done then, unconfirmed (MAYBE);
   - items no line names say so (NAMES).
   With no PC address or no answer, there are no records and the app reads as before. */
(function () {
  var SRC = "carfax";
  /* line as CARFAX prints it -> the app's service item key (core.js ITEMS / EXTRA) */
  var LINES = {
    "Oil and filter changed": "oil",
    "Spark plug(s) replaced": "plugs",
    "Front brake pads replaced": "brakes",
    "Rear brake pads replaced": "brakes",
    "Front brake rotor(s) replaced": "brakes",
    "Rear brake rotor(s) replaced": "brakes",
    "Brakes checked": "brakes",
    "Tire(s) replaced": "tires",
    "Tires rotated": "tires",
    "Tire(s) balanced": "tires"
  };
  /* words that would mean a record mentions the item at all */
  var NAMES = {
    timingbelt: /timing belt/i, accbelt: /accessory|drive belt|serpentine/i, coolant: /coolant|antifreeze|radiator/i,
    trans: /transmission/i, brakefluid: /brake fluid/i, airfilter: /air filter|air cleaner/i, cabin: /cabin/i
  };
  /* Volvo's 2016 schedule (home.js VROWS, pp. 15 and 18): the dealer services each row falls on */
  var MAYBE = { airfilter: [40, 80, 120], brakefluid: [40, 80, 120], cabin: [20, 40, 60, 80, 100, 120, 140] };

  function records() {
    var D = window.V60_DRIVES, h = D && D.history ? D.history() : null;
    return h && h.records ? h.records : [];
  }
  var memo = null, memoOf = null;
  function entries() {
    var recs = records(); if (memoOf === recs) return memo;
    var out = [];
    recs.forEach(function (r, i) {
      if (r.miles == null) return;
      var seen = {};
      r.lines.forEach(function (l) {
        var k = LINES[l]; if (!k || seen[k]) return; seen[k] = true;
        out.push({ id: "cf" + i + "-" + k, date: r.date, miles: r.miles, item: k, notes: r.shop + ": " + r.lines.filter(function (x) { return LINES[x] === k; }).join(", "), src: SRC });
      });
    });
    memo = out; memoOf = recs; return out;
  }
  function mentions(key) {
    var re = NAMES[key]; if (!re) return false;
    return records().some(function (r) { return r.lines.some(function (l) { return re.test(l); }); });
  }
  /* the newest dealer service that one of Volvo's rows falls on, e.g. "40,000 mile service performed" */
  function maybeAt(key) {
    var at = MAYBE[key]; if (!at) return null;
    var best = null;
    records().forEach(function (r) {
      r.lines.forEach(function (l) {
        var m = /^(\d{2,3}),000 mile service performed$/.exec(l);
        if (m && at.indexOf(+m[1]) >= 0 && (!best || r.date > best.r.date)) best = { r: r, svc: m[1] + ",000 mile service" };
      });
    });
    return best;
  }
  window.V60_HISTORY = {
    src: SRC,
    title: "CARFAX Car Care service history for this car",
    records: records,
    entries: entries,
    has: function () { return records().length > 0; },
    mentions: mentions,
    read: function () { var D = window.V60_DRIVES, h = D && D.history ? D.history() : null; return h ? h.read : null; },
    /* the items in NAMES that no record mentions, as plain names */
    unmentioned: function () {
      var n = { timingbelt: "the timing belt", accbelt: "the accessory belt", coolant: "coolant", brakefluid: "brake fluid", trans: "transmission fluid" };
      return Object.keys(n).filter(function (k) { return !mentions(k); }).map(function (k) { return n[k]; });
    },
    /* a short line for a scheduled item with no record that names it: what CARFAX does and does not show */
    note: function (key) {
      if (!records().length) return "";
      var m = !mentions(key) && maybeAt(key);
      if (m) return "CARFAX lists no work on it. Volvo's schedule puts it at the dealer's " + m.svc + " (" + m.r.date + (m.r.miles != null ? ", " + m.r.miles.toLocaleString("en-US") + " mi" : "") + "), which CARFAX does not itemize. Unconfirmed.";
      if (NAMES[key] && !mentions(key)) return "None of CARFAX's " + records().length + " records mentions it.";
      return "";
    }
  };
})();
