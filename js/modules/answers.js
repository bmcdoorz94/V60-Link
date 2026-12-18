/* Answers (Kyle, 2026-11-28; mock-up https://claude.ai/artifact/3GgJxq3XygRWfuf5ird4Z5): ask anything, get one page made for
   the question. Tab "answers" under Home: the list of answers, or one answer open (st.open). An answer has the same sections
   every time (what your car needs, how to tell, ways compared, steps, what to buy, your car, sources) and switches that
   reshape it without asking again. Answers come from three places, merged by id:
   - built in: V60_ANSWERS_BUILTIN (src/js/data/answers.js), the questions Kyle already asked;
   - Claude on the PC: summary.json "answers" (bridge/data/notes/answers.json), carried by drives.js;
   - waiting: questions asked on this phone and not yet answered (mod "answers".pending), sent to the PC when it answers.
   "Research this" (Search) and "Go deeper" / follow-ups POST https://<pc>/drives/ask {kind:"research", id, question, depth,
   choices, follow, facts, page}; the format is in docs/ANSWERS.md. Text only: nothing from an answer is ever put in the page
   as HTML, and jumps are limited to the app's own kinds. Saved: mod "answers" {sw: {answerId: {switchId: value}}, pending: [...]}. */
(function () {
  var st = { open: null, msg: "", api: null };
  var KINDS = ["car", "tell", "ways", "how", "buy", "avoid", "yours", "more"];
  var JUMP = /^(tab|item|view|diy|msg|om|shop|kb|tree|case|ans):[\w.:-]{1,80}$/;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function str(x, n) { return typeof x === "string" ? x.slice(0, n) : ""; }
  function https(u) { return typeof u === "string" && /^https:\/\/[^\s"'<>]+$/.test(u) ? u.slice(0, 600) : ""; }
  function strs(a, n, len) { return Array.isArray(a) ? a.slice(0, n).map(function (x) { return str(x, len); }).filter(Boolean) : []; }
  /* table cells: an empty one keeps its place, so the columns stay lined up */
  function cells(a, n, len) { return Array.isArray(a) ? a.slice(0, n).map(function (x) { return str(x, len); }) : []; }
  function opts(a) { return Array.isArray(a) ? a.slice(0, 8).map(function (o) { return Array.isArray(o) && str(o[0], 30) && str(o[1], 40) ? [str(o[0], 30), str(o[1], 40)] : null; }).filter(Boolean) : []; }
  function when(w) { if (!w || typeof w !== "object") return null; var o = {}, n = 0; Object.keys(w).slice(0, 4).forEach(function (k) { if (/^\w{1,20}$/.test(k) && str(w[k], 30)) { o[k] = str(w[k], 30); n++; } }); return n ? o : null; }
  function links(a) { return Array.isArray(a) ? a.slice(0, 6).map(function (l) { return Array.isArray(l) && str(l[0], 40) && https(l[1]) ? [str(l[0], 40), https(l[1])] : null; }).filter(Boolean) : []; }
  function cleanItem(it) {
    if (!it || typeof it !== "object") return null;
    var o = { when: when(it.when) };
    if (str(it.p, 1200)) o.p = str(it.p, 1200);
    else if (Array.isArray(it.ul)) o.ul = strs(it.ul, 20, 400);
    else if (Array.isArray(it.ol)) o.ol = strs(it.ol, 20, 400);
    else if (str(it.note, 600)) o.note = str(it.note, 600);
    else if (str(it.from, 300)) o.from = str(it.from, 300);
    else if (it.table && typeof it.table === "object" && Array.isArray(it.table.rows)) o.table = { head: cells(it.table.head, 5, 40), rows: it.table.rows.slice(0, 12).map(function (r) { return cells(r, 5, 300); }), pick: typeof it.table.pick === "number" ? it.table.pick : -1 };
    else if (Array.isArray(it.go) && str(it.go[0], 80) && JUMP.test(String(it.go[1] || ""))) o.go = [str(it.go[0], 80), String(it.go[1])];
    else if (it.buy && typeof it.buy === "object" && str(it.buy.name, 120)) o.buy = { name: str(it.buy.name, 120), price: str(it.buy.price, 120), why: str(it.buy.why, 500), caveat: str(it.buy.caveat, 400), links: links(it.buy.links) };
    else return null;
    return o;
  }
  function clean(a, by) {
    if (!a || typeof a !== "object" || !/^a-[\w-]{1,60}$/.test(String(a.id || "")) || !str(a.q || a.t, 300)) return null;
    return { id: String(a.id), q: str(a.q, 600), t: str(a.t, 120) || str(a.q, 120), topic: str(a.topic, 30), parts: strs(a.parts, 8, 30), date: str(a.date, 30), by: by || (a.by === "app" ? "app" : "claude"),
      status: ["ready", "quick", "questions", "building", "waiting"].indexOf(a.status) >= 0 ? a.status : "ready", short: str(a.short, 1500),
      sw: (Array.isArray(a.sw) ? a.sw : []).slice(0, 4).map(function (s) { var o = opts(s && s.opts); return s && /^\w{1,20}$/.test(String(s.id || "")) && o.length ? { id: String(s.id), t: str(s.t, 40), opts: o, def: str(s.def, 30) || o[0][0] } : null; }).filter(Boolean),
      ask: (Array.isArray(a.ask) ? a.ask : []).slice(0, 4).map(function (q) { var o = opts(q && q.opts); return q && /^\w{1,20}$/.test(String(q.id || "")) && str(q.q, 200) && o.length ? { id: String(q.id), q: str(q.q, 200), opts: o } : null; }).filter(Boolean),
      sec: (Array.isArray(a.sec) ? a.sec : []).slice(0, 12).map(function (s) { return s && typeof s === "object" ? { k: KINDS.indexOf(s.k) >= 0 ? s.k : "more", t: str(s.t, 80), when: when(s.when), items: (Array.isArray(s.items) ? s.items : []).slice(0, 30).map(cleanItem).filter(Boolean) } : null; }).filter(Boolean),
      src: links(a.src).concat([]).slice(0, 20),
      follow: (Array.isArray(a.follow) ? a.follow : []).slice(0, 20).map(function (f) { return f && str(f.q, 400) ? { q: str(f.q, 400), a: str(f.a, 2000), at: str(f.at, 30) } : null; }).filter(Boolean) };
  }
  /* saved state */
  function mod(api) { var d = api.mod("answers"); if (!d || typeof d !== "object") { d = { sw: {}, pending: [] }; api.setMod("answers", d); } d.sw = d.sw || {}; d.pending = d.pending || []; return d; }
  function cleanMod(v) {
    if (!v || typeof v !== "object") return null;
    var sw = {}; if (v.sw && typeof v.sw === "object") Object.keys(v.sw).slice(0, 200).forEach(function (k) { if (/^a-[\w-]{1,60}$/.test(k) && v.sw[k] && typeof v.sw[k] === "object") { sw[k] = {}; Object.keys(v.sw[k]).slice(0, 6).forEach(function (s) { if (/^\w{1,20}$/.test(s) && typeof v.sw[k][s] === "string") sw[k][s] = v.sw[k][s].slice(0, 30); }); } });
    var pending = Array.isArray(v.pending) ? v.pending.slice(0, 50).map(function (p) { return p && /^a-[\w-]{1,60}$/.test(String(p.id || "")) && str(p.q, 600) ? { id: String(p.id), q: str(p.q, 600), at: str(p.at, 30), depth: p.depth === "deep" ? "deep" : "quick", sent: !!p.sent, facts: str(p.facts, 2000), page: str(p.page, 60), choices: p.choices && typeof p.choices === "object" ? p.choices : null, follow: !!p.follow } : null; }).filter(Boolean) : [];
    return { sw: sw, pending: pending };
  }
  /* every answer, newest first: Claude's from the PC override a built-in or waiting one with the same id */
  function all(api) {
    var by = {}, out = [];
    (window.V60_ANSWERS_BUILTIN || []).forEach(function (a) { var c = clean(a, "app"); if (c) by[c.id] = c; });
    var D = window.V60_DRIVES && window.V60_DRIVES.data && window.V60_DRIVES.data(), pc = D && Array.isArray(D.answers) ? D.answers : [];
    pc.slice(0, 60).forEach(function (a) { var c = clean(a, "claude"); if (c) by[c.id] = c; });
    if (api) mod(api).pending.forEach(function (p) { if (p.follow) return; if (!by[p.id]) by[p.id] = { id: p.id, q: p.q, t: p.q.slice(0, 120), topic: "", parts: [], date: p.at, by: "claude", status: "waiting", short: "", sw: [], ask: [], sec: [], src: [], follow: [], sent: p.sent }; });
    Object.keys(by).forEach(function (k) { out.push(by[k]); });
    return out.sort(function (a, b) { return (b.date || "") < (a.date || "") ? -1 : (b.date || "") > (a.date || "") ? 1 : 0; });
  }
  function byId(api, id) { return all(api).filter(function (a) { return a.id === id; })[0] || null; }
  function swVal(api, a, s) { var d = mod(api).sw[a.id] || {}; return d[s.id] || s.def; }
  function shows(api, a, w) { if (!w) return true; var ok = true; Object.keys(w).forEach(function (k) { var s = a.sw.filter(function (x) { return x.id === k; })[0]; if (s && swVal(api, a, s) !== w[k]) ok = false; }); return ok; }
  var STATUS = { ready: ["ok", "Ready"], quick: ["info", "Quick answer"], questions: ["watch", "Needs your answers"], building: ["watch", "Researching"], waiting: ["none", "Waiting for PC"] };
  function pill(a) { var s = STATUS[a.status] || STATUS.ready; return '<span class="pill ' + s[0] + '">' + esc(s[1]) + "</span>"; }

  /* ---------- drawing ---------- */
  function itemHtml(it) {
    if (it.p) return "<p>" + esc(it.p) + "</p>";
    if (it.ul) return "<ul>" + it.ul.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (it.ol) return "<ol>" + it.ol.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>";
    if (it.note) return '<p class="an-note">' + esc(it.note) + "</p>";
    if (it.from) return '<p class="an-from">' + esc(it.from) + "</p>";
    if (it.go) return '<button type="button" class="an-go" data-jump="' + esc(it.go[1]) + '">' + esc(it.go[0]) + ' <span aria-hidden="true">›</span></button>';
    if (it.table) return '<div class="an-tw"><table class="an-t">' + (it.table.head.length ? "<thead><tr>" + it.table.head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead>" : "") + "<tbody>" +
      it.table.rows.map(function (r, i) { return "<tr" + (i === it.table.pick ? ' class="pick"' : "") + ">" + r.map(function (c, j) { return "<td>" + esc(c) + (j === 0 && i === it.table.pick ? ' <span class="an-pk">Pick</span>' : "") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    if (it.buy) { var b = it.buy; return '<div class="an-buy"><div class="an-bt"><b>' + esc(b.name) + "</b>" + (b.price ? '<span class="mono">' + esc(b.price) + "</span>" : "") + "</div>" + (b.why ? "<p>" + esc(b.why) + "</p>" : "") + (b.caveat ? '<p class="an-note">' + esc(b.caveat) + "</p>" : "") +
      (b.links.length ? '<div class="an-links">' + b.links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>"; }).join("") + "</div>" : "") + "</div>"; }
    return "";
  }
  var KT = { car: "What your car needs", tell: "How to tell", ways: "Ways to do it", how: "Your steps", buy: "What to buy", avoid: "What to avoid", yours: "Your car", more: "More" };
  function pageHtml(api, a) {
    var h = '<button type="button" class="mn-link an-all" data-an-open="">‹ All answers</button><article class="an-page" data-ans="' + esc(a.id) + '"><div class="mn-kick"><span>' + esc(("Answer" + (a.topic ? " · " + a.topic : "") + (a.date ? " · " + a.date.slice(0, 10) : "")).toUpperCase()) + "</span>" + pill(a) + "</div>" +
      '<h3 class="an-h">' + esc(a.t) + "</h3>" + (a.q && a.q !== a.t ? '<p class="an-q">You asked: “' + esc(a.q) + "”</p>" : "");
    if (a.status === "waiting") h += '<p class="an-short">Your PC hasn\'t picked this up yet. ' + (a.sent ? "It was sent; the page fills in when Claude has researched it." : "It will be sent the next time your PC answers.") + "</p>";
    if (a.status === "building") h += '<p class="an-short">Claude is researching this on your PC. The page fills in when it\'s done.</p>';
    if (a.status === "questions" && a.ask.length) {
      var ch = (mod(api).sw[a.id] || {});
      h += '<section class="an-ask"><p class="an-short">Before researching, a few things that change the answer. Skip any you don\'t know.</p>' + a.ask.map(function (q) {
        return '<div class="an-q1"><p><b>' + esc(q.q) + '</b></p><div class="seg" role="group" aria-label="' + esc(q.q) + '">' + q.opts.map(function (o) { return '<button type="button" data-an-ask="' + esc(q.id) + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (ch[q.id] === o[0]) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div></div>";
      }).join("") + '<div class="row"><button type="button" data-an-go="deep">Start researching</button></div></section>';
    }
    if (a.short) h += '<p class="an-short">' + esc(a.short) + "</p>";
    if (a.sw.length) h += '<div class="an-sws">' + a.sw.map(function (s) { var v = swVal(api, a, s); return '<div class="an-sw"><span class="an-swt">' + esc(s.t) + '</span><div class="seg" role="group" aria-label="' + esc(s.t) + '">' + s.opts.map(function (o) { return '<button type="button" data-an-sw="' + esc(s.id) + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (v === o[0]) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div></div>"; }).join("") + "</div>";
    a.sec.forEach(function (s, i) {
      if (!shows(api, a, s.when)) return;
      var items = s.items.filter(function (it) { return shows(api, a, it.when); }); if (!items.length) return;
      h += '<details class="an-sec" data-k="' + s.k + '"' + (i < 3 ? " open" : "") + '><summary><span>' + esc(s.t || KT[s.k]) + "</span></summary><div class=\"an-body\">" + items.map(itemHtml).join("") + "</div></details>";
    });
    if (a.follow.length) h += '<details class="an-sec" data-k="follow" open><summary><span>Your follow-ups</span><span class="an-kk">' + a.follow.length + "</span></summary><div class=\"an-body\">" + a.follow.map(function (f) { return '<p class="an-fq"><b>' + esc(f.q) + "</b></p>" + (f.a ? "<p>" + esc(f.a) + "</p>" : '<p class="an-from">Waiting for Claude.</p>'); }).join("") + "</div></details>";
    if (a.src.length) h += '<details class="an-sec" data-k="src"><summary><span>Sources</span><span class="an-kk">' + a.src.length + '</span></summary><div class="an-body"><ul class="an-src">' + a.src.map(function (s) { return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a></li>"; }).join("") + "</ul></div></details>";
    if (a.status === "quick") h += '<div class="row"><button type="button" data-an-go="deep">Go deeper</button></div><p class="status">Claude researches the ways to do it, what to buy and where, with reviews, and tells you when the page is ready.</p>';
    if (a.status !== "waiting") h += '<section class="an-fu"><label for="anFu" class="an-swt">Ask a follow-up</label><div class="askbar light"><input id="anFu" type="text" maxlength="400" placeholder="e.g. can I use distilled water?" autocomplete="off"><button type="button" data-an-fu="1">Ask</button></div><p class="status">It\'s added to this page.</p></section>';
    h += '<p class="status" id="anMsg" role="status">' + esc(st.msg) + "</p>";
    h += '<p class="an-from">' + (a.by === "app" ? "Written in the app from the sources listed. " : "Researched by Claude on your PC. ") + "Volvo's manual comes first; anything not checked says so.</p></article>";
    return h;
  }
  function listHtml(api) {
    var L = all(api);
    return '<p class="status">Every page you\'ve asked for. New questions start in Search: type it, then <b>Research this</b>.</p><div class="row"><button type="button" data-jump="tab:search">Ask a new question</button></div>' +
      '<div class="mn-kick an-lk"><span>YOUR ANSWERS</span><span>' + L.length + "</span></div>" +
      L.map(function (a) { return '<button type="button" class="mn-ix tr-row an-row" data-an-open="' + esc(a.id) + '"><span class="b"><span class="t">' + esc(a.t) + '</span><span class="d">' + esc([a.topic, a.date ? a.date.slice(0, 10) : ""].filter(Boolean).join(" · ")) + '</span></span><span class="st">' + pill(a) + "</span></button>"; }).join("");
  }
  function render(api) {
    st.api = api; var el = $("anBody"); if (!el) return;
    var a = st.open ? byId(api, st.open) : null;
    el.innerHTML = a ? pageHtml(api, a) : listHtml(api);
    var pn = $("p-answers"); if (pn) pn.classList.toggle("an-open", !!a);
    flush(api);
  }

  /* ---------- asking ---------- */
  function slug(q) { return String(q).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "q"; }
  function stamp() { var d = new Date(); return d.toISOString(); }
  function newId(q) { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return "a-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + "-" + slug(q); }
  function host() { return window.V60_DRIVES && window.V60_DRIVES.host && window.V60_DRIVES.host(); }
  function post(body) {
    var h = host(); if (!h || !window.fetch) return Promise.reject(new Error("no PC"));
    return fetch("https://" + h + "/drives/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then(function (r) { if (!r.ok) { var e = new Error("HTTP " + r.status); e.status = r.status; throw e; } return r.text(); });
  }
  var flushing = false;
  /* send every question not yet sent; called whenever Answers is drawn and after asking */
  function flush(api, force) {
    var d = mod(api), list = d.pending.filter(function (p) { return !p.sent; }); if (!list.length || flushing || !host()) return;
    /* after a failure, try again at most every 10 minutes (the PC counts questions against an hourly limit) */
    if (!force && st.failAt && Date.now() - st.failAt < 6e5) return;
    flushing = true;
    var p = list[0];
    post({ kind: "research", id: p.id, question: p.q, depth: p.depth, choices: p.choices || undefined, follow: p.follow || undefined, facts: p.facts || undefined, page: p.page || "answers" })
      .then(function () { p.sent = true; st.failAt = 0; api.save(); flushing = false; if (window.V60_DRIVES && window.V60_DRIVES.refresh) window.V60_DRIVES.refresh(); if (list.length > 1) flush(api, true); else if (st.open) render(api); })
      .catch(function (e) { flushing = false; st.failAt = Date.now(); if (e && e.status === 429) st.msg = "Claude's hourly question limit was reached; it will be sent later."; else if (e && (e.status === 400 || e.status === 404)) st.msg = "Your PC isn't set up for research pages yet. The question is kept and sent once it is."; else st.msg = "Your PC didn't answer. The question is kept and sent the next time it does."; var m = $("anMsg"); if (m) m.textContent = st.msg; });
  }
  function ask(api, q, opt) {
    opt = opt || {}; var d = mod(api), id = opt.id || newId(q);
    d.pending.push({ id: id, q: String(q).slice(0, 600), at: stamp(), depth: opt.depth || "quick", sent: false, facts: (opt.facts || "").slice(0, 2000), page: opt.page || "", choices: opt.choices || null, follow: !!opt.follow });
    if (d.pending.length > 50) d.pending = d.pending.slice(-50);
    api.save(); st.msg = host() ? "Sent to Claude on your PC." : "Saved. It will be sent when your PC is set up and answering (Settings › Claude live).";
    flush(api, true); return id;
  }
  /* Search's "Research this": a new answer page, opened at once */
  function research(api, q, facts) { var id = ask(api, q, { facts: facts, page: "search" }); st.open = id; api.go("answers"); render(api); window.scrollTo(0, 0); return id; }

  /* ---------- search and part pages ---------- */
  function find(toks) {
    var A = all(st.api); if (!toks || !toks.length) return [];
    return A.map(function (a) { var text = (a.t + " " + a.q + " " + a.topic + " " + a.short).toLowerCase(), n = 0; toks.forEach(function (t) { if (text.indexOf(t) >= 0) n++; }); return { a: a, n: n }; })
      .filter(function (x) { return x.n >= Math.max(1, Math.ceil(toks.length / 2)); }).sort(function (x, y) { return y.n - x.n; }).map(function (x) { return x.a; });
  }
  function forPart(id) { return all(st.api).filter(function (a) { return a.parts.indexOf(id) >= 0 && a.status !== "waiting"; }); }
  window.V60_ANSWERS = { all: function () { return all(st.api); }, find: find, forPart: forPart, research: function (q, facts) { return st.api ? research(st.api, q, facts) : null; }, clean: clean, open: function (id) { st.open = id; if (st.api) st.api.go("answers"); } };

  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "answers",
    tabs: [{ id: "answers", section: "car", label: "Answers", order: 96, hidden: true, html: '<section><h2>Answers</h2><p class="lede">One page per question: what your car needs, how to tell, the ways to do it, what to buy, with sources.</p><div id="anBody"></div></section>' }],
    clean: cleanMod,
    init: function (api) {
      st.api = api;
      var body = $("anBody");
      body.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("button"); if (!b) return;
        var a = st.open ? byId(api, st.open) : null, d = mod(api), k;
        if (b.hasAttribute("data-an-open")) { st.open = b.getAttribute("data-an-open") || null; st.msg = ""; render(api); window.scrollTo(0, 0); return; }
        if (a && (k = b.getAttribute("data-an-sw"))) { d.sw[a.id] = d.sw[a.id] || {}; d.sw[a.id][k] = b.getAttribute("data-v"); api.save(); var y = window.scrollY; render(api); window.scrollTo(0, y); return; }
        if (a && (k = b.getAttribute("data-an-ask"))) { d.sw[a.id] = d.sw[a.id] || {}; d.sw[a.id][k] = b.getAttribute("data-v"); api.save(); var y2 = window.scrollY; render(api); window.scrollTo(0, y2); return; }
        if (a && b.hasAttribute("data-an-go")) { var choices = {}; a.ask.forEach(function (q) { var v = (d.sw[a.id] || {})[q.id]; if (v) choices[q.id] = v; }); d.pending = d.pending.filter(function (p) { return p.id !== a.id || p.follow; }); ask(api, a.q, { id: a.id, depth: "deep", choices: choices }); render(api); return; }
        if (a && b.hasAttribute("data-an-fu")) { var inp = $("anFu"), q = inp && inp.value.trim(); if (!q) return; ask(api, q, { id: a.id, follow: true, depth: "quick" }); inp.value = ""; render(api); return; }
      });
      body.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target && e.target.id === "anFu") { e.preventDefault(); var b = body.querySelector("[data-an-fu]"); if (b) b.click(); } });
    },
    render: function (api) { render(api); },
    jump: function (api, kind, id) { if (kind !== "ans") return false; st.open = id && id !== "list" ? id : null; st.msg = ""; api.go("answers"); return true; }
  });
})();
