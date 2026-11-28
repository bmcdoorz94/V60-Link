/* The workshop manual: home ("The car"), the views you look into, each part's manual (item) and its chapters.
   Everything is open; no page shows progress (no bars, counts, stamps or markers, 2026-11-28). Only how-to jobs and checks done
   at the car carry a tick (o.tick). Saved closed/opened/went data is still kept, just not shown. Also the gate for old pages.
   Data lives in src/js/data/manual.js. Saved state under api.mod("manual"):
     opened{chapterId: date}  closed{chapterId: date}  manual{stepKey: date}  went{stepKey: 1}  last: chapterId
     views{viewId: {photo: photoId, pins: {itemId: [fx, fy]}}}  sel{viewId: itemId} */
(function () {
  var DATA = window.V60_MANUAL_DATA, VIEWS = DATA.views, ITEMS = DATA.items, PREFACE = DATA.preface;
  var API = null, CH = {}, CHLIST = [];
  var TIER = { K: "Know it", C: "Check it", S: "Service it", D: "Diagnose it", U: "Upgrade it" };
  PREFACE.item = null; PREFACE.tier = "K"; PREFACE.t = PREFACE.n; CH["0"] = PREFACE; CHLIST.push(PREFACE);
  ITEMS.forEach(function (it) {
    it.viewObj = VIEWS.filter(function (v) { return v.id === it.view; })[0];
    it.chapters.forEach(function (c, i) { c.id = it.num + "." + (i + 1); c.item = it; c.idx = i; CH[c.id] = c; CHLIST.push(c); });
  });
  VIEWS.forEach(function (v) { v.items = ITEMS.filter(function (it) { return it.view === v.id; }); });
  /* the path (data/path.js): one strict line through every chapter, the G1 study and the quizzes */
  var UNITS = window.V60_PATH_DATA || [], STAGES = [], STAGE_OF_CH = {}, STAGE_OF_TASK = {}, STAGE_BY_KEY = {};
  function range(r) { var m = /^([A-G])(\d+)-[A-G](\d+)$/.exec(r), out = []; if (!m) return out; for (var i = +m[2]; i <= +m[3]; i++) out.push(m[1] + i); return out; }
  UNITS.forEach(function (u, ui) {
    u.num = ui + 1;
    u.stages.forEach(function (s) {
      var st = { unit: u, n: STAGES.length + 1, park: s.park || null };
      if (s.ch) { st.kind = "ch"; st.ch = s.ch; st.key = "ch:" + s.ch; STAGE_OF_CH[s.ch] = st; }
      else if (s.g1) { st.kind = "g1"; st.tasks = range(s.g1); st.range = s.g1; st.t = s.t; st.key = "g1:" + s.g1; st.tasks.forEach(function (t) { STAGE_OF_TASK[t] = st; }); }
      else if (s.quiz) { st.kind = "quiz"; st.area = s.quiz; st.rung = s.rung || 1; st.key = "quiz:" + s.quiz + ":" + st.rung; }
      else { st.kind = "mock"; st.key = "mock"; }
      STAGES.push(st); STAGE_BY_KEY[st.key] = st;
    });
  });
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(id) { return document.getElementById(id); }

  /* ---------- saved data ---------- */
  function D(api) {
    var d = api.mod("manual"); if (!d) { d = {}; api.setMod("manual", d); }
    ["opened", "closed", "manual", "went", "views", "sel", "parked"].forEach(function (k) { if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) d[k] = {}; });
    if (typeof d.last !== "string") d.last = null;
    return d;
  }
  function mod(api, id, def) { return api.mod(id) || def; }
  function storyD(api) { return mod(api, "story", {}); }
  function allOn(api) { var s = storyD(api); return !!(s.all || (s.closed && s.closed.fin)); }

  /* ---------- steps: what counts as done, and where Go leads ---------- */
  function missionTitle(api, id) { var t = null; (api.CHAPTERS || []).forEach(function (c) { (c.missions || []).forEach(function (m) { if (m.id === id) t = m.title; }); }); return t; }
  function missionType(api, id) { var t = null; (api.CHAPTERS || []).forEach(function (c) { (c.missions || []).forEach(function (m) { if (m.id === id) t = m.type; }); }); return t; }
  function article(id) { return (window.V60_ARTICLES || []).filter(function (a) { return a.id === id; })[0]; }
  function diyJob(id) { return (window.V60_DIY || []).filter(function (j) { return j.id === id; })[0]; }
  function tree(id) { return (window.V60_TREES || {})[id]; }
  function upgrade(id) { return (window.V60_UPGRADES || []).filter(function (u) { return u.id === id; })[0]; }
  function bayItem(api, id) { return (api.BAYITEMS || []).filter(function (b) { return b.id === id; })[0]; }
  function stepKey(c, i) { return c.id + ":" + i; }
  function missionDone(api, id) { var x = api.acad().done[id]; return !!(x && x.outcome !== "skip"); }
  function scansReal(api) {
    var L = mod(api, "live", { scans: [] }).scans || [], ls = api.state.lastScan;
    var n = L.filter(function (x) { return !x.sim; }).length; if (n) return n; if (!ls) return 0;
    return L.some(function (x) { return x.sim && String(x.date).slice(0, 10) === String(ls.date).slice(0, 10); }) ? 0 : 1;
  }
  function info(api, c, i) {
    var s = c.steps[i], k = stepKey(c, i), d = D(api), o = { t: s.t || "", why: s.why || "", go: s.go || "", done: false, kind: "", manual: false, optional: !!s.optional };
    if (s.mission) { o.kind = "Lesson"; o.t = o.t || missionTitle(api, s.mission) || s.mission; o.go = o.go || "mission:" + s.mission; o.done = missionDone(api, s.mission); }
    else if (s.kb) { var a = article(s.kb); o.kind = "Library"; o.t = o.t || ("Read: " + (a ? a.t : s.kb)); o.go = o.go || "kb:" + s.kb; o.done = !!(window.V60_KNOW && window.V60_KNOW.read && window.V60_KNOW.read(s.kb)); }
    else if (s.diy) { var j = diyJob(s.diy); o.kind = "DIY"; o.t = o.t || (j ? j.t : s.diy); o.go = o.go || "diy:" + s.diy; o.done = !!((mod(api, "diy", { done: {} }).done || {})[s.diy]); }
    else if (s.tree) { var tr = tree(s.tree); o.kind = "Troubleshoot"; o.t = o.t || ("Walk through: " + (tr ? tr.t : s.tree)); o.go = o.go || "tree:" + s.tree; o.done = !!d.went[k]; }
    else if (s.tab) { o.kind = "Page"; o.go = o.go || "tab:" + s.tab; o.done = !!d.went[k]; }
    else if (s.bay) { var b = bayItem(api, s.bay); o.kind = "Map"; o.t = o.t || ("Find: " + (b ? b.n : s.bay)); o.go = o.go || "bay:" + s.bay; o.done = !!d.went[k]; }
    else if (s.part) { var p = api.partById(s.part); o.kind = "Parts list"; o.t = o.t || ("Read: " + (p ? p.name : s.part)); o.go = o.go || "part:" + s.part; o.done = !!d.went[k]; }
    else if (s.photo) { o.kind = "Photo"; o.go = o.go || "tab:my"; o.done = (api.state.photos || []).some(function (p) { return p.kind === s.photo; }); }
    else if (s.record) { o.kind = "Record"; o.go = o.go || "tab:records"; o.done = !!api.lastFor(s.record); }
    else if (s.oil) { o.kind = "Record"; o.go = o.go || "tab:records"; o.done = (api.state.oil || []).length >= s.oil; }
    else if (s.scans) { o.kind = "Live link"; o.go = o.go || "tab:live"; o.done = scansReal(api) >= s.scans; }
    else if (s.receipts) { o.kind = "Glovebox"; o.go = o.go || "tab:glove"; o.done = (mod(api, "glove", {}).receipts || []).length >= s.receipts; }
    else if (s.docs) { o.kind = "Documents"; o.go = o.go || "tab:docs"; o.done = (mod(api, "docs", {}).list || []).length >= s.docs; }
    else if (s.build) { o.kind = "Bulletins"; o.go = o.go || "tab:bulletins"; o.done = !!mod(api, "tsb", {}).build; }
    else if (s.tsb) { o.kind = "Bulletin"; o.go = o.go || "tsb:" + s.tsb; o.done = !!((mod(api, "tsb", { mark: {} }).mark || {})[s.tsb]); }
    else if (s.upg) { var u = upgrade(s.upg); o.kind = "Upgrade"; o.t = o.t || ("Decide: " + (u ? u.t : s.upg)); o.go = o.go || "tab:upgrades"; o.done = !!((mod(api, "upg", { want: {} }).want || {})[s.upg]); }
    else if (s.recall) { o.kind = "Recalls"; o.go = o.go || "tab:my"; var rs = api.state.recalls || {}; o.done = (api.RECALLS || []).every(function (r) { return rs[r.id] && rs[r.id] !== "unknown"; }); }
    else if (s.manual) { o.kind = "You confirm"; o.manual = true; o.done = !!d.manual[s.manual]; }
    if (!o.t) o.t = o.kind;
    /* only how-to jobs and checks done at the car carry a tick (Kyle, 2026-11-28); reading and lessons show none, their saved ticks stay in storage */
    o.tick = !!(s.diy || s.record || s.oil || s.scans || s.photo || s.manual || (s.mission && missionType(api, s.mission) === "field"));
    /* a step whose evidence is only "you went there" can also be confirmed by hand */
    if (!o.done && (s.tree || s.tab || s.bay || s.part)) o.manual = true;
    return o;
  }

  /* ---------- open, closed, status ---------- */
  var cache = null;
  function bust() { cache = null; }
  function compute(api) {
    if (cache) return cache;
    var closed = {}, open = {}, d = D(api), all = allOn(api);
    CHLIST.forEach(function (c) { closed[c.id] = c.steps.every(function (s, i) { return s.optional || info(api, c, i).done; }); });
    /* the path decides what is open: every step up to the first one not done (or set aside) */
    var tr = api.mod("track") || {}, read = tr.read || {}, quiz = tr.quiz || {}, g1 = tr.g1 || {}, done = {}, cur = null, reached = {}, nDone = 0;
    STAGES.forEach(function (s) {
      done[s.key] = s.kind === "ch" ? !!closed[s.ch] : s.kind === "g1" ? s.tasks.every(function (t) { return !!read[t]; }) : s.kind === "quiz" ? !!(quiz[s.area + ":" + s.rung] || {}).passed : !!g1.passed;
      if (done[s.key]) nDone++;
      if (!cur && !done[s.key] && !d.parked[s.key]) cur = s;
    });
    STAGES.forEach(function (s) { if (all || !cur || s.n <= cur.n) reached[s.key] = true; });
    CHLIST.forEach(function (c) { var s = STAGE_OF_CH[c.id]; open[c.id] = closed[c.id] || !!(s && reached[s.key]) || (!s && all); });
    var parked = STAGES.filter(function (s) { return d.parked[s.key] && !done[s.key]; });
    cache = { closed: closed, open: open, d: d, done: done, cur: cur, reached: reached, nDone: nDone, parked: parked };
    return cache;
  }
  /* the path, as the rest of the app sees it */
  function stageTitle(s) {
    if (s.kind === "ch") { var c = CH[s.ch]; return c.item ? c.item.num + " " + c.item.n + " · " + c.t : PREFACE.n; }
    if (s.kind === "g1") return "Study: " + s.t;
    var a = s.kind === "quiz" && window.V60_TRACK_DATA ? window.V60_TRACK_DATA.areas.filter(function (x) { return x.id === s.area; })[0] : null;
    if (s.kind === "quiz") return "Quiz: " + (a ? a.n : s.area) + ", " + (s.rung === 2 ? "Technician" : "Owner");
    return "The mock G1";
  }
  function stageDesc(s) {
    if (s.kind === "ch") return CH[s.ch].d;
    if (s.kind === "g1") return s.tasks.length + " of ASE's G1 tasks, each with what it is, how it is done and how it applies to your car. Open each one to study it.";
    if (s.kind === "quiz") return "Ten questions in ASE's styles. 70 % passes. A miss shows the answer, why, and the source.";
    return "55 questions drawn the way the test weights its areas, 90 minutes on the clock, and a score report by area.";
  }
  function stageGo(s) { return s.kind === "ch" ? "ch:" + s.ch : s.kind === "g1" ? "study:" + s.range : s.kind === "quiz" ? "quiz:" + s.area + ":" + s.rung : "track:g1"; }
  function stageStarted(api, s) {
    if (s.kind === "ch") { var c = CH[s.ch]; return c.steps.some(function (q, i) { return info(api, c, i).done; }); }
    if (s.kind === "g1") { var r = (api.mod("track") || {}).read || {}; return s.tasks.some(function (t) { return !!r[t]; }); }
    return false;
  }
  function stageState(api, s) { var x = compute(api); return x.done[s.key] ? "done" : x.d.parked[s.key] ? "parked" : x.cur === s ? "current" : x.reached[s.key] ? "open" : "locked"; }
  function chStatus(api, c) {
    var x = compute(api), d = x.d;
    if (x.closed[c.id]) return "closed";
    if (!x.open[c.id]) return "locked";
    return "open"; /* 2026-11-26: no "new" glow or "pick up here" dot; everything is open */
  }
  function why(api, c) {
    var s = STAGE_OF_CH[c.id], x = compute(api);
    if (!s) return "Not on the path.";
    return "Step " + s.n + " of your path, in " + s.unit.t + ". It opens when the step before it is done" + (x.cur ? "; you are on step " + x.cur.n + "." : ".");
  }
  function itemOpen(api, it) { return it.chapters.some(function (c) { return compute(api).open[c.id]; }); }
  function itemClosedN(api, it) { return it.chapters.filter(function (c) { return compute(api).closed[c.id]; }).length; }
  function nextChapter(api, it) { for (var i = 0; i < it.chapters.length; i++) { var c = it.chapters[i]; if (!compute(api).closed[c.id] && compute(api).open[c.id]) return c; } return null; }
  function resumeChapter(api) {
    var d = D(api), x = compute(api);
    if (d.last && CH[d.last] && x.open[d.last] && !x.closed[d.last]) return CH[d.last];
    for (var i = 0; i < CHLIST.length; i++) if (x.open[CHLIST[i].id] && !x.closed[CHLIST[i].id]) return CHLIST[i];
    return null;
  }
  function newList(api) { return CHLIST.filter(function (c) { return chStatus(api, c) === "new"; }); }
  function label(c) { return c.id === "0" ? "0 " + c.n : c.id + " " + c.t; }
  function longLabel(c) { return c.item ? c.item.n + " · " + c.id + " " + c.t : "0 " + c.n; }

  /* ---------- sweep: stamp closures, announce unlocks ---------- */
  function sweep(api) {
    bust(); var x = compute(api), d = x.d, changed = false, closedNow = [], first = !Object.keys(d.closed).length && !Object.keys(d.opened).length;
    CHLIST.forEach(function (c) { if (x.closed[c.id] && !d.closed[c.id]) { d.closed[c.id] = api.todayStr(); closedNow.push(c); changed = true; } });
    if (changed) api.save();
    unlockTerms(api);
    return changed;
  }

  /* ---------- gate: which old pages exist yet ---------- */
  /* Glovebox and Link are workbenches, not lessons, so they are always open; the path decides the lessons */
  var ROOTS = { car: 1, know: 1, view: 1, item: 1, index: 1, story: 1, today: 1, academy: 1, glove: 1, live: 1, path: 1, maint: 1, trouble: 1, settings: 1, care: 1, fix: 1, thecar: 1, papers: 1 };
  var GO_TAB = { mission: "academy", kb: "kb", diy: "diy", tree: "trouble", tsb: "bulletins", bay: "engine", part: "bay", tab: null };
  function neededTabs(api) {
    var x = compute(api), set = {};
    CHLIST.forEach(function (c) {
      if (!x.open[c.id]) return;
      c.steps.forEach(function (s, i) {
        var g = info(api, c, i).go, p = g.split(":");
        if (p[0] === "tab") set[p[1]] = 1; else if (GO_TAB[p[0]]) set[GO_TAB[p[0]]] = 1;
      });
    });
    return set;
  }
  function neededArticles(api) {
    var x = compute(api), set = {};
    CHLIST.forEach(function (c) { if (x.open[c.id]) c.steps.forEach(function (s) { if (s.kb) set[s.kb] = 1; }); });
    return set;
  }
  function installGate() {
    var inner = window.V60_GATE || {};
    /* an article an open chapter points at is in the Library already */
    if (window.V60_KNOW && window.V60_KNOW.article) { var innerArt = window.V60_KNOW.article; window.V60_KNOW.article = function (id) { return innerArt(id) || !!(API && neededArticles(API)[id]); }; }
    window.V60_GATE = {
      visible: function (tab) { if (!API) return true; if (ROOTS[tab]) return true; if (inner.visible && inner.visible(tab)) return true; return !!neededTabs(API)[tab]; },
      feature: function (f) { return inner.feature ? inner.feature(f) : true; },
      isNew: function (tab) { return !!(inner.isNew && inner.isNew(tab)); },
      sync: function () { if (inner.sync) inner.sync(); if (API) sweep(API); },
      shown: function (tab) { if (inner.shown) inner.shown(tab); }
    };
  }

  /* ---------- figures: schematic drawings, 358 wide ---------- */
  var SIDE = '<line x1="0" y1="182" x2="358" y2="182" class="fg-ground"/><path d="M 16 150 L 14 118 Q 14 104 30 100 L 112 92 L 150 56 Q 154 52 162 52 L 296 50 Q 306 50 312 58 L 324 100 L 338 104 Q 346 108 346 120 L 344 150 Q 344 156 338 156 L 22 156 Q 16 156 16 150 Z" class="fg-body"/><path d="M 30 100 L 112 92" class="fg-thin"/><polygon points="150,90 156,60 206,60 206,90" class="fg-glass"/><polygon points="212,90 212,60 262,60 262,90" class="fg-glass"/><polygon points="268,90 268,60 298,58 310,70 316,90" class="fg-glass"/><line x1="209" y1="92" x2="209" y2="152" class="fg-thin"/><line x1="265" y1="92" x2="265" y2="152" class="fg-thin"/><rect x="190" y="106" width="14" height="4" rx="2" class="fg-fill"/><rect x="246" y="106" width="14" height="4" rx="2" class="fg-fill"/><rect x="142" y="84" width="10" height="7" rx="1.5" class="fg-part"/><rect x="17" y="110" width="16" height="9" rx="3" class="fg-part"/><rect x="328" y="104" width="12" height="18" rx="2" class="fg-part"/><line x1="296" y1="162" x2="340" y2="162" class="fg-body"/><circle cx="84" cy="156" r="30" class="fg-arch"/><circle cx="84" cy="156" r="24" class="fg-fill"/><circle cx="84" cy="156" r="14" class="fg-part"/><circle cx="278" cy="156" r="30" class="fg-arch"/><circle cx="278" cy="156" r="24" class="fg-fill"/><circle cx="278" cy="156" r="14" class="fg-part"/>';
  var FIG = {
    side: { h: 196, svg: SIDE, cap: "Side view" },
    body: { h: 196, svg: SIDE, cap: "Walk-around" },
    /* standing at the front bumper looking down: windshield at the top, hood catch and bumper at the bottom,
       passenger side on the left, driver side on the right; the bay widens toward you. Part places follow Volvo's
       2016 V60 manual, Engine compartment - overview, 4-cylinder illustration (V60_SOURCES.bayov). */
    bay: { h: 222, cap: "From the front bumper, hood open, driver side on the right", svg:
      '<path d="M 40 0 L 318 0 L 332 14 L 26 14 Z" class="fg-glass"/><path d="M 46 12 L 122 4 M 236 12 L 312 4" class="fg-thin"/>' +
      '<path d="M 20 14 L 338 14 L 354 190 L 4 190 Z" class="fg-body"/><path d="M 32 26 L 18 184 M 326 26 L 340 184" class="fg-thin"/>' +
      '<rect x="24" y="15" width="310" height="11" class="fg-part"/><path d="M 52 20.5 h 18 M 78 20.5 h 18 M 104 20.5 h 18 M 236 20.5 h 18 M 262 20.5 h 18" class="fg-thin"/>' +
      '<circle cx="40" cy="40" r="11" class="fg-part"/><circle cx="40" cy="40" r="4" class="fg-fill"/>' +
      '<rect x="20" y="78" width="40" height="50" rx="7" class="fg-glass"/><circle cx="31" cy="86" r="5" class="fg-part"/><path d="M 40 98 h 14 M 40 118 h 14" class="fg-thin"/><path d="M 60 100 Q 63 100 66 96" class="fg-thin"/>' +
      '<rect x="66" y="46" width="24" height="100" rx="7" class="fg-part"/><path d="M 72 56 L 72 136 M 84 56 L 84 136" class="fg-dash"/>' +
      '<rect x="94" y="44" width="118" height="106" rx="12" class="fg-part"/><rect x="102" y="52" width="102" height="90" rx="9" class="fg-glass"/>' +
      '<rect x="139" y="55" width="10" height="15" rx="2" class="fg-part"/><rect x="155" y="55" width="10" height="15" rx="2" class="fg-part"/><rect x="171" y="55" width="10" height="15" rx="2" class="fg-part"/><rect x="187" y="55" width="10" height="15" rx="2" class="fg-part"/>' +
      '<circle cx="122" cy="90" r="9" class="fg-part"/><path d="M 117 90 h 10 M 122 85 v 10" class="fg-thin"/><path d="M 142 118 L 198 118 M 142 130 L 198 130" class="fg-dash"/>' +
      '<rect x="204" y="28" width="36" height="14" rx="4" class="fg-glass"/><circle cx="222" cy="35" r="4" class="fg-part"/>' +
      '<rect x="236" y="50" width="50" height="42" rx="3" class="fg-part"/><rect x="241" y="55" width="8" height="5" class="fg-fill"/><rect x="273" y="55" width="8" height="5" class="fg-fill"/><path d="M 241 74 h 8 M 245 70 v 8 M 273 74 h 8" class="fg-thin"/>' +
      '<rect x="290" y="84" width="38" height="38" rx="3" class="fg-part"/><path d="M 295 92 h 28 M 295 114 h 28" class="fg-thin"/>' +
      '<rect x="220" y="102" width="60" height="56" rx="8" class="fg-part"/><path d="M 228 102 v -4 M 272 102 v -4 M 228 158 v 4 M 272 158 v 4" class="fg-thin"/><path d="M 220 116 Q 216 116 212 110 M 220 130 Q 214 130 212 124" class="fg-thin"/>' +
      '<circle cx="322" cy="146" r="7" class="fg-part"/>' +
      '<rect x="70" y="162" width="230" height="12" class="fg-glass"/><path d="M 80 168 h 210" class="fg-dash"/>' +
      '<rect x="36" y="176" width="286" height="12" class="fg-part"/><path d="M 174 176 L 174 170 L 184 170 L 184 176" class="fg-thin"/><rect x="170" y="178" width="18" height="8" rx="2" class="fg-fill"/><path d="M 170 182 L 150 182" class="fg-body"/>' +
      '<path d="M 4 190 L 54 190 L 50 206 L 8 202 Z" class="fg-glass"/><path d="M 354 190 L 304 190 L 308 206 L 350 202 Z" class="fg-glass"/>' +
      '<rect x="112" y="190" width="134" height="13" class="fg-part"/><path d="M 124 190 v 13 M 136 190 v 13 M 148 190 v 13 M 160 190 v 13 M 172 190 v 13 M 186 190 v 13 M 198 190 v 13 M 210 190 v 13 M 222 190 v 13 M 234 190 v 13" class="fg-thin"/>' +
      '<path d="M 2 205 Q 179 209 356 205 L 356 221 L 2 221 Z" class="fg-body"/>' +
      '<text x="179" y="10" text-anchor="middle" class="fg-label">WINDSHIELD</text><text x="179" y="218" text-anchor="middle" class="fg-label">HOOD CATCH · FRONT BUMPER</text>' +
      '<text x="22.5" y="104" text-anchor="middle" class="fg-label" transform="rotate(-90 22.5 104)">PASSENGER</text><text x="335" y="104" text-anchor="middle" class="fg-label" transform="rotate(90 335 104)">DRIVER</text>' },
    wheel: { h: 222, cap: "The front wheel, straight on", svg: '<line x1="0" y1="214" x2="358" y2="214" class="fg-ground"/><path d="M 20 60 Q 60 20 130 14 L 358 14 L 358 120 L 300 120" class="fg-thin"/><circle cx="130" cy="118" r="96" class="fg-fill"/><circle cx="130" cy="118" r="62" class="fg-part"/><circle cx="130" cy="118" r="50" class="fg-glass"/><g class="fg-thin"><line x1="130" y1="68" x2="130" y2="168"/><line x1="80" y1="118" x2="180" y2="118"/><line x1="95" y1="83" x2="165" y2="153"/><line x1="165" y1="83" x2="95" y2="153"/></g><circle cx="130" cy="118" r="12" class="fg-part"/><path d="M 174 78 Q 198 100 196 132 L 210 132 Q 214 96 186 68 Z" class="fg-fill"/><rect x="128" y="22" width="6" height="12" rx="2" class="fg-fill"/><rect x="270" y="160" width="40" height="26" rx="5" class="fg-part"/><text x="290" y="178" class="fg-text" text-anchor="middle">P</text>' },
    cabin: { h: 222, cap: "From the driver's seat", svg: '<path d="M 0 14 L 358 14 L 358 96 Q 179 70 0 96 Z" class="fg-glass"/><path d="M 0 96 Q 179 70 358 96 L 358 222 L 0 222 Z" class="fg-body"/><rect x="66" y="56" width="92" height="36" rx="6" class="fg-fill"/><ellipse cx="112" cy="140" rx="64" ry="28" class="fg-part"/><ellipse cx="112" cy="140" rx="22" ry="10" class="fg-part"/><rect x="198" y="92" width="64" height="76" rx="4" class="fg-fill"/><rect x="206" y="100" width="48" height="26" rx="2" class="fg-glass"/><circle cx="214" cy="150" r="6" class="fg-part"/><circle cx="246" cy="150" r="6" class="fg-part"/><rect x="266" y="132" width="76" height="40" rx="4" class="fg-part"/><rect x="40" y="176" width="40" height="20" rx="3" class="fg-part"/><rect x="286" y="180" width="56" height="30" rx="6" class="fg-glass"/>' },
    under: { h: 160, cap: "From underneath, front to the left", svg: '<rect x="20" y="30" width="318" height="100" rx="20" class="fg-body"/><rect x="34" y="18" width="36" height="22" rx="4" class="fg-fill"/><rect x="34" y="120" width="36" height="22" rx="4" class="fg-fill"/><rect x="288" y="18" width="36" height="22" rx="4" class="fg-fill"/><rect x="288" y="120" width="36" height="22" rx="4" class="fg-fill"/><rect x="46" y="54" width="90" height="52" rx="8" class="fg-part"/><path d="M 136 86 L 230 86 Q 262 86 262 100 L 262 108 L 330 108" class="fg-body"/><rect x="236" y="92" width="44" height="18" rx="4" class="fg-part"/><path d="M 70 40 L 70 54 M 70 106 L 70 120 M 306 40 L 306 60 M 306 100 L 306 120" class="fg-body"/><circle cx="170" cy="80" r="5" class="fg-part"/>' }
  };
  function figure(api, v, items, selId, at) {
    var f = FIG[v.fig] || FIG.side, W = 358, H = f.h, d = D(api), pv = d.views[v.id], photo = pv && pv.photo ? (api.state.photos || []).filter(function (p) { return p.id === pv.photo; })[0] : null;
    var pos = function (it) { var p = photo && pv.pins && pv.pins[it.id]; if (p) return [p[0] * 100, p[1] * 100]; var a = at(it); return [a[0] / W * 100, a[1] / H * 100]; };
    var hs = items.map(function (it) {
      var xy = pos(it), lab = it.label;
      return '<button type="button" class="mn-hs' + (selId === it.id ? " sel" : "") + (photo ? " onphoto" : "") + '" data-hs="' + esc(it.id) + '" style="left:' + xy[0].toFixed(2) + "%;top:" + xy[1].toFixed(2) + '%" aria-label="' + esc(lab) + '" aria-pressed="' + (selId === it.id) + '">' + esc(it.num) + "</button>";
    }).join("");
    var inner = photo ? '<img src="' + esc(api.photoUrl(photo)) + '" alt="Your photo: ' + esc(v.n) + '">' : '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(f.cap) + ', schematic">' + f.svg + "</svg>";
    return '<div class="mn-fig' + (photo ? " photo" : "") + '" data-fig="' + esc(v.id) + '" style="aspect-ratio:' + W + "/" + H + '">' + inner + hs + "</div>";
  }

  /* The car drawing as the map (Kyle, 2026-11-28, Q4): the side view with its five areas tappable. On Home a tap opens The car
     at that area; on The car it opens the area's parts in place. AREA_AT places each area's point on the 358-wide drawing.
     The drawing carries no text, so nothing in it can fall under 11 px. */
  var AREA_AT = { bay: [70, 74], wheel: [84, 156], cabin: [181, 76], under: [180, 174], body: [334, 116] };
  function areaDraw(api, sel, kick) {
    var vi = VIEWS.map(function (v) { return { id: v.id, num: String(v.num), label: v.n, v: v }; });
    return '<div class="mn-figwrap mn-drawwrap">' + (kick ? '<div class="mn-kick"><span>' + esc(kick) + "</span></div>" : "") +
      figure(api, { id: "home", n: "The car", fig: "side" }, vi, sel, function (it) { return AREA_AT[it.id]; }) +
      '<div class="mn-areas" role="group" aria-label="Areas of the car">' + VIEWS.map(function (v) { return '<button type="button" class="mn-chip" data-areago="' + esc(v.id) + '" aria-pressed="' + (sel === v.id) + '"><span class="n">' + v.num + "</span> " + esc(v.n) + "</button>"; }).join("") + "</div></div>";
  }
  /* the small "you are here" car in the top line of an area or part page, the current area marked */
  function hereDraw(viewId, up) {
    var v = VIEWS.filter(function (q) { return q.id === viewId; })[0], at = AREA_AT[viewId]; if (!v || !at) return "";
    return '<button type="button" class="cr-here" data-up="' + esc(up) + '" aria-label="You are here: ' + esc(v.n) + '"><svg viewBox="0 0 358 196" aria-hidden="true" focusable="false">' + SIDE + '<circle cx="' + at[0] + '" cy="' + at[1] + '" r="30" class="fg-here"/></svg></button>';
  }
  var areaOpenId = null, areaScroll = null;
  function markArea(root, id) {
    Array.prototype.forEach.call(root.querySelectorAll(".mn-hs[data-hs], .mn-areas [data-areago]"), function (b) { var on = (b.getAttribute("data-hs") || b.getAttribute("data-areago")) === id; b.classList.toggle("sel", on && b.classList.contains("mn-hs")); b.setAttribute("aria-pressed", on); });
  }

  /* ---------- UI state ---------- */
  /* openShop: the Plan & shop item open on the part page; scrollShop: scroll to it once drawn; door: the branch you came
     through to the part page (care, fix, car, home); land: that door, waiting for the page to be drawn */
  var ui = { view: null, item: null, openCh: null, openStep: null, selView: null, arrange: false, from: null, openShop: null, scrollShop: null, door: null, land: null };
  /* Fix > What is happening? (Kyle, 2026-11-28): one list, the same eight things in the same order. Each row goes to the
     right tool: a troubleshooter (trees.js), Problem cases, the code lookup and log, Bulletins & recalls, Link, Ask about
     my car. Red warning lights come first: Volvo's manual says stop for those. A row with one way goes straight there;
     a row with several opens them in place. The old symptom page (trouble) is the last row, so nothing is listed twice. */
  var FIX_NOW = [
    { t: "A warning light", d: "Red lights first, then the check-engine, tire and start/stop messages.", r: [
      ["Red warning light (oil, brakes, temperature)", "kb:a-lights", "Volvo's manual says stop for these."],
      ["Check-engine light, steady or flashing", "tree:cel", "Whether to keep driving, and what to read."],
      ["Tire pressure light", "tree:tpms", "Always on, flashing, or after a fill-up."],
      ["Oil warning or message", "tree:oil", "Low oil message, or adding oil between changes."],
      ["Start/stop message", "tree:ss", "Why the engine is not stopping at lights."]] },
    { t: "A noise", d: "Brakes, a belt, a clunk or a rattle.", r: [
      ["Brakes feel or sound wrong", "tree:brakes", "Soft pedal, grinding, squeal or pulsing."],
      ["Belt squeal or chirp", "tree:belt", "Pitch, when it happens, what it points to."],
      ["Clunk, rattle or another noise", "tab:cases", "Describe it or send a photo; Claude keeps a case file."]] },
    { t: "A smell or steam", d: "Sweet, hot or burning.", r: [
      ["Temperature high, steam or a sweet smell", "tree:hot", "Stop safely if the temperature warning is red."],
      ["A burning smell or anything else", "tab:cases", "Describe it or send a photo."]] },
    { t: "A leak", d: "Spots under the car.", r: [
      ["Oil spots or low oil", "tree:oil", "Leak, or the engine using oil."],
      ["Coolant low or steam", "tree:hot", "Do not open the cap hot."],
      ["Another fluid", "tab:cases", "Describe it or send a photo."]] },
    { t: "Won't start", d: "Dead, slow, clicking or cranking without firing.", go: "tree:nostart" },
    { t: "A code", d: "A trouble code from a scanner, or read the car with Link.", r: [
      ["Look up a code", "tab:diag", "What it means, and your code log."],
      ["Read the car with Link", "tab:live", "The health check reads codes and monitors."]] },
    { t: "A recall or bulletin", d: "Volvo's repair bulletins and recalls for this car.", go: "tab:bulletins" },
    { t: "Something else", d: "Shaking, a flat tire, or describe it.", r: [
      ["Shaking or vibration", "tree:vibe", "Speed, braking or idle."],
      ["Flat tire: sealing kit and spare", "kb:a-tirekit", "Volvo's steps with the kit."],
      ["Describe it or send a photo", "tab:cases", "Noises, pulling, leaks, tire wear."],
      ["Ask about my car", "tab:diag", "Inside Claude only.", "ask"],
      ["All the guides, by symptom", "tab:trouble", "Every yes-or-no guide in one list."]] }
  ];
  function fixNowHtml() {
    var ab = $("askBox"), askOn = !!(ab && !ab.hidden);
    return '<p class="status">Red warning lights come first: Volvo\'s manual says stop for those.</p>' + FIX_NOW.map(function (c, i) {
      if (c.go) return '<button type="button" class="mn-ix tr-row" data-jump="' + esc(c.go) + '"><span class="b"><span class="t">' + esc(c.t) + '</span><span class="d">' + esc(c.d) + '</span></span><span class="st" aria-hidden="true">→</span></button>';
      return '<details class="tr-area tr-now" data-now="' + i + '"' + (i === 0 ? " open" : "") + '><summary class="mn-ix tr-row"><span class="b"><span class="t">' + esc(c.t) + '</span><span class="d">' + esc(c.d) + '</span></span><span class="st">' + c.r.length + '</span></summary><div class="tr-rows">' +
        c.r.filter(function (x) { return x[3] !== "ask" || askOn; }).map(function (x) { return '<button type="button" class="mn-ix tr-row sub" data-jump="' + esc(x[1]) + '"><span class="b"><span class="t">' + esc(x[0]) + '</span><span class="d">' + esc(x[2]) + "</span></span></button>"; }).join("") + "</div></details>";
    }).join("");
  }

  /* ---------- home: the car, the one next step, and how far along the path you are ---------- */
  function nextCard(api) {
    var x = compute(api), cur = x.cur, total = STAGES.length, pc = Math.round(x.nDone / total * 100), sd = storyD(api);
    var h = '<article class="mn-sheet mn-next"><div class="mn-kick"><span>' + (cur ? "NEXT · STEP " + cur.n + " OF " + total : "THE PATH IS COMPLETE") + '</span><button type="button" class="mn-link" data-jump="tab:path">The whole path</button></div>' +
      '<div class="mn-pbar" role="progressbar" aria-label="Path progress" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + x.nDone + '"><i style="width:' + pc + '%"></i></div>' +
      '<p class="status mn-mono">' + x.nDone + " OF " + total + " STEPS DONE · " + pc + " %</p>";
    if (cur) {
      var c = cur.kind === "ch" ? CH[cur.ch] : null, started = stageStarted(api, cur);
      var lab = cur.kind === "ch" ? (started ? "Continue" : "Start") : cur.kind === "g1" ? (started ? "Keep studying" : "Start studying") : cur.kind === "quiz" ? "Take the quiz" : "Take the mock G1";
      h += '<p class="mn-unit">UNIT ' + cur.unit.num + " OF " + UNITS.length + " · " + esc(cur.unit.t.toUpperCase()) + "</p><h3>" + esc(stageTitle(cur)) + "</h3><p>" + esc(stageDesc(cur)) + (c && c.time ? ' <span class="mn-mono">' + esc(c.time) + "</span>" : "") + "</p>" +
        '<button type="button" class="mn-cta" data-jump="path:next">' + lab + ' <span aria-hidden="true">→</span></button>';
      if (cur.park) h += '<details class="mn-park"><summary>Can\'t do this one yet?</summary><p>' + esc(cur.park) + " Set it aside and the path moves on. It stays on your list below and closes by itself once the work is on record.</p>" + '<button type="button" class="quiet" data-park="' + esc(cur.key) + '">Set it aside</button></details>';
    } else h += "<h3>Every step is done.</h3><p>The parts, the G1 study and the quizzes are all behind you. The Index has every page for looking things up.</p>";
    if (x.parked.length) h += '<p class="status mn-parked">Set aside: ' + x.parked.map(function (s) { return '<button type="button" class="mn-link" data-jump="' + esc(stageGo(s)) + '">' + esc("Step " + s.n + ", " + stageTitle(s)) + "</button>"; }).join(" · ") + "</p>";
    var pend = sd.pending || [];
    if (!(sd.seen || {}).pro) h += '<button type="button" class="mn-row" data-jump="story:pro"><span class="mn-pill new">Scene</span><span>The story behind the path: <b>The As-Is File</b>. A used Volvo, sold as-is, with no records.</span></button>';
    else if (pend.length) h += '<button type="button" class="mn-row" data-jump="story:' + esc(pend[0]) + '"><span class="mn-pill new">Scene</span><span>' + pend.length + (pend.length === 1 ? " scene is" : " scenes are") + " waiting. Watch</span></button>";
    return h + "</article>";
  }
  /* Link lives under Fix; while the adapter is connected (not the simulated car) Home has a shortcut to it (Kyle, Q2) */
  function linkNow() {
    var L = window.__link, k = null; try { k = L && L.sim ? L.sim() : null; } catch (e) {}
    if (!k || k.connecting || k.name === "Simulated V60") return "";
    return '<button type="button" class="hm-row mn-linknow" data-jump="tab:live"><span class="hm-b"><span class="hm-t">Link</span><span class="hm-s">The adapter is connected.</span></span><span class="pill ok">Open</span></button>';
  }
  /* Home (2026-11-26, Kyle chose the status board): what is wrong and what is due, then every section. home.js draws it. */
  function renderHome(api) {
    sweep(api);
    $("mnHome").innerHTML = (window.V60_HOME ? window.V60_HOME.html(api) : "").replace("<!--hm-link-->", linkNow());
    var ds = $("hmDraw"); if (ds) ds.innerHTML = areaDraw(api, null, "THE CAR · TAP AN AREA");
  }
  /* a tap on the drawing or an area chip: Home opens The car at that area; on The car the area opens or closes in place */
  function pickArea(api, id) {
    var onCar = !!(here && here.tab === "thecar");
    areaOpenId = onCar && areaOpenId === id ? null : id; areaScroll = areaOpenId;
    (foldMem.car || (foldMem.car = {}))["Areas and parts"] = true;
    if (onCar) renderBranch(api, "car"); else api.go("thecar");
  }
  /* Know your car: the side view and its five views, all open */
  function renderKnow(api) {
    sweep(api);
    var vi = VIEWS.map(function (v) { return { id: v.id, num: String(v.num), label: v.n, v: v }; });
    var at = function (it) { return { bay: [70, 74], wheel: [84, 156], cabin: [181, 76], under: [180, 174], body: [334, 116] }[it.id]; };
    var h = '<div class="mn-top"><h2 class="mn-h1">Know your car</h2>' +
      "<p>Tap a number to look into that part of the car. Each part has its own pages: what it is, how to check it, service, diagnosis and upgrades.</p></div>" +
      '<button type="button" class="hm-row mn-thiscar" data-jump="tab:my"><span class="hm-b"><span class="hm-t">This car</span><span class="hm-s">Facts decoded from your VIN, the spec sheet, your photos</span></span></button>';
    h += '<div class="mn-figwrap"><div class="mn-kick"><span>FIG. 0 · SIDE VIEW · SCHEMATIC</span></div>' + figure(api, { id: "home", n: "The car", fig: "side" }, vi, null, at) + "</div>";
    h += '<section class="mn-list"><div class="mn-kick"><span>THE FIVE VIEWS</span></div><button type="button" class="mn-ix open" data-ch="0"><span class="n">0</span><span>' + esc(PREFACE.n) + '</span><span class="st"></span></button>' +
      VIEWS.map(function (v) { return '<button type="button" class="mn-ix open" data-view="' + v.id + '"><span class="n">' + v.num + "</span><span>" + esc(v.n) + '</span><span class="st">' + v.items.length + " parts</span></button>"; }).join("") + "</section>";
    h += moreHtml("know");
    $("mnKnow").innerHTML = h;
  }
  /* ---------- the whole path: done units folded, the current unit open, later units by name only ---------- */
  function renderPath(api) {
    sweep(api);
    var x = compute(api), cur = x.cur;
    var h = '<div class="mn-top"><div class="mn-kick"><span>THE PATH</span></div><h2 class="mn-h1">One step at a time</h2>' +
      "<p>Safety first, then what the car is telling you and its history, then looking and checking one system at a time, each ending with its G1 study and quiz. Then servicing, diagnosing, upgrades, and the test. Each step opens when the one before it is done.</p>" +
      '<div class="mn-pbar"><i style="width:' + Math.round(x.nDone / STAGES.length * 100) + '%"></i></div><p class="status mn-mono">' + x.nDone + " OF " + STAGES.length + " STEPS DONE</p></div>";
    UNITS.forEach(function (u) {
      var ss = STAGES.filter(function (s) { return s.unit === u; }), nd = ss.filter(function (s) { return x.done[s.key]; }).length, here = cur && cur.unit === u, any = ss.some(function (s) { return x.reached[s.key]; });
      var st = nd === ss.length ? "closed" : here ? "resume" : any ? "open" : "locked";
      h += '<details class="mn-unitx ' + st + '"' + (here ? " open" : "") + '><summary><span class="n">' + u.num + '</span><span class="b"><span class="t">' + esc(u.t) + '</span><span class="kind">' + (st === "locked" ? "LOCKED · " + ss.length + " STEPS" : nd + " OF " + ss.length + " DONE") + '</span></span><span class="mn-tick" aria-hidden="true">' + (st === "closed" ? "✓" : here ? "●" : "") + "</span></summary>";
      if (st === "locked") h += '<p class="status">' + esc(u.d) + "</p>";
      else h += '<p class="status">' + esc(u.d) + '</p><div class="mn-list">' + ss.map(function (s) {
        var sst = stageState(api, s), lk = sst === "locked";
        return '<button type="button" class="mn-ix ' + (sst === "done" ? "closed" : sst === "current" ? "resume" : sst === "parked" ? "open" : "locked") + '"' + (lk ? ' aria-disabled="true"' : ' data-jump="' + esc(stageGo(s)) + '"') + '><span class="n">' + s.n + "</span><span>" + esc(stageTitle(s)) + '</span><span class="st">' + (sst === "done" ? "DONE" : sst === "current" ? "● NOW" : sst === "parked" ? "SET ASIDE" : "") + "</span></button>";
      }).join("") + "</div>";
      h += "</details>";
    });
    $("mnPath").innerHTML = h;
  }
  /* open the step the path is on: a chapter on its part page, a study list, a quiz */
  function goNext(api) {
    var x = compute(api), s = x.cur; if (!s) { api.go("path"); return; }
    if (s.kind === "ch") open(api, "ch", s.ch); else api.jump(stageGo(s));
  }
  /* ---------- the index: every page, drawn from the tree, branch by branch ---------- */
  function renderIndex(api) {
    sweep(api);
    var h = '<div class="mn-top"><h2 class="mn-h1">Index</h2><p>All the pages, by branch.</p></div>';
    h += '<section class="mn-list tr-index"><button type="button" class="mn-ix tr-row" data-jump="tab:search"><span class="b"><span class="t">Search</span><span class="d">' + esc(TREE.search.d) + "</span></span></button></section>";
    ["care", "fix", "car", "papers"].forEach(function (br) {
      var root = BRANCH[br].tab, rows = [];
      folds(br).forEach(function (f) { f.rows.forEach(function (k) { if (k !== "item:0" && shown(k)) rows.push(k); }); });
      h += '<section class="mn-list tr-index" data-branch="' + br + '"><div class="mn-kick"><button type="button" class="mn-link tr-up" data-jump="tab:' + root + '">' + esc(BRANCH[br].n.toUpperCase()) + "</button></div>" +
        rows.map(function (k) { var n = TREE[k]; return rowHtml(k, n.p !== root, n.view ? VIEWS.filter(function (q) { return q.id === n.view; })[0].num : null); }).join("") + "</section>";
    });
    $("mnIndex").innerHTML = h;
  }
  /* the first chapter of a view the path reaches */
  function firstCh(v) { var best = null; v.items.forEach(function (it) { it.chapters.forEach(function (c) { var s = STAGE_OF_CH[c.id]; if (s && (!best || s.n < STAGE_OF_CH[best.id].n)) best = c; }); }); return best; }
  /* ---------- the tree (Kyle, 2026-11-28): every page has one name, one branch and one parent ----------
     Home, then four branches (Care, Fix, The car, Papers), then their pages: three levels. Every page hangs straight from
     its branch; only a part page sits one step further in, under its area, which opens in place on The car. b: branch (home, care, fix,
     car, papers); p: the parent page; g: the fold on the branch page the page sits in; o: order; d: one plain line for
     the branch page and the Index. The five areas of the car are "view:<id>" (parent: The car) and a part page's parent
     is always its area ("view:<area>"). A row with jump opens a section inside another page instead of a page of its
     own. Pages not listed are retired: kept in the code with their data, reached only by window.V60_ALIAS (tidy.js). */
  var BRANCH = { home: { tab: "car", n: "Home" }, care: { tab: "care", n: "Care", t: "Look after it" }, fix: { tab: "fix", n: "Fix", t: "Something's wrong" }, car: { tab: "thecar", n: "The car", t: "The car" }, papers: { tab: "papers", n: "Papers", t: "Papers" } };
  var TREE = {
    car: { n: "Home", b: "home", p: null, o: 0 },
    care: { n: "Care", b: "care", p: "car", o: 1, d: "Look after it: what is due, the service log, plan and shop." },
    fix: { n: "Fix", b: "fix", p: "car", o: 2, d: "Something's wrong: a noise, a light, a code, a recall." },
    thecar: { n: "The car", b: "car", p: "car", o: 3, d: "Every area and part, and what each one does." },
    papers: { n: "Papers", b: "papers", p: "car", o: 4, d: "Receipts, documents, tools, settings." },
    index: { n: "Index", b: "home", p: "car", o: 9, d: "All the pages, by branch." },
    search: { n: "Search", b: "home", p: "car", o: 8, d: "Parts, articles, codes, warning lights and jobs, offline." },
    maint: { n: "Maintenance", b: "care", p: "care", g: "Due now and soon", o: 10, d: "Volvo's schedule against your service log, the oil watch and reminders." },
    vsched: { n: "Volvo's 2016 schedule", b: "care", p: "care", g: "Due now and soon", o: 11, d: "The printed rows for this engine, with page numbers." },
    shop: { n: "Plan & shop", b: "care", p: "care", g: "Plan & shop", o: 20, d: "Every item by section of the car, and the ways to get it done." },
    plan: { n: "Your plan", b: "care", p: "care", g: "Plan & shop", o: 21, d: "The jobs you picked, DIY or shop, and the text for a shop quote." },
    diy: { n: "How-to jobs", b: "care", p: "care", g: "Plan & shop", o: 22, d: "Step-by-step jobs, each with its source." },
    upgrades: { n: "Upgrades", b: "care", p: "care", g: "Plan & shop", o: 23, d: "Ranked for this car. Prices only where a source listed one." },
    reco: { n: "Claude's suggestions", b: "care", p: "care", g: "Claude's suggestions", o: 30, d: "Claude's own list, each marked likely or unconfirmed. Not Volvo's schedule." },
    fuel: { n: "Fuel & costs", b: "care", p: "care", g: "Fuel, costs and drives", o: 40, d: "Fill-ups, real mileage and what the car costs to own." },
    trouble: { n: "What is happening?", b: "fix", p: "fix", g: "What is happening?", o: 10, d: "Pick what the car is doing. Yes-or-no guides narrow it down." },
    codes: { n: "Look up a code", b: "fix", p: "fix", g: "What is happening?", o: 11, jump: "tab:diag", d: "What a trouble code means, and your code log." },
    cases: { n: "Problem cases", b: "fix", p: "fix", g: "Describe it or send a photo", o: 20, d: "Noises, vibration, pulling, brakes, leaks: describe it or send a photo." },
    bulletins: { n: "Bulletins & recalls", b: "fix", p: "fix", g: "Recalls and bulletins", o: 30, d: "Volvo's repair bulletins and recalls for this car." },
    live: { n: "Link", b: "fix", p: "fix", g: "Read the car", o: 40, d: "Read the car through the Bluetooth OBD adapter." },
    lab: { n: "Data lab", b: "fix", p: "fix", g: "Read the car", o: 41, d: "Load a log from a scanner app and chart every channel." },
    know: { n: "Know your car", b: "car", p: "thecar", g: "Areas and parts", o: 10, d: "The side view with its five areas." },
    "item:0": { n: PREFACE.n, b: "car", p: "thecar", g: "Areas and parts", o: 11, d: "" },
    my: { n: "This car", b: "car", p: "thecar", g: "This car", o: 30, d: "Facts decoded from your VIN, the spec sheet, your photos." },
    kb: { n: "Library", b: "car", p: "thecar", g: "Library and how it works", o: 40, d: "Articles, with sources." },
    learn: { n: "How it works", b: "car", p: "thecar", g: "Library and how it works", o: 41, d: "How the turbo engine moves air and oil." },
    glove: { n: "Glovebox", b: "papers", p: "papers", g: "Glovebox and documents", o: 10, d: "Receipts, papers, coverage and tools." },
    docs: { n: "Documents", b: "papers", p: "papers", g: "Glovebox and documents", o: 11, d: "Any paper about the car, read on this phone and sorted." },
    unlocks: { n: "Adapters and tools", b: "papers", p: "papers", g: "Adapters and tools", o: 20, d: "What this app cannot do by itself, and a way to get it done." },
    settings: { n: "Settings", b: "papers", p: "papers", g: "Settings and backup", o: 30, d: "Sync, backup and how much detail the app shows." },
    track: { n: "G1 study (optional)", b: "papers", p: "papers", g: "G1 study (optional)", o: 40, d: "ASE's G1 tasks and practice quizzes, if you want them." }
  };
  VIEWS.forEach(function (v) { TREE["view:" + v.id] = { n: v.n, b: "car", p: "thecar", g: "Areas and parts", o: 12 + (+v.num), d: "", parts: v.items.length, view: v.id }; });
  /* the key for a place: a tab, an area ("view:<id>") or a part ("item:<id>", whose parent is its area) */
  function keyOf(loc) { return !loc ? null : loc.tab === "view" ? "view:" + loc.id : loc.tab === "item" ? "item:" + loc.id : loc.tab; }
  function node(key) {
    if (TREE[key]) return TREE[key];
    var m = /^item:(.+)$/.exec(key || ""), it = m && ITEMS.filter(function (q) { return q.id === m[1]; })[0];
    return it ? { n: it.n, b: "car", p: "view:" + it.view, o: 0 } : null;
  }
  function locOf(key) { var m = /^(view|item):(.+)$/.exec(key); return m ? { tab: m[1], id: m[2] } : { tab: key }; }
  function nodeName(key) { var n = node(key); return n ? n.n : key; }
  /* the pages under a parent, in order */
  function kids(key) { return Object.keys(TREE).filter(function (k) { return TREE[k].p === key; }).sort(function (a, b) { return TREE[a].o - TREE[b].o; }); }
  /* every row on a branch page, grouped by fold: the branch's own children, each followed by its children */
  function folds(br) {
    var root = BRANCH[br].tab, out = [], by = {};
    kids(root).forEach(function (k) {
      var g = TREE[k].g || TREE[k].n; if (!by[g]) { by[g] = { g: g, rows: [] }; out.push(by[g]); }
      by[g].rows.push(k); kids(k).forEach(function (c) { by[g].rows.push(c); });
    });
    return out;
  }
  function seen(tab) { return !!($("p-" + tab) && (!window.V60_GATE || window.V60_GATE.visible(tab))); }
  function pageName(tab) { return nodeName(tab); }
  function rowAttr(k) { var n = TREE[k]; return n && n.jump ? 'data-jump="' + esc(n.jump) + '"' : n && n.view ? 'data-view="' + esc(n.view) + '"' : /^item:/.test(k) ? 'data-ch="' + esc(k.slice(5)) + '"' : 'data-jump="tab:' + esc(k) + '"'; }
  function shown(k) { var n = TREE[k]; return !!n && !!(n.jump || n.view || /^item:/.test(k) || seen(k)); }
  /* lb: [title, line] in place of the page's own, where a fold of the same name would repeat it */
  function rowHtml(k, sub, num, st, lb) { var n = TREE[k], t = lb ? lb[0] : n.n, dd = lb ? lb[1] : n.d; return '<button type="button" class="mn-ix tr-row' + (sub ? " sub" : "") + '" ' + rowAttr(k) + ">" + (num != null ? '<span class="n">' + esc(num) + "</span>" : "") + '<span class="b"><span class="t">' + esc(t) + "</span>" + (dd ? '<span class="d">' + esc(dd) + "</span>" : "") + '</span><span class="st">' + esc(st || (n.view ? n.parts + " parts" : "")) + "</span></button>"; }
  /* a branch page (Kyle, 2026-11-28): the branch name, one plain line, then its folds. A fold is a name with one line
     about what is in it; it opens in place to its pages. At most five folds, never more than two deep: on The car each
     area opens its parts in place. Fix opens with "What is happening?" (the symptom list). #hmBrDraw is the slot for the
     car drawing on The car. */
  var BR_LEDE = { care: "What is due, the service log, plans and shopping.", fix: "Pick what the car is doing, or look something up.", car: "Every area and part, and what each one does.", papers: "Receipts, documents, tools and settings." };
  var FOLD_D = { "Areas and parts": "The five areas of the car, and the parts in each.", "Due now and soon": "Volvo's schedule against your service log, and the log itself.", "Plan & shop": "What the car needs by section or by need, your plan, how-to jobs, then upgrades.", "Claude's suggestions": "Claude's own list, each marked how sure it is. Not Volvo's schedule.", "Fuel, costs and drives": "Recorded drives from the iPhone app, fill-ups and what the car costs.", "What is happening?": "Start from what the car is doing, or from a code.", "Read the car": "Link reads the car through the adapter. The Data lab charts a saved log.", "Library and how it works": "Articles with sources, and how the turbo engine moves air and oil.", "Glovebox and documents": "Receipts, coverage and tools, and any other paper about the car." };
  /* Care (Kyle, 2026-11-28): the one place for what the car needs. Each fold shows its content in place, then the pages
     under it: the due list (the same list Home's Coming due shows the top of), the catalog's groups by need, Claude's top
     suggestions (their own list, with how sure Claude is), the Recorded drives card. A fold with nothing to show in place
     and one page stays a plain link. top: html before the rows; after: html after the row with that key; st: a row's
     right-hand note. */
  var FOLD_ID = { "Due now and soon": "due", "Plan & shop": "shop", "Claude's suggestions": "reco", "Fuel, costs and drives": "fuel" };
  var FOLD_EXTRA = {
    "Due now and soon": function (api) { return { top: window.V60_HOME && window.V60_HOME.due ? window.V60_HOME.due(api) + '<div class="row tr-act"><button type="button" class="quiet" data-jump="tab:records">Log a service</button></div>' : "" }; },
    "Plan & shop": function (api) { return window.V60_SHOP && window.V60_SHOP.fold ? window.V60_SHOP.fold(api) : {}; },
    "Claude's suggestions": function (api) { return { top: window.V60_RECO && window.V60_RECO.foldHtml ? window.V60_RECO.foldHtml(api) : "", lb: { reco: ["All of Claude's suggestions", "Each with its evidence and sources, and Done or Not interested."] } }; },
    "Fuel, costs and drives": function (api) { return { top: window.V60_DRIVES && window.V60_DRIVES.html ? window.V60_DRIVES.html(api) : "" }; }
  };
  function extraFor(api, br, g) { if (br !== "care" || !FOLD_EXTRA[g]) return {}; try { return FOLD_EXTRA[g](api) || {}; } catch (e) { console.error("care fold", g, e); return {}; } }
  /* which folds are open, per branch, kept for the session so a redraw does not close what you opened; "fold:<id>" opens one */
  var foldMem = {}, foldWant = null;
  function dueCount(api) { try { return window.V60_HOME ? window.V60_HOME.schedule(api).filter(function (r) { return r.rank < 3; }).length : 0; } catch (e) { return 0; } }
  var FIX_LISTED = { "Describe it or send a photo": 1, "Recalls and bulletins": 1 };
  function renderBranch(api, br) {
    var B = BRANCH[br], root = B.tab, el = $("mnBr-" + root); if (!el) return;
    var h = '<div class="mn-top"><h2 class="mn-h1">' + esc(B.t) + '</h2><p class="tr-lede">' + esc(BR_LEDE[br]) + "</p></div>";
    if (br === "car") h += '<div id="hmBrDraw" class="hm-slot" data-slot="drawing">' + areaDraw(api, areaOpenId) + '<button type="button" class="mn-link" data-jump="tab:know">Know your car: every view as a list</button></div>';
    var first = true, mem = foldMem[br] || (foldMem[br] = {}), want = foldWant; foldWant = null;
    h += folds(br).map(function (f) {
      var rows = f.rows.filter(shown).filter(function (k) { return !(br === "car" && k === "know"); }), isNow = br === "fix" && f.g === "What is happening?"; if (isNow) rows = []; if (br === "fix" && FIX_LISTED[f.g]) return ""; if (!rows.length && !isNow) return "";
      var lead = TREE[rows[0]] || {}, desc = FOLD_D[f.g] || lead.d || "", pill = "", ex = extraFor(api, br, f.g), after = ex.after || {}, st = ex.st || {}, fid = FOLD_ID[f.g] || "";
      /* a fold that would hold one page, with nothing to show in place, is a plain link to that page under its own name */
      if (rows.length === 1 && !isNow && !lead.view && !ex.top && !after[rows[0]]) { first = false; return '<button type="button" class="tr-fold tr-go" ' + rowAttr(rows[0]) + (fid ? ' data-fold="' + fid + '"' : "") + '><span class="tr-sum"><span class="tr-t">' + esc(lead.n) + '</span><span class="tr-d">' + esc(lead.d || desc) + '</span></span><span class="tr-ar" aria-hidden="true">→</span></button>'; }
      if (br === "care" && f.g === "Due now and soon") { var dn = dueCount(api); if (dn) pill = '<span class="pill watch">' + dn + " due</span>"; }
      var open = want ? fid === want : mem[f.g] != null ? mem[f.g] : first || (br === "car" && f.g === "Areas and parts"); first = false;
      if (want) mem[f.g] = open;
      var body = isNow ? fixNowHtml() : "";
      if (ex.top) body += '<div class="tr-inline">' + ex.top + "</div>";
      body += rows.map(function (k) {
        var n = TREE[k], sub = n.p !== root;
        if (!n.view) return rowHtml(k, sub, null, st[k], (ex.lb || {})[k]) + (after[k] || "");
        var v = VIEWS.filter(function (q) { return q.id === n.view; })[0];
        return '<details class="tr-area" data-area="' + esc(v.id) + '"' + (areaOpenId === v.id ? " open" : "") + '><summary class="mn-ix tr-row"><span class="n">' + v.num + '</span><span class="b"><span class="t">' + esc(v.n) + '</span></span><span class="st">' + v.items.length + " parts</span></summary><div class=\"tr-rows\">" +
          v.items.map(function (it) { return '<button type="button" class="mn-ix tr-row sub" data-item="' + esc(it.id) + '"><span class="n">' + esc(it.num) + '</span><span class="b"><span class="t">' + esc(it.n) + "</span></span></button>"; }).join("") +
          '<button type="button" class="mn-ix tr-row sub" data-view="' + esc(v.id) + '"><span class="b"><span class="t">' + esc(v.n) + ": the drawing</span></span></button></div></details>";
      }).join("");
      return '<details class="mn-fold tr-fold"' + (fid ? ' data-fold="' + fid + '"' : "") + ' data-g="' + esc(f.g) + '"' + (open ? " open" : "") + '><summary><span class="tr-sum"><span class="tr-t">' + esc(f.g) + '</span><span class="tr-d">' + esc(desc) + "</span></span>" + pill + '<span class="tr-pm" aria-hidden="true"></span></summary><div class="tr-rows">' + body + "</div></details>";
    }).join("");
    el.innerHTML = h;
    if (areaScroll) { var ae = el.querySelector('details.tr-area[data-area="' + areaScroll + '"]'); areaScroll = null; if (ae && ae.scrollIntoView) try { ae.scrollIntoView({ block: "start" }); } catch (e) {} }
    if (want) { var fe = el.querySelector('[data-fold="' + want + '"]'); if (fe && fe.scrollIntoView) try { fe.scrollIntoView({ block: "start" }); } catch (e) {} }
  }
  /* fold:<id> opens that fold on its branch page (due, shop, reco, fuel on Care) */
  function openFold(api, id) {
    var br = null; Object.keys(FOLD_ID).forEach(function (g) { if (FOLD_ID[g] === id) ["care", "fix", "car", "papers"].forEach(function (b) { if (folds(b).some(function (f) { return f.g === g; })) br = b; }); });
    if (!br) return false;
    foldWant = id; api.go(BRANCH[br].tab); return true;
  }
  /* "More in <branch>": the pages beside this one and under it, at the foot of every full page in the tree */
  var OWN = { car: 1, care: 1, fix: 1, thecar: 1, papers: 1, know: 1, view: 1, item: 1, index: 1, path: 1 };
  function moreHtml(tab) {
    var n = TREE[tab]; if (!n || !n.p) return "";
    var list = kids(tab).concat(kids(n.p).filter(function (k) { return k !== tab; })).filter(function (k) { return !TREE[k].view && !/^item:/.test(k) && shown(k); });
    var br = BRANCH[n.b];
    return list.length ? '<nav class="mn-also" aria-label="More in ' + esc(br.n) + '"><div class="mn-kick"><span>' + esc(("More in " + br.n).toUpperCase()) + '</span></div><div class="mn-chips">' + list.map(function (k) { return '<button type="button" class="mn-chip" ' + rowAttr(k) + ">" + esc(TREE[k].n) + "</button>"; }).join("") + "</div></nav>" : "";
  }
  function rootAlso(tab) {
    var p = $("p-" + tab); if (!p || OWN[tab] || !TREE[tab]) return;
    var el = $("also-" + tab); if (!el) { el = document.createElement("div"); el.id = "also-" + tab; el.className = "mn mn-alsofoot"; }
    if (p.lastElementChild !== el) p.appendChild(el);
    el.innerHTML = moreHtml(tab);
  }

  /* ---------- a view ---------- */
  function renderView(api) {
    sweep(api);
    var v = VIEWS.filter(function (q) { return q.id === ui.view; })[0]; if (!v) { api.go("car"); return; }
    var d = D(api), items = v.items.map(function (it) { return { id: it.id, num: it.num, label: it.n, it: it }; });
    var sel = ui.item && items.some(function (q) { return q.id === ui.item && q.it.view === v.id; }) ? ui.item : (d.sel[v.id] && items.some(function (q) { return q.id === d.sel[v.id]; }) ? d.sel[v.id] : items[0].id);
    d.sel[v.id] = sel;
    var pv = d.views[v.id], photo = pv && pv.photo ? (api.state.photos || []).filter(function (p) { return p.id === pv.photo; })[0] : null;
    var h = '<div class="mn-top"><div class="mn-kick"><span>AREA ' + v.num + "</span></div>" +
      '<div class="mn-title"><h2>' + esc(v.n) + '</h2><div class="mn-seg" role="group" aria-label="Figure"><button type="button" data-fm="draw" aria-pressed="' + !photo + '">Drawing</button><button type="button" data-fm="photo" aria-pressed="' + !!photo + '">Your photo</button></div></div></div>';
    h += '<div class="mn-figwrap"><div class="mn-kick"><span>FIG. ' + v.num + "-1 · " + esc(photo ? "YOUR PHOTO, " + photo.date : (FIG[v.fig] || FIG.side).cap.toUpperCase() + " · SCHEMATIC") + "</span>" + (photo ? '<button type="button" class="mn-link" data-arrange="1" aria-pressed="' + ui.arrange + '">' + (ui.arrange ? "Done moving" : "Move points") + "</button>" : "") + "</div>" + figure(api, v, items, sel, function (it) { return it.it.at; }) +
      (ui.arrange ? '<p class="status">Drag a number to where that part really is on your photo. Positions are saved as you go.</p>' : "") + "</div>";
    if (ui.fm === "photo" && !photo) h += photoPicker(api, v);
    var si = items.filter(function (q) { return q.id === sel; })[0];
    if (si) {
      var it = si.it;
      h += '<article class="mn-sheet"><div class="mn-kick"><span>PART ' + esc(it.num) + "</span></div><h3>" + esc(it.n) + "</h3><p>" + esc(it.d) + "</p>" +
        '<button type="button" class="mn-cta" data-item="' + it.id + '">Open ' + esc(it.num) + " " + esc(it.n) + ' <span aria-hidden="true">→</span></button></article>';
    }
    h += '<section class="mn-list"><div class="mn-kick"><span>PARTS IN THIS AREA</span></div>' + items.map(function (q) {
      var it = q.it;
      return '<button type="button" class="mn-ix" data-item="' + it.id + '"><span class="n">' + esc(it.num) + "</span><span>" + esc(it.n) + '</span><span class="st">' + it.chapters.length + " chapters</span></button>";
    }).join("") + "</section>";
    $("mnView").innerHTML = h;
  }
  var VIEW_PHOTO = { bay: ["bay"], wheel: ["tread", "sidewall", "brake"], cabin: ["dash", "other", "interior"], body: ["other", "label"], under: ["leak"] };
  function photoPicker(api, v) {
    var kinds = VIEW_PHOTO[v.id] || ["other"], ph = (api.state.photos || []).filter(function (p) { return kinds.indexOf(p.kind) >= 0; }).slice(-8).reverse();
    return '<section class="mn-sheet"><div class="mn-kick"><span>YOUR PHOTO AS THE FIGURE</span></div><p>' + esc(v.hint) + '</p>' + (ph.length ? '<div class="mn-thumbs">' + ph.map(function (p) { return '<button type="button" data-usephoto="' + p.id + '"><img src="' + esc(api.photoUrl(p)) + '" alt="' + esc(p.kind) + " photo from " + esc(p.date) + '"><span>' + esc(p.date) + "</span></button>"; }).join("") + "</div><p class=\"status\">Tap one. The points start where they sit on the drawing; drag each to where it is on your car.</p>" : '<p class="status">No matching photo saved yet.</p>') + '<button type="button" class="quiet" data-jump="tab:my">Add a photo</button></section>';
  }

  /* ---------- a part: its whole manual on one page. Chapters are sections; each step opens in place with the article,
     the lesson, the job or the troubleshooter inside it, so nothing sends you to another page to read. ---------- */
  var TREE_UI = {};
  function kid(k) { return "mn-train-" + k.replace(/[^a-z0-9]/gi, "_"); }
  function goBtn(o, k) { return '<button type="button" class="' + (o.tick && o.done ? "quiet" : "") + '" data-go="' + esc(o.go) + '" data-k="' + esc(k) + '">' + (o.tick && o.done ? "Open again" : "Go") + "</button>"; }
  function manBtn(s, k) { return '<button type="button" class="quiet" data-man="' + esc(s.manual || k) + '">Mark done</button>'; }
  function treeHtml(api, id, k) {
    var tr = tree(id); if (!tr) return "";
    var path = TREE_UI[k] || [tr.start], node = tr.n[path[path.length - 1]], h = '<div class="mn-inl mn-tree"><p class="mn-mono status">' + esc(tr.t.toUpperCase()) + "</p>";
    path.slice(0, -1).forEach(function (pid, i) { var pn = tr.n[pid]; h += '<p class="status">' + esc(pn.q) + " <b>" + (path[i + 1] === pn.y ? "Yes" : "No") + "</b></p>"; });
    if (node.q) h += "<p><b>" + esc(node.q) + '</b></p><div class="row"><button type="button" data-tree="' + esc(k) + ':y">Yes</button><button type="button" data-tree="' + esc(k) + ':n">No</button>' + (path.length > 1 ? '<button type="button" class="quiet" data-tree="' + esc(k) + ':back">Back</button>' : "") + "</div>";
    else h += '<div class="mn-note sev-' + esc(node.sev || "watch") + '"><p>' + esc(node.r) + "</p>" + (node.cost ? '<p class="status">' + esc(node.cost) + "</p>" : "") + '<div class="row">' + (node.go || []).map(function (g) { return '<button type="button" class="quiet" data-jump="' + esc(g[1]) + '">' + esc(g[0]) + "</button>"; }).join("") + '<button type="button" class="quiet" data-tree="' + esc(k) + ':restart">Start over</button></div></div>';
    return h + "</div>";
  }
  function stepBody(api, c, i, o, k) {
    var s = c.steps[i], h = "";
    if (o.why) h += "<p>" + esc(o.why) + "</p>";
    if (s.kb) { var a = article(s.kb); h += a && window.V60_KB ? '<div class="mn-inl kbart">' + window.V60_KB.articleHtml(api, a) + "</div>" : '<div class="row">' + goBtn(o, k) + "</div>"; }
    else if (s.mission) h += '<div class="mn-inl mn-train" id="' + kid(k) + '"></div>';
    else if (s.diy) h += window.V60_DIYUI ? '<div class="mn-inl">' + window.V60_DIYUI.html(api, s.diy) + "</div>" : '<div class="row">' + goBtn(o, k) + "</div>";
    else if (s.tree) h += treeHtml(api, s.tree, k);
    else h += '<div class="row">' + (o.go ? goBtn(o, k) : "") + (o.tick && o.manual && !o.done ? manBtn(s, k) : "") + "</div>";
    return h;
  }
  function chapterHtml(api, c, d, x) {
    var it = c.item;
    var h = '<section class="mn-chs" id="ch-' + esc(c.id) + '"><div class="mn-chh2"><span class="mn-num">' + esc(c.id) + '</span><div class="b"><h3>' + esc(c.t) + (it ? ' <span class="mn-tier">' + esc(TIER[c.tier].split(" ")[0]) + "</span>" : "") + "</h3><p>" + esc(c.d) + (c.time ? ' <span class="mn-mono">' + esc(c.time) + "</span>" : "") + "</p></div></div>";
    h += '<div class="mn-steps">' + c.steps.map(function (s, i) {
      var o = info(api, c, i), k = stepKey(c, i), open = ui.openStep === k, td = o.tick && o.done;
      return '<details class="mn-stepx' + (td ? " done" : "") + '" data-k="' + esc(k) + '"' + (open ? " open" : "") + '><summary><span class="n">' + (i + 1) + '</span><span class="b"><span class="t">' + esc(o.t) + '</span><span class="kind">' + esc(o.kind.toUpperCase()) + (o.optional ? " · OPTIONAL" : "") + "</span></span>" + (o.tick ? '<span class="mn-tick" aria-label="' + (td ? "done" : "not yet") + '">' + (td ? "✓" : "") + "</span>" : "") + '</summary><div class="mn-stepb">' + (open ? stepBody(api, c, i, o, k) : "") + "</div></details>";
    }).join("") + "</div>";
    return h + "</section>";
  }
  /* after something inside an open step changes (a quiz graded, a job ticked), update the ticks without redrawing the page */
  function refreshTicks(api) {
    bust(); var x = compute(api), root = $("mnItem"); if (!root) return;
    root.querySelectorAll("details.mn-stepx").forEach(function (dt) {
      var k = dt.getAttribute("data-k"), c = CH[k.split(":")[0]], i = +k.split(":")[1]; if (!c || !c.steps[i]) return;
      var o = info(api, c, i), tick = dt.querySelector(".mn-tick"), td = o.tick && o.done; dt.classList.toggle("done", td); if (tick) { tick.textContent = td ? "✓" : ""; tick.setAttribute("aria-label", td ? "done" : "not yet"); }
    });
    if (sweep(api)) renderItem(api);
  }
  function mountOpen(api) {
    /* the open step's lesson is rendered by Training into its container; an open article counts as read */
    if (!ui.openStep) return;
    var c = CH[ui.openStep.split(":")[0]], i = +ui.openStep.split(":")[1], s = c && c.steps[i]; if (!s) return;
    if (s.mission && api.trainInto) api.trainInto(kid(ui.openStep), s.mission);
    if (s.kb && window.V60_KNOW && window.V60_KNOW.discover && !window.V60_KNOW.read(s.kb)) { window.V60_KNOW.discover("a", s.kb); api.save(); }
  }
  /* your condition rating for this part (moved here from The bay page, 2026-11-27): core's rating buttons work anywhere */
  function rateHtml(api, it) {
    var pid = it.part, part = pid && api.partById ? api.partById(pid) : null; if (!part) return "";
    var r = api.ratingOf(pid), rec = api.state.rate && api.state.rate[pid], L = ["Unrated", "Failed", "Poor", "Fair", "Good", "New"];
    return '<details class="mn-fold mn-rate"><summary><span class="mn-kick"><span>YOUR RATING · ' + esc(part.name).toUpperCase() + '</span><span>' + L[r].toUpperCase() + (rec && rec.d ? " · " + esc(rec.d) : "") + "</span></span></summary>" +
      '<p class="status">Rate it after you look. Ratings feed the home page\'s findings.</p><div class="seg mn-rateseg" role="group" aria-label="Rating">' +
      [0, 1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-rate="' + esc(pid) + ":" + n + '" aria-pressed="' + (r === n) + '">' + (n ? n + " " + L[n] : L[0]) + "</button>"; }).join("") + "</div></details>";
  }
  /* ---------- the part page's Plan & shop section (Kyle, 2026-11-28: one page per part) ----------
     The Plan & shop catalog's items for this part (shop.js draws each row and its four ways: check it yourself, do it
     yourself only with a sourced step-by-step, have a shop do it, ask Claude). It sits after Know, Check and Service,
     before Diagnose and Upgrade. Only one item is open at a time; its four ways are drawn when it opens. */
  function shopIds(api, it) { return it && window.V60_SHOP && window.V60_SHOP.ids ? window.V60_SHOP.ids(api, it.id) : []; }
  function shopSection(api, it) {
    if (!shopIds(api, it).length) return "";
    var pn = Object.keys((api.mod("shop") || {}).plan || {}).length;
    return '<section class="mn-chs mn-spsec" id="ch-shop"><div class="mn-chh2"><span class="mn-num" aria-hidden="true"></span><div class="b"><h3>Plan &amp; shop</h3><p>What it costs, and four ways to deal with it: check it yourself, do it yourself (only with a sourced step-by-step), have a shop do it, or ask Claude. Prices appear only where a source gives one, and are estimates.</p></div></div>' +
      '<div class="mn-steps" id="mnShopRows">' + window.V60_SHOP.partRows(api, it.id, ui.openShop) + "</div>" +
      '<p class="status mn-spfoot"><button type="button" class="mn-link" data-jump="tab:plan">Your plan' + (pn ? " (" + pn + (pn === 1 ? " job" : " jobs") + ")" : "") + '</button> · <button type="button" class="mn-link" data-jump="tab:shop">The whole car in Plan &amp; shop</button></p></section>';
  }
  /* after adding to the plan or opening another item: redraw only the rows, so an open lesson above stays as it is */
  function redrawShop(api) {
    var el = $("mnShopRows"), it = ITEMS.filter(function (q) { return q.id === ui.item; })[0]; if (!el || !it || $("p-item").hidden) return;
    el.innerHTML = window.V60_SHOP.partRows(api, it.id, ui.openShop);
    var f = el.parentNode.querySelector(".mn-spfoot [data-jump=\"tab:plan\"]"), pn = Object.keys((api.mod("shop") || {}).plan || {}).length;
    if (f) f.textContent = "Your plan" + (pn ? " (" + pn + (pn === 1 ? " job" : " jobs") + ")" : "");
  }
  /* the door you came through decides where the part page opens (Kyle, 2026-11-28): from Care, Plan & shop with its
     first item open (or Service, then Check, when the part has no Plan & shop items); from Fix, Diagnose with its first
     step open; from The car (or anywhere else), the top of the page, which is Know */
  function land(api, it) {
    var L = ui.land; ui.land = null; if (!it || !L) return;
    var first = function (t) { return it.chapters.filter(function (c) { return c.tier === t; })[0]; };
    if (L === "fix") { var dc = first("D"); if (dc) { ui.openCh = dc.id; ui.openStep = null; } }
    else if (L === "care") {
      var ids = shopIds(api, it);
      if (ids.length) { ui.openShop = ids[0]; ui.scrollShop = ids[0]; }
      else { var sc = first("S") || first("C"); if (sc) { ui.openCh = sc.id; ui.openStep = null; } }
    }
  }
  function renderItem(api) {
    sweep(api);
    var d = D(api), x = compute(api), it = ui.item === "0" ? null : ITEMS.filter(function (q) { return q.id === ui.item; })[0];
    if (ui.item !== "0" && !it) { api.go("car"); return; }
    land(api, it);
    var chapters = it ? it.chapters : [PREFACE], v = it ? it.viewObj : null;
    /* arriving at a chapter opens it (the glow stops) and makes it the one to pick up */
    if (ui.openCh && CH[ui.openCh] && x.open[ui.openCh]) { var oc = CH[ui.openCh]; if (!d.opened[oc.id]) d.opened[oc.id] = api.todayStr(); if (!x.closed[oc.id]) d.last = oc.id; if (!ui.openStep) for (var i = 0; i < oc.steps.length; i++) if (!info(api, oc, i).done) { ui.openStep = stepKey(oc, i); break; } api.save(); bust(); x = compute(api); }
    var areas = it && window.V60_TRACK ? window.V60_TRACK.areaOf(it.id) : [];
    var h = '<div class="mn-top"><div class="mn-kick"><span>' + (it ? "PART " + esc(it.num) + " · " + esc(v.n.toUpperCase()) : "THE CAR") + "</span></div>" +
      '<h2 class="mn-h1">' + esc(it ? it.n : PREFACE.n) + "</h2></div>";
    if (it) {
      h += "<p>" + esc(it.d) + "</p>";
      var spec = (it.spec || []).slice(), dot = lastDot(api, it); if (dot) spec.push(["DOT read from your photo", dot + " (unconfirmed)"]);
      h += rateHtml(api, it);
      if (spec.length) h += '<details class="mn-fold"' + (spec.length <= 3 ? " open" : "") + '><summary><span class="mn-kick"><span>YOUR CAR · ' + spec.length + " FACTS</span>" + (dot ? '<span class="mn-amber">UNCONFIRMED WHERE SAID</span>' : "") + '</span></summary><dl class="mn-spec">' + spec.map(function (s) { return "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>"; }).join("") + "</dl></details>";
    }
    var cut = chapters.map(function (c) { return c.tier === "D" || c.tier === "U"; }).indexOf(true); if (cut < 0) cut = chapters.length;
    h += chapters.slice(0, cut).map(function (c) { return chapterHtml(api, c, d, x); }).join("") + shopSection(api, it) + chapters.slice(cut).map(function (c) { return chapterHtml(api, c, d, x); }).join("");
    /* the G1 task box left the part page with the game layer (2026-11-28); the G1 shelf stays in the Index */
    if (false && it && window.V60_TRACK && window.V60_TRACK.tasksFor) {
      var g1 = window.V60_TRACK.tasksFor(it.id);
      if (g1.length) h += '<details class="mn-fold"><summary><span class="mn-kick"><span>ON THE G1 · ' + g1.length + (g1.length === 1 ? " TASK" : " TASKS") + '</span></span></summary><div class="mn-list">' + g1.map(function (t) { return '<button type="button" class="mn-ix" data-jump="task:' + esc(t.id) + '"><span class="n">' + esc(t.id) + "</span><span>" + esc(t.t) + "</span></button>"; }).join("") + "</div></details>";
    }
    if (it) {
      var facts = glossary(it);
      var ph = (api.state.photos || []).filter(function (p) { return (it.photo || []).indexOf(p.kind) >= 0 || (it.part && p.part === it.part); }).slice(-4).reverse();
      h += '<details class="mn-fold"><summary><span class="mn-kick"><span>GLOSSARY · ' + facts.length + "</span><span>EVIDENCE · " + ph.length + " PHOTO" + (ph.length === 1 ? "" : "S") + "</span></span></summary>" +
        (facts.length ? '<div class="mn-chips">' + facts.map(function (f) { return '<button type="button" class="mn-chip" data-jump="ask:' + esc(f.q) + '">' + esc(f.q.replace(/\?$/, "")) + "</button>"; }).join("") + "</div>" : "") +
        (ph.length ? '<div class="mn-thumbs">' + ph.map(function (p) { return '<button type="button" data-jump="tab:my"><img src="' + esc(api.photoUrl(p)) + '" alt="' + esc(p.kind) + " photo from " + esc(p.date) + '"><span>' + esc(p.date) + "</span></button>"; }).join("") + "</div>" : '<p class="status">No photos of this part yet.</p>') + '<button type="button" class="quiet" data-jump="tab:my">Photos</button></details>';
    }
    $("mnItem").innerHTML = h;
    mountOpen(api);
    if (ui.openCh) { var sec = $("ch-" + ui.openCh); ui.openCh = null; if (sec && sec.scrollIntoView) setTimeout(function () { sec.scrollIntoView({ block: "start" }); }, 0); }
    else if (ui.scrollShop) { var sx = $("mnItem").querySelector('[data-spx="' + ui.scrollShop + '"]'); ui.scrollShop = null; if (sx && !sx.previousElementSibling) sx = $("ch-shop"); if (sx && sx.scrollIntoView) setTimeout(function () { sx.scrollIntoView({ block: "start" }); }, 0); }
  }
  /* the item's glossary: facts on its topics, the ones that mention the part first, eight at most */
  function glossary(it) {
    var words = (it.n.toLowerCase() + " " + it.id).split(/[^a-z]+/).filter(function (w) { return w.length > 2 && w !== "and" && w !== "the"; });
    return (window.V60_FACTS || []).filter(function (f) { return (it.tags || []).indexOf(f.tag) >= 0; }).map(function (f, i) { var txt = ((f.k || "") + " " + f.q).toLowerCase(), sc = 0; words.forEach(function (w) { if (txt.indexOf(w) >= 0) sc++; }); return { f: f, sc: sc, i: i }; }).sort(function (a, b) { return b.sc - a.sc || a.i - b.i; }).slice(0, 8).map(function (x) { return x.f; });
  }
  /* glossary terms unlock with the chapters: each closed chapter of an item opens its share of the item's eight */
  function unlockTerms(api) {
    var K = window.V60_KNOW; if (!K || !K.discover) return;
    var x = compute(api);
    ITEMS.forEach(function (it) {
      var closed = it.chapters.filter(function (c) { return x.closed[c.id]; }).length; if (!closed) return;
      var g = glossary(it), n = Math.ceil(g.length * closed / it.chapters.length);
      g.slice(0, n).forEach(function (f) { if (!K.fact(f)) K.discover("f", f.id); });
    });
  }
  function lastDot(api, it) { if ((it.photo || []).indexOf("sidewall") < 0) return null; var ps = (api.state.photos || []).filter(function (p) { return p.ai && p.ai.dot; }); return ps.length ? ps[ps.length - 1].ai.dot : null; }
  function caseStepsFor(api, c) {
    var out = []; if (!window.V60_STORY) return out;
    var gos = c.steps.map(function (s, i) { return info(api, c, i).go; });
    window.V60_STORY.cases.forEach(function (cs) { cs.steps.forEach(function (s, k) { if (s.go && gos.indexOf(s.go) >= 0 && !out.some(function (o) { return o.c === cs; })) out.push({ c: cs, k: k }); }); });
    return out;
  }

  /* ---------- the top line (Kyle, 2026-11-28, Q3): a small Back arrow that retraces your steps, and a parent line
     drawn from the tree that names where the page lives ("↑ The car · Engine bay"). trail holds where you came from,
     newest last; a branch page or Home clears it. Each bar button reopens where you last were in its branch, with that
     branch's own trail (last[branch]); tapping the branch you are in goes to its branch page. ---------- */
  var ROOT_TABS = { car: 1, care: 1, fix: 1, thecar: 1, papers: 1 }, trail = [], here = null, goingBack = false, nextTrail = null, last = {};
  function where(tab) {
    if (tab === "view") { var v = VIEWS.filter(function (q) { return q.id === ui.view; })[0]; return v && { tab: "view", id: v.id, label: v.n }; }
    if (tab === "item") { if (ui.item === "0") return { tab: "item", id: "0", label: PREFACE.n }; var it = ITEMS.filter(function (q) { return q.id === ui.item; })[0]; return it && { tab: "item", id: it.id, label: it.n }; }
    return { tab: tab, label: nodeName(tab) };
  }
  /* the parent's key, and the line that names it: "Home", a branch, or "branch · parent" */
  function parentKey(key) { var n = node(key); return n ? n.p : key === "car" ? null : "car"; }
  function upLabel(key) {
    var pk = parentKey(key); if (!pk) return "";
    var pn = node(pk); if (!pn || pk === "car") return "Home";
    var br = BRANCH[pn.b];
    return pk === br.tab ? br.n : br.n + " · " + pn.n;
  }
  function sameLoc(a, b) { return !!(a && b && keyOf(a) === keyOf(b)); }
  function crumb(api, tab) {
    var el = $("crumb"), now = where(tab) || { tab: tab, label: tab }, prev = here, key = keyOf(now), n = node(key);
    here = now;
    if (nextTrail) { trail = nextTrail; nextTrail = null; }
    else if (ROOT_TABS[tab]) trail = [];
    else if (!goingBack && prev && !sameLoc(prev, now)) trail.push(prev);
    goingBack = false;
    if (trail.length > 20) trail = trail.slice(-20);
    ui.from = trail.length ? trail[trail.length - 1] : null;
    if (n && n.b !== "home") last[n.b] = { loc: now, trail: trail.slice() };
    if (!el) return;
    if (tab === "car") { el.hidden = true; el.innerHTML = ""; return; }
    var pk = parentKey(key);
    el.hidden = false;
    el.innerHTML = (ui.from ? '<button type="button" class="cr-back" data-back="1" aria-label="Back to ' + esc(ui.from.label) + '" title="Back to ' + esc(ui.from.label) + '"><span aria-hidden="true">←</span></button>' : "") +
      (pk ? '<button type="button" class="cr-up" data-up="' + esc(pk) + '" aria-label="Up to ' + esc(nodeName(pk)) + '"><span aria-hidden="true">↑ </span>' + esc(upLabel(key)) + "</button>" : "") + hereHtml(tab);
  }
  /* the "you are here" car: on an area page and on a part page (not the preface) */
  function hereHtml(tab) {
    if (tab === "view") return hereDraw(ui.view, "thecar");
    if (tab === "item") { var it = ITEMS.filter(function (q) { return q.id === ui.item; })[0]; return it ? hereDraw(it.view, "view:" + it.view) : ""; }
    return "";
  }
  function goLoc(api, loc) {
    if (!loc) { api.go("car"); return; }
    if (loc.tab === "item") { ui.item = loc.id; var it = ITEMS.filter(function (q) { return q.id === loc.id; })[0]; if (it) ui.view = it.view; api.go("item"); }
    else if (loc.tab === "view") { ui.view = loc.id; ui.item = null; api.go("view"); }
    else api.go(loc.tab);
  }
  function goBack(api) {
    var f = trail.pop(); goingBack = true;
    if (!f) { goingBack = false; api.go("car"); return; }
    goLoc(api, f);
  }
  function goUp(api, key) { goLoc(api, locOf(key)); }
  /* the bar: Home always goes Home; a branch reopens where you last were in it, or its branch page */
  function barGo(api, sec) {
    var br = null; Object.keys(BRANCH).forEach(function (b) { if (BRANCH[b].tab === sec) br = b; });
    if (!br) { api.go(sec); return; }
    var cur = here && node(keyOf(here)), L = last[br];
    if (br === "home" || (cur && cur.b === br) || !L) { api.go(BRANCH[br].tab); return; }
    nextTrail = L.trail.slice(); goLoc(api, L.loc);
  }

  /* ---------- wiring ---------- */
  function open(api, kind, id) {
    if (kind === "view") { ui.view = id; ui.item = null; ui.arrange = false; ui.fm = null; api.go("view"); }
    else if (kind === "item") { var it = ITEMS.filter(function (q) { return q.id === id; })[0]; if (!it) return; if (ui.item !== id) { ui.openStep = null; ui.openShop = null; } ui.door = doorNow(); ui.land = ui.door; ui.item = id; ui.view = it.view; api.go("item"); }
    else if (kind === "ch") { if (!CH[id]) return; ui.door = doorNow(); ui.land = null; ui.openCh = id; ui.openStep = null; if (CH[id].item) { if (ui.item !== CH[id].item.id) ui.openShop = null; ui.item = CH[id].item.id; ui.view = CH[id].item.view; } else ui.item = "0"; api.go("item"); }
    /* spart:<shop item id> (shop:<id> from shop.js): its part page, with that item open in the Plan & shop section */
    else if (kind === "spart") {
      var pid = window.V60_SHOP && window.V60_SHOP.partOf ? window.V60_SHOP.partOf(id) : null, pit = pid && ITEMS.filter(function (q) { return q.id === pid; })[0]; if (!pit) return;
      if (ui.item !== pid) ui.openStep = null;
      ui.door = doorNow(); ui.land = null; ui.openShop = id; ui.scrollShop = id; ui.item = pid; ui.view = pit.view; api.go("item");
    }
  }
  /* the branch of the page you are on; on a part page, the door you came through to it */
  function doorNow() { if (!here) return null; if (here.tab === "item") return ui.door; var n = node(keyOf(here)); return n ? n.b : null; }
  function drag(api, box, btn, e) {
    var v = VIEWS.filter(function (q) { return q.id === box.getAttribute("data-fig"); })[0]; if (!v) return;
    var d = D(api), pv = d.views[v.id]; if (!pv) return; var id = btn.getAttribute("data-hs");
    function at(ev) { var r = box.getBoundingClientRect(); return [Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height))]; }
    function mv(ev) { var p = at(ev); btn.style.left = (p[0] * 100).toFixed(2) + "%"; btn.style.top = (p[1] * 100).toFixed(2) + "%"; pv.pins[id] = p; }
    function up() { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); api.save(); }
    e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (x) {}
    document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
  }
  /* starting points on a photo taken from the front bumper with the hood open (driver side on the right), as fractions
     of the figure box; placed from the owner's own photo of this car (2026-11-27). Only a first guess: drag to adjust. */
  var PHOTO_AT = { bay: { oil: [0.36, 0.27], coolant: [0.15, 0.27], battery: [0.685, 0.21], belts: [0.24, 0.40], filters: [0.74, 0.44],
    bfluid: [0.57, 0.07], washer: [0.875, 0.37], fuses: [0.80, 0.25], plugs: [0.47, 0.17] } };
  function usePhoto(api, v, photoId) {
    var d = D(api), f = FIG[v.fig] || FIG.side, pins = {};
    /* first guess for a photo: PHOTO_AT where the view has it (a typical shot for that view), else where the point sits
       on the drawing. The old engine-bay map's pins are not carried over: that map's drawing was flipped (bumper at
       the top) until 2026-11, so its starting pins landed in the wrong places on a photo taken from the bumper. */
    var pa = PHOTO_AT[v.id] || {};
    v.items.forEach(function (it) { pins[it.id] = pa[it.id] ? pa[it.id].slice() : [it.at[0] / 358, it.at[1] / f.h]; });
    d.views[v.id] = { photo: photoId, pins: pins }; ui.arrange = true; ui.fm = null; api.save();
  }
  function wire(api) {
    ["mnHome", "mnKnow", "mnView", "mnItem", "mnIndex", "mnPath", "mnBr-care", "mnBr-fix", "mnBr-thecar", "mnBr-papers"].forEach(function (id) {
      var root = $(id); if (!root) return;
      root.addEventListener("toggle", function (e) {
        var dt = e.target;
        if (dt.matches && dt.matches("details.tr-fold") && dt.parentNode === root) { var bk = id.slice(5) === "thecar" ? "car" : id.slice(5); (foldMem[bk] || (foldMem[bk] = {}))[dt.getAttribute("data-g")] = dt.open; return; }
        if (dt.matches && dt.matches("details.tr-area[data-area]")) {
          var aid = dt.getAttribute("data-area");
          if (dt.open) { areaOpenId = aid; Array.prototype.forEach.call(root.querySelectorAll("details.tr-area[data-area]"), function (o) { if (o !== dt && o.open) o.open = false; }); markArea(root, aid); }
          else if (areaOpenId === aid) { areaOpenId = null; markArea(root, null); }
          return;
        }
        if (dt.matches && dt.matches("details.sp-px")) {
          var sid = dt.getAttribute("data-spx");
          if (dt.open) { if (ui.openShop === sid) return; ui.openShop = sid; redrawShop(api); }
          else if (ui.openShop === sid) ui.openShop = null;
          return;
        }
        if (!dt.matches || !dt.matches("details.mn-stepx")) return;
        var k = dt.getAttribute("data-k");
        if (dt.open) { if (ui.openStep === k) return; ui.openStep = k; var c = CH[k.split(":")[0]], d = D(api); if (c) { if (!d.opened[c.id]) d.opened[c.id] = api.todayStr(); if (!compute(api).closed[c.id]) d.last = c.id; api.save(); bust(); } renderItem(api); }
        else if (ui.openStep === k) { ui.openStep = null; if (api.trainReset) api.trainReset(); }
      }, true);
      root.addEventListener("click", function (e) {
        var t = e.target, b;
        if (id === "mnItem" && t.closest && t.closest(".mn-train")) { setTimeout(function () { refreshTicks(api); }, 0); return; }
        if ((b = t.closest("[data-areago]"))) { pickArea(api, b.getAttribute("data-areago")); return; }
        if ((b = t.closest("[data-hs]"))) {
          if (ui.arrange) return;
          var fig = b.closest(".mn-fig").getAttribute("data-fig"), hs = b.getAttribute("data-hs");
          if (fig === "home") { var hv = VIEWS.filter(function (q) { return q.id === hs; })[0]; if (hv) pickArea(api, hs); } else { ui.item = hs; var vv = VIEWS.filter(function (q) { return q.id === fig; })[0]; if (vv) D(api).sel[vv.id] = hs; renderView(api); }
          return;
        }
        if ((b = t.closest("[data-view]"))) { if (b.getAttribute("aria-disabled") === "true") { ui.selView = b.getAttribute("data-view"); if (id === "mnHome") { renderHome(api); var s = root.querySelector(".mn-sheet"); if (s) s.scrollIntoView({ block: "nearest" }); } return; } open(api, "view", b.getAttribute("data-view")); return; }
        if ((b = t.closest("[data-item]"))) { if (b.getAttribute("aria-disabled") === "true") { ui.item = b.getAttribute("data-item"); renderView(api); return; } open(api, "item", b.getAttribute("data-item")); return; }
        if ((b = t.closest("[data-ch]"))) { if (b.getAttribute("aria-disabled") === "true") return; open(api, "ch", b.getAttribute("data-ch")); return; }
        if ((b = t.closest("[data-go]"))) { D(api).went[b.getAttribute("data-k")] = 1; api.save(); api.jump(b.getAttribute("data-go")); return; }
        if ((b = t.closest("[data-man]"))) { D(api).manual[b.getAttribute("data-man")] = api.todayStr(); api.save(); bust(); renderItem(api); api.updateHud(); return; }
        if ((b = t.closest("[data-djdone]"))) { if (window.V60_DIYUI) window.V60_DIYUI.done(api, b.getAttribute("data-djdone")); bust(); renderItem(api); return; }
        if ((b = t.closest("[data-tree]"))) {
          var spec = b.getAttribute("data-tree"), cut = spec.lastIndexOf(":"), k2 = spec.slice(0, cut), act = spec.slice(cut + 1), c2 = CH[k2.split(":")[0]], s2 = c2 && c2.steps[+k2.split(":")[1]], tr = s2 && tree(s2.tree); if (!tr) return;
          var path = TREE_UI[k2] || [tr.start], node = tr.n[path[path.length - 1]];
          if (act === "restart") path = [tr.start]; else if (act === "back") path = path.slice(0, -1); else if (node && node[act]) path = path.concat([node[act]]);
          TREE_UI[k2] = path; var nn = tr.n[path[path.length - 1]]; if (nn && !nn.q) { D(api).went[k2] = 1; api.save(); bust(); }
          renderItem(api); return;
        }
        if ((b = t.closest("[data-park]"))) { var pk = b.getAttribute("data-park"), pd = D(api); if (STAGE_BY_KEY[pk] && STAGE_BY_KEY[pk].park) { pd.parked[pk] = api.todayStr(); api.save(); bust(); renderHome(api); } return; }
        if ((b = t.closest("[data-fm]"))) { var m = b.getAttribute("data-fm"), v = VIEWS.filter(function (q) { return q.id === ui.view; })[0]; if (!v) return; if (m === "draw") { var dd = D(api); delete dd.views[v.id]; ui.arrange = false; ui.fm = null; api.save(); } else ui.fm = "photo"; renderView(api); return; }
        if ((b = t.closest("[data-arrange]"))) { ui.arrange = !ui.arrange; renderView(api); return; }
        if ((b = t.closest("[data-usephoto]"))) { var v2 = VIEWS.filter(function (q) { return q.id === ui.view; })[0]; if (v2) usePhoto(api, v2, b.getAttribute("data-usephoto")); renderView(api); return; }
      });
      root.addEventListener("pointerdown", function (e) { if (!ui.arrange) return; var b = e.target.closest && e.target.closest("[data-hs]"); if (b) drag(api, b.closest(".mn-fig"), b, e); });
    });
    var cr = $("crumb"); if (cr) cr.addEventListener("click", function (e) { var u; if (e.target.closest("[data-back]")) goBack(api); else if ((u = e.target.closest("[data-up]"))) goUp(api, u.getAttribute("data-up")); });
  }

  window.V60_MANUAL = {
    data: DATA, chapters: CH, status: function (id) { return API ? chStatus(API, CH[id]) : null; }, open: function (id) { return API ? !!compute(API).open[id] : false; },
    closed: function (id) { return API ? !!compute(API).closed[id] : false; }, resume: function () { return API ? resumeChapter(API) : null; }, newCount: function () { return API ? newList(API).length : 0; },
    needed: function () { return API ? neededTabs(API) : {}; }, bust: bust, sweep: function () { if (API) return sweep(API); }, go: function (kind, id) { if (API) open(API, kind, id); },
    redrawShop: function () { if (API) redrawShop(API); }, door: function () { return ui.door; },
    /* closed, or set aside on the path: what the certification track counts as hands-on work done */
    settled: function (id) { if (!API) return false; var x = compute(API), s = STAGE_OF_CH[id]; return !!x.closed[id] || !!(s && x.d.parked[s.key]); }
  };
  /* the tree, for core's bar (which branch a page is in, what a bar button opens) and the tests */
  window.V60_TREE = {
    tree: TREE, branches: BRANCH, node: node, kids: kids, folds: folds,
    key: function (tab) { return keyOf(where(tab) || { tab: tab }); },
    /* the bar button (section id) a page lights: car (Home), care, fix, thecar or papers; null for a retired page */
    section: function (tab) { var n = node(keyOf(where(tab) || { tab: tab })); return n ? BRANCH[n.b].tab : null; },
    parent: function (tab) { return parentKey(keyOf(where(tab) || { tab: tab })); },
    upLabel: function (tab) { return upLabel(keyOf(where(tab) || { tab: tab })); },
    bar: function (sec) { if (API) barGo(API, sec); }
  };
  /* the path, for the track, the story and the tests */
  window.V60_PATH = {
    units: UNITS, stages: STAGES,
    current: function () { return API ? compute(API).cur : null; },
    done: function () { return API ? compute(API).nDone : 0; },
    state: function (key) { return API && STAGE_BY_KEY[key] ? stageState(API, STAGE_BY_KEY[key]) : null; },
    reached: function (key) { return !API || !!compute(API).reached[key]; },
    taskStage: function (id) { return STAGE_OF_TASK[id] || null; },
    taskReached: function (id) { var s = STAGE_OF_TASK[id]; return !API || !s || !!compute(API).reached[s.key]; },
    chStage: function (id) { return STAGE_OF_CH[id] || null; },
    title: stageTitle,
    /* a Go link from elsewhere (a case step) is reached when some open chapter uses it, or no chapter does */
    goStage: function (go) {
      if (!API || !go) return null; var x = compute(API), first = null, ok = false;
      CHLIST.forEach(function (c) { c.steps.forEach(function (s, i) { if (info(API, c, i).go !== go) return; var st = STAGE_OF_CH[c.id]; if (!st) return; if (x.open[c.id]) ok = true; if (!first || st.n < first.n) first = st; }); });
      return ok || !first ? null : first;
    },
    next: function () { if (API) goNext(API); }
  };

  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "manual",
    tabs: [
      { id: "car", section: "car", label: "Home", order: 1, html: '<div id="mnHome" class="mn"></div>' },
      { id: "know", section: "car", label: "Know your car", order: 2, hidden: true, html: '<div id="mnKnow" class="mn"></div>' },
      { id: "view", section: "car", label: "View", order: 2, hidden: true, html: '<div id="mnView" class="mn"></div>' },
      { id: "item", section: "car", label: "Part", order: 3, hidden: true, html: '<div id="mnItem" class="mn"></div>' },
      { id: "index", section: "car", label: "Index", order: 4, hidden: true, html: '<div id="mnIndex" class="mn"></div>' },
      { id: "path", section: "car", label: "The path", order: 5, hidden: true, html: '<div id="mnPath" class="mn"></div>' },
      /* the four branch pages (bar roots since 2026-11-28) */
      { id: "care", section: "care", label: "Care", order: 1, html: '<div id="mnBr-care" class="mn mn-branch"></div>' },
      { id: "fix", section: "fix", label: "Fix", order: 1, html: '<div id="mnBr-fix" class="mn mn-branch"></div>' },
      { id: "thecar", section: "thecar", label: "The car", order: 1, html: '<div id="mnBr-thecar" class="mn mn-branch"></div>' },
      { id: "papers", section: "papers", label: "Papers", order: 1, html: '<div id="mnBr-papers" class="mn mn-branch"></div>' }
    ],
    init: function (api) {
      API = api; installGate(); wire(api);
      /* a rating tapped on a part page: core saves it; redraw the part so the choice shows */
      document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("#mnItem button[data-rate]"); if (b) setTimeout(function () { renderItem(api); }, 0); });
    },
    render: function (api, tab) { bust(); if (tab === "car") renderHome(api); else if (tab === "know") renderKnow(api); else if (tab === "view") renderView(api); else if (tab === "item") renderItem(api); else if (tab === "index") renderIndex(api); else if (tab === "path") renderPath(api); else if (tab === "care" || tab === "fix" || tab === "papers") renderBranch(api, tab); else if (tab === "thecar") renderBranch(api, "car"); },
    refresh: function (api) { bust(); },
    shown: function (api, tab) { crumb(api, tab); rootAlso(tab); if (tab !== "item" && api.trainReset) api.trainReset(); },
    clean: function (v) { return v && typeof v === "object" ? v : {}; },
    xp: function (api) { var d = api.mod("manual"); if (!d || !d.closed) return 0; return Object.keys(d.closed).length * 15 + (d.closed["0"] ? 15 : 0); },
    jump: function (api, kind, id) { if (kind === "view" || kind === "item" || kind === "ch") { open(api, kind, id); return true; } if (kind === "fold") return openFold(api, id); if (kind === "path") { if (id === "next") goNext(api); else api.go("path"); return true; } return false; }
  });
})();
