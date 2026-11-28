/* Search (Kyle, 2026-11-28): one box on Home and a small Search button on every page. It searches this phone's own data,
   offline: parts, articles, facts, trouble codes, warning lights, how-to jobs, guides, Plan & shop items and pages.
   Results are grouped; a row jumps to its page. Under the results, "Ask Claude" sends the question and the best matches:
   inside the Claude artifact (api.sample()) the answer is written here; otherwise POST https://<pc>/drives/ask
   {kind:"search", question, facts, page}. When the PC does not take it (400/404, off) the question is shown to copy; 429 is
   the hourly limit. Nothing is saved, and no personal data goes in the address. */
(function () {
  var sr = { q: "", page: "", ctl: null, facts: "", tm: null };
  var SHOWN = 5, MAX = 14;
  var STOP = "a an the is are was were be to of in on for and or my your it its do does did how what when where which who why can i me you with at by from this that there than then about much many should would could will".split(" ");
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " "); }
  function words(s) { return norm(s).split(/[\s-]+/).filter(Boolean); }
  function qtoks(q) { var out = []; words(q).forEach(function (w) { if (STOP.indexOf(w) >= 0) return; if (w.length > 3 && w.slice(-1) === "s" && w.slice(-2) !== "ss") w = w.slice(0, -1); if (w === "tyre") w = "tire"; if (out.indexOf(w) < 0) out.push(w); }); return out; }
  /* a query word matches a word in the text when the text word starts with it (or, for short stems, with its singular) */
  function hasWord(ws, t) { for (var i = 0; i < ws.length; i++) { var w = ws[i]; if (w.indexOf(t) === 0 || (w.length > 3 && w.slice(-1) === "s" && w.slice(0, -1).indexOf(t) === 0)) return true; } return false; }
  /* entries: {g, t, d, k (extra keywords), jump} scored on title (3), keywords (2), description (1) */
  function scoreOf(e, toks, all) {
    var tw = e._t || (e._t = words(e.t)), kw = e._k || (e._k = words(e.k || "")), dw = e._d || (e._d = words(e.d || "")), s = 0, hit = 0;
    toks.forEach(function (t) { var h = hasWord(tw, t) ? 3 : hasWord(kw, t) ? 2 : hasWord(dw, t) ? 1 : 0; if (h) hit++; s += h; });
    if (!hit || (all && hit < toks.length) || (!all && hit < Math.ceil(toks.length / 2))) return 0;
    return s + (hit === toks.length ? 1 : 0);
  }

  /* ---------- the data searched ---------- */
  var WARN = [
    ["Red warning light (oil, brakes, temperature)", "kb:a-lights", "red warning light symbol dashboard stop oil pressure brake temperature", "Volvo's manual says stop for these."],
    ["Check-engine light", "tree:cel", "check engine mil malfunction indicator light steady flashing", "Whether to keep driving, and what to read."],
    ["Tire pressure light", "tree:tpms", "tire tyre pressure tpms warning light monitor", "Always on, flashing, or after a fill-up."],
    ["Oil warning or message", "tree:oil", "oil level pressure service required message warning light", "Low oil message, or adding oil between changes."],
    ["Start/stop message", "tree:ss", "start stop auto engine message warning light", "Why the engine is not stopping at lights."],
    ["A message on the dash", "tab:dashmsg", "message text display dash driver information instrument panel", "What a message on the driver display means, from Volvo's manual."],
    ["High temperature warning", "tree:hot", "temperature overheat coolant steam hot warning light", "Stop safely if the temperature warning is red."],
    ["Brake warning", "tree:brakes", "brake warning light pedal noise", "Soft pedal, grinding, squeal or pulsing."]
  ];
  var cache = null;
  function entries(api) {
    if (cache) return cache;
    var out = [], D = window.V60_MANUAL_DATA || { items: [], views: [] }, area = {};
    D.views.forEach(function (v) { area[v.id] = v.n; });
    WARN.forEach(function (w) { out.push({ g: "warn", t: w[0], k: w[2], d: w[3], jump: w[1] }); });
    D.items.forEach(function (it) { out.push({ g: "part", t: it.n, k: (it.tags || []).join(" "), d: (area[it.view] || "") + ". " + (it.d || ""), sub: area[it.view] || "", jump: "item:" + it.id }); });
    D.views.forEach(function (v) { out.push({ g: "part", t: v.n, k: "area", d: v.d || "", sub: "Area of the car", jump: "view:" + v.id }); });
    (window.V60_DIY || []).forEach(function (j) { out.push({ g: "job", t: j.t, k: j.kw || "", d: (j.cost ? j.cost + ". " : "") + (j.min ? j.min + " min" : ""), jump: "diy:" + j.id }); });
    var TR = window.V60_TREES || {};
    Object.keys(TR).forEach(function (id) { out.push({ g: "guide", t: TR[id].t, k: "", d: "A yes-or-no guide.", jump: "tree:" + id }); });
    if (window.V60_SHOP && window.V60_SHOP.list) window.V60_SHOP.list(api).forEach(function (x) { out.push({ g: "shop", t: x.t, k: "", d: x.why || "", jump: "shop:" + x.id }); });
    var T = window.V60_TREE && window.V60_TREE.tree || {};
    Object.keys(T).forEach(function (k) { var n = T[k]; if (/:/.test(k) || !n.p || k === "search") return; out.push({ g: "page", t: n.n, k: "", d: n.d || "", jump: n.jump || "tab:" + k }); });
    cache = out; return out;
  }
  var GROUPS = [["warn", "Warning lights"], ["msg", "Dash messages"], ["ans", "Your answers"], ["code", "Trouble codes"], ["part", "Parts of the car"], ["art", "Articles"], ["fact", "Facts"], ["job", "How-to jobs"], ["shop", "Plan & shop items"], ["guide", "Guides"], ["page", "Pages"]];

  function run(api, q) {
    var toks = qtoks(q), res = { ans: [], warn: [], msg: [], code: [], part: [], art: [], fact: [], job: [], shop: [], guide: [], page: [] };
    if (!toks.length) return res;
    var seen = {}, all = entries(api);
    ["warn", "part", "job", "shop", "guide", "page"].forEach(function (g) {
      var list = all.filter(function (e) { return e.g === g; }), mode = true;
      var m = list.map(function (e) { return { e: e, s: scoreOf(e, toks, true) }; }).filter(function (x) { return x.s > 0; });
      if (!m.length && toks.length > 1) m = list.map(function (e) { return { e: e, s: scoreOf(e, toks, false) }; }).filter(function (x) { return x.s > 0; });
      m.sort(function (a, b) { return b.s - a.s; }).forEach(function (x) { if (seen[x.e.jump]) return; seen[x.e.jump] = 1; res[g].push(x.e); });
    });
    /* messages on the driver display (data/dashmsg.js), worst first; the row opens the message on its page */
    if (window.V60_ANSWERS) window.V60_ANSWERS.find(toks).slice(0, MAX).forEach(function (a) { res.ans.push({ g: "ans", t: a.t, d: a.short || a.q, jump: "ans:" + a.id }); });
    if (window.V60_DASH) window.V60_DASH.find(toks.join(" ")).forEach(function (x) { res.msg.push({ g: "msg", t: x.m, d: window.V60_DASH.sysName(x) + ". Volvo's manual p. " + x.pg + ".", sev: x.sev, jump: "msg:" + x.id }); });
    var CODES = api.CODES || {}, cm = /\b([pcbu][0-3][0-9a-f]{3})\b/i.exec(q);
    if (cm) { var d = api.decodeCode(cm[1]); if (d.valid) res.code.push({ g: "code", code: d.code, t: d.code, d: d.known ? d.known.t : "Not in the built-in list. " + d.prefix + ", " + d.scope + ".", more: d.known ? "Common causes: " + d.known.c : "" }); }
    else Object.keys(CODES).forEach(function (c) { var e = { t: c + " " + CODES[c].t, k: CODES[c].c, d: "" }; if (scoreOf(e, toks, true) > 0) res.code.push({ g: "code", code: c, t: c, d: CODES[c].t, more: "Common causes: " + CODES[c].c }); });
    if (window.V60_KB && window.V60_KB.search) {
      var r = window.V60_KB.search(q);
      /* only articles whose title or tags carry the words, so a passing mention in a long body does not list it */
      r.arts.forEach(function (x) { var e = { t: x.a.t, k: x.a.tags + " " + x.a.cat, d: "" }; if (scoreOf(e, toks, false) > 0 || x.s > 3) res.art.push({ g: "art", t: x.a.t, d: x.a.cat, jump: "kb:" + x.a.id }); });
      res.fact = r.facts.filter(function (x) { return scoreOf({ t: x.f.k + " " + x.f.q, k: x.f.tag, d: x.f.a }, toks, true) > 0; }).slice(0, MAX).map(function (x) { return { g: "fact", f: x.f }; });
    }
    return res;
  }

  /* the best matches as plain text, for Claude (2000 characters at most) */
  function factsText(res) {
    var lines = [];
    GROUPS.forEach(function (g) { (res[g[0]] || []).slice(0, 4).forEach(function (e) { lines.push(g[1] + ": " + (e.f ? e.f.q + " " + e.f.a : (e.code ? e.code + " " + e.d : e.t + (e.d ? " - " + e.d : "")))); }); });
    return lines.join("\n").slice(0, 2000);
  }

  /* ---------- drawing ---------- */
  function rowHtml(e) {
    if (e.g === "fact") {
      var s = typeof e.f.src === "string" ? (window.V60_SOURCES || {})[e.f.src] : e.f.src;
      return '<article class="ans sr-fact"><h3>' + esc(e.f.q) + '</h3><p class="ans-a">' + esc(e.f.a) + "</p>" + (s ? '<p class="status">Source: <a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a></p>" : "") + "</article>";
    }
    if (e.g === "code") return '<button type="button" class="mn-ix tr-row" data-sr-code="' + esc(e.code) + '"><span class="b"><span class="t mono">' + esc(e.code) + '</span><span class="d">' + esc(e.d) + (e.more ? ". " + esc(e.more) : "") + '</span></span><span class="st">Open</span></button>';
    var pill = e.g === "msg" ? ({ stop: '<span class="st"><span class="pill bad">Stop</span></span>', soon: '<span class="st"><span class="pill watch">Soon</span></span>' })[e.sev] || "" : "";
    return '<button type="button" class="mn-ix tr-row" data-jump="' + esc(e.jump) + '"><span class="b"><span class="t">' + esc(e.t) + "</span>" + (e.d ? '<span class="d">' + esc(e.d.slice(0, 160)) + "</span>" : "") + "</span>" + pill + "</button>";
  }
  function resultsHtml(api, res) {
    var h = "", n = 0;
    GROUPS.forEach(function (g) {
      var list = res[g[0]]; if (!list.length) return; n += list.length;
      var lim = g[0] === "fact" ? 3 : SHOWN, shown = list.slice(0, lim), rest = list.slice(lim, MAX);
      h += '<section class="sr-g" data-g="' + g[0] + '"><div class="mn-kick"><span>' + esc(g[1].toUpperCase()) + "</span><span>" + list.length + "</span></div>" + shown.map(rowHtml).join("") + (rest.length ? '<details class="sr-more"><summary>' + rest.length + " more</summary>" + rest.map(rowHtml).join("") + "</details>" : "") + "</section>";
    });
    if (!n) h = '<p class="hm-empty">Nothing on this phone matches. Try fewer words, like "oil", "P0420", "tire light" or "timing belt".</p>';
    return h;
  }
  function askHtml(api) {
    var hint = api.sample() ? "Claude answers here, using the matches above." : (window.V60_DRIVES && window.V60_DRIVES.host && window.V60_DRIVES.host()) ? "Sends your question and the best matches to Claude on your PC." : "Your PC is not set up here. You can copy the question and ask in Claude.";
    return '<section class="sr-research"><div class="mn-kick"><span>WANT A PAGE ON IT?</span></div><p class="status">Research this builds one page for your question: what your car needs, how to tell, the ways to do it compared, what to buy and where, with sources. Claude on your PC writes it, and it is saved under Answers.</p><div class="row"><button type="button" id="srResearch">Research this</button></div></section>' +
      '<section class="sr-ask"><div class="mn-kick"><span>JUST A QUICK QUESTION?</span></div><div class="row"><button type="button" class="quiet" id="srAsk">Ask Claude</button></div><p class="status">' + esc(hint) + '</p><p class="status" id="srMsg" role="status"></p>' +
      '<div id="srCopy" hidden><label class="sr" for="srQ">The question</label><textarea id="srQ" readonly rows="4" class="sr-q"></textarea><div class="row"><button type="button" class="quiet" data-sr-copy="1">Copy the question</button></div></div><div class="answer" id="srAI" hidden></div></section>';
  }
  function render(api) {
    var inp = $("srIn"), body = $("srBody"); if (!inp || !body) return;
    if (inp.value !== sr.q) inp.value = sr.q;
    if (!sr.q.trim()) { body.innerHTML = '<p class="status">Type a word or a code. Searching covers parts, articles, facts, trouble codes, warning lights, messages on the dash, how-to jobs, guides and Plan &amp; shop items, with no connection needed.</p>'; sr.facts = ""; return; }
    var res = run(api, sr.q); sr.facts = factsText(res);
    body.innerHTML = resultsHtml(api, res) + askHtml(api);
  }

  /* ---------- Ask Claude ---------- */
  function post(body) {
    var h = window.V60_DRIVES && window.V60_DRIVES.host && window.V60_DRIVES.host();
    if (!h) { var e0 = new Error("no PC address"); e0.status = 0; return Promise.reject(e0); }
    return fetch("https://" + h + "/drives/ask", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) { var e = new Error("HTTP " + r.status); e.status = r.status; throw e; } return r.text(); });
  }
  function showCopy(text, msg) {
    var m = $("srMsg"), box = $("srCopy"), q = $("srQ"); if (m) m.textContent = msg;
    if (q) q.value = text; if (box) box.hidden = false;
  }
  function copyQ() {
    var el = $("srQ"); if (!el) return;
    el.focus(); el.select(); try { el.setSelectionRange(0, el.value.length); } catch (e) {}
    var done = false; try { done = document.execCommand("copy"); } catch (e) {}
    if (!done && navigator.clipboard) navigator.clipboard.writeText(el.value).then(function () {}, function () {});
    var m = $("srMsg"); if (m) m.textContent = "Copied.";
  }
  function askClaude(api, btn) {
    var q = sr.q.trim(); if (!q) return;
    var copyText = "About my 2016 Volvo V60 T5 (B4204T11, FWD): " + q;
    var s = api.sample();
    if (s) {
      var st = api.state, ai = $("srAI"), m = $("srMsg"); ai.hidden = false; ai.textContent = "Thinking..."; if (m) m.textContent = "";
      var prompt = "You answer questions from the owner of one specific car: 2016 Volvo V60 T5 Premier, B4204T11 2.0 turbo, FWD, 8-speed Aisin, indirect tire monitor, start/stop, about " + (st.odo || 95000) + " miles, Austin TX. Be direct and plain.\nUse the matches from the owner's own app first. If they do not cover the question, say what you know with clear uncertainty and what to verify. Do not invent part numbers or torque specs.\n\nMatches:\n" + sr.facts + "\n\nQuestion: " + q + "\n\nAnswer in under 180 words, plain text.";
      if (sr.ctl) sr.ctl.abort(); sr.ctl = new AbortController();
      s(prompt, { signal: sr.ctl.signal, cache: false, onText: function (e) { ai.textContent = e.text; } }).then(function (res) { ai.textContent = res.text + "\n\n(Claude's answer. Check anything critical against the sources.)"; }).catch(function (e) { ai.textContent = e && e.code === "rate_limited" ? "Claude is busy. Try again in a minute." : "Claude could not answer right now."; });
      return;
    }
    var m2 = $("srMsg"); if (m2) m2.textContent = "Sending…"; btn.disabled = true;
    post({ kind: "search", question: q.slice(0, 500), facts: sr.facts.slice(0, 2000), page: sr.page })
      .then(function () { var m = $("srMsg"); if (m) m.textContent = "Sent. Claude will answer on this screen."; })
      .catch(function (e) {
        if (e && e.status === 429) { var m = $("srMsg"); if (m) m.textContent = "Your PC has had its limit of questions for this hour. Try again later."; return; }
        showCopy(copyText, e && (e.status === 400 || e.status === 404) ? "Your PC does not take searches yet. Copy the question and ask in Claude." : "Your PC didn't take it (it may be off). Copy the question and ask in Claude.");
      })
      .then(function () { btn.disabled = false; });
  }

  /* ---------- the box on Home and the button in every header ---------- */
  var HOME_BOX = '<form class="askbar light sr-home" id="srHomeForm" role="search"><label for="srHomeIn" class="sr">Search the car</label><input id="srHomeIn" type="search" placeholder="Oil, P0420, tire light, timing belt…" autocomplete="off" enterkeyhint="search"><button type="submit">Search</button></form><button type="button" class="mn-link sr-ans" data-jump="ans:list">Your answers: a page for each question ›</button>';
  function fillHome() { var s = $("hmSearch"); if (s && !s.firstElementChild) s.innerHTML = HOME_BOX; }
  function addButton() {
    if ($("srBtn")) return;
    var host = document.querySelector(".cockpit .savest") || document.querySelector(".cockpit .strip"); if (!host) return;
    var b = document.createElement("button"); b.type = "button"; b.id = "srBtn"; b.className = "syncchip srbtn"; b.setAttribute("data-jump", "tab:search"); b.setAttribute("aria-label", "Search");
    b.innerHTML = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><circle cx="6.5" cy="6.5" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 10l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>Search</span>';
    host.appendChild(b);
  }

  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "search",
    tabs: [{ id: "search", section: "car", label: "Search", order: 97, hidden: true, html: '<section><h2>Search</h2><p class="lede">Parts, articles, facts, trouble codes, warning lights, how-to jobs and Plan &amp; shop items. It works offline.</p><form class="askbar light" id="srForm" role="search"><label for="srIn" class="sr">Search</label><input id="srIn" type="search" placeholder="Oil, P0420, tire light, timing belt…" autocomplete="off" enterkeyhint="search"><button type="submit">Search</button></form></section><div id="srBody" class="srbody"></div>' }],
    init: function (api) {
      addButton(); fillHome();
      var home = $("p-car");
      if (home && window.MutationObserver) new MutationObserver(fillHome).observe(home, { childList: true, subtree: true });
      document.addEventListener("submit", function (e) {
        var f = e.target; if (!f || !f.id) return;
        if (f.id === "srHomeForm") { e.preventDefault(); sr.q = ($("srHomeIn").value || "").trim(); api.go("search"); }
        else if (f.id === "srForm") { e.preventDefault(); sr.q = ($("srIn").value || "").trim(); render(api); }
      });
      document.addEventListener("input", function (e) {
        if (!e.target || e.target.id !== "srIn") return;
        clearTimeout(sr.tm); sr.tm = setTimeout(function () { sr.q = ($("srIn").value || "").trim(); render(api); }, 150);
      });
      document.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("#srAsk,#srResearch,[data-sr-code],[data-sr-copy]"); if (!b) return;
        if (b.id === "srResearch") { if (window.V60_ANSWERS && sr.q.trim()) window.V60_ANSWERS.research(sr.q.trim(), sr.facts); }
        else if (b.id === "srAsk") askClaude(api, b);
        else if (b.hasAttribute("data-sr-copy")) copyQ();
        else { var inp = $("codeIn"); api.go("diag"); if (inp) { inp.value = b.getAttribute("data-sr-code"); inp.dispatchEvent(new Event("input", { bubbles: true })); } }
      });
    },
    render: function (api, tab) { if (tab === "search") { cache = null; render(api); var i = $("srIn"); if (i && !sr.q) try { i.focus(); } catch (e) {} } },
    shown: function (api, tab) {
      if (tab !== "search" && window.V60_TREE) { var k = window.V60_TREE.key(tab), n = k && window.V60_TREE.node(k); sr.page = n ? n.n : String(tab); }
      if (tab === "car") fillHome();
      addButton();
    },
    jump: function (api, kind, id) { if (kind === "search") { sr.q = String(id || ""); api.go("search"); return true; } return false; },
    clean: function (v) { return v == null ? null : v; }
  });
  window.V60_SEARCH = { run: function (api, q) { return run(api, q); } };
})();
