/* Volvo's owner's manual, inside the app (Kyle, 2026-11-28: a manual link opened a blank page on his iPhone).
   The manual (V60_SOURCES.om) is one 11.7 MB PDF. Some iPhone browsers show it blank, and most ignore "#page=N". So every
   link to it lands here first (tab "vmanual"): the printed page asked for, the sections on it from the manual's own
   contents (V60_OMTOC), then ways to open the PDF itself: try it here, or copy the link for Safari. The full contents
   list below is searchable. Printed page + 2 = page of the PDF. */
(function () {
  var st = { pg: null, from: "", q: "" };
  function om() { return (window.V60_SOURCES || {}).om || null; }
  function toc() { return window.V60_OMTOC || []; }
  function pdfUrl(pg) { var S = om(); return S ? S[1] + (pg ? "#page=" + (pg + 2) : "") : ""; }
  /* the sections that start on a page, or the one the page falls in */
  function onPage(pg) {
    var T = toc(), on = T.filter(function (x) { return x[1] === pg; });
    if (on.length) return { exact: true, list: on };
    var before = T.filter(function (x) { return x[1] < pg; });
    return { exact: false, list: before.length ? [before[before.length - 1]] : [] };
  }
  /* the printed page a link asks for: "#page=N" (PDF page) first, then "p. N" in the link's own words */
  function pageOf(a) {
    var h = a.getAttribute("href") || "", m = /#page=(\d{1,3})/.exec(h);
    if (m) { var p = +m[1] - 2; return p > 0 ? p : null; }
    m = /\bp(?:age|p?\.)\s*(\d{1,3})/i.exec(a.textContent || "");
    return m ? +m[1] : null;
  }
  function isManual(a) { var S = om(); if (!S) return false; var h = a.getAttribute("href") || ""; return h === S[1] || h.indexOf(S[1] + "#") === 0; }
  function render(api) {
    var el = api.$("omBody"); if (!el) return;
    var esc = api.esc, S = om(), pg = st.pg, h = "";
    if (pg) {
      var o = onPage(pg);
      h += '<section class="om-page" aria-labelledby="omPgT"><div class="mn-kick"><span>PAGE ' + pg + '</span><span>PDF PAGE ' + (pg + 2) + "</span></div>" +
        '<h3 id="omPgT" class="om-h">Page ' + pg + (st.from ? '<span class="om-from">' + esc(st.from) + "</span>" : "") + "</h3>" +
        (o.list.length ? '<p class="status">' + (o.exact ? "On this page:" : "This page is part of:") + "</p><ul class=\"om-on\">" + o.list.map(function (x) { return "<li>" + esc(x[0]) + ' <span class="mono">p. ' + x[1] + "</span></li>"; }).join("") + "</ul>" : "") +
        "</section>";
    }
    h += '<section class="om-open"><p class="status">Volvo\'s manual is one large PDF (about 12 MB). Some iPhone browsers show it as a blank page, and most open it at the first page' + (pg ? ": printed page " + pg + " is page " + (pg + 2) + " of the PDF" : "") + ". Safari usually shows it.</p>" +
      (S ? '<div class="row"><a class="btn" data-direct href="' + esc(pdfUrl(pg)) + '" target="_blank" rel="noopener">Try the PDF here</a></div>' +
        '<label class="om-l" for="omUrl">Or copy the link and paste it into Safari</label><input id="omUrl" class="om-url mono" type="text" readonly value="' + esc(pdfUrl(pg)) + '">' +
        '<div class="row"><button type="button" class="quiet" data-om-copy="1">Copy the link</button><span class="status" id="omMsg" role="status"></span></div>' : "") +
      "</section>";
    var q = st.q.trim().toLowerCase(), T = toc().filter(function (x) { return !q || x[0].toLowerCase().indexOf(q) >= 0 || String(x[1]) === q; });
    h += '<section class="om-toc"><div class="mn-kick"><span>CONTENTS</span><span>' + toc().length + ' SECTIONS</span></div>' +
      '<label class="sr" for="omQ">Find a section</label><input id="omQ" type="search" placeholder="Coolant, wiper, fuse, 253…" autocomplete="off" value="' + esc(st.q) + '">' +
      '<div id="omList">' + listHtml(api, T) + "</div></section>" +
      (S ? '<p class="status">Source: ' + esc(S[0]) + ", contents pages, read 2026-11-28.</p>" : "");
    el.innerHTML = h;
  }
  function listHtml(api, T) {
    if (!T.length) return '<p class="status">No section by that name.</p>';
    return T.slice(0, 400).map(function (x) { return '<button type="button" class="om-row" data-om-pg="' + x[1] + '"><span class="t">' + api.esc(x[0]) + '</span><span class="p mono">p. ' + x[1] + "</span></button>"; }).join("");
  }
  function copy() {
    var el = document.getElementById("omUrl"); if (!el) return;
    el.focus(); el.select(); try { el.setSelectionRange(0, el.value.length); } catch (e) {}
    var done = false; try { done = document.execCommand("copy"); } catch (e) {}
    if (!done && navigator.clipboard) navigator.clipboard.writeText(el.value).then(function () {}, function () {});
    var m = document.getElementById("omMsg"); if (m) m.textContent = "Copied. Paste it into Safari's address bar.";
  }
  window.V60_OMAN = { open: function (api, pg, from) { st.pg = pg || null; st.from = from || ""; api.jump("tab:vmanual"); }, onPage: onPage, pageOf: pageOf };
  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "omanual",
    tabs: [{ id: "vmanual", section: "car", label: "Volvo's owner's manual", order: 97, hidden: true, html: '<section><h2>Volvo\'s owner\'s manual</h2><p class="lede">Every section of Volvo\'s 2016 V60 manual with its page, and the way to open the PDF on a phone.</p><div id="omBody"></div></section>' }],
    init: function (api) {
      /* every link to the manual's PDF opens this page first (data-direct links go straight to the PDF) */
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (!a || a.hasAttribute("data-direct") || !isManual(a)) return;
        e.preventDefault(); st.pg = pageOf(a); st.from = ""; st.q = ""; api.jump("tab:vmanual"); window.scrollTo(0, 0);
      }, true);
      var body = api.$("omBody");
      body.addEventListener("click", function (e) {
        var b = e.target.closest && e.target.closest("[data-om-pg],[data-om-copy]"); if (!b) return;
        if (b.hasAttribute("data-om-copy")) { copy(); return; }
        st.pg = +b.getAttribute("data-om-pg"); st.from = ""; render(api); window.scrollTo(0, 0);
      });
      body.addEventListener("input", function (e) {
        if (e.target.id !== "omQ") return;
        st.q = e.target.value; var q = st.q.trim().toLowerCase();
        var T = toc().filter(function (x) { return !q || x[0].toLowerCase().indexOf(q) >= 0 || String(x[1]) === q; });
        document.getElementById("omList").innerHTML = listHtml(api, T);
      });
    },
    render: function (api) { render(api); },
    jump: function (api, kind, id) { if (kind === "om") { st.pg = +id || null; st.from = ""; api.jump("tab:vmanual"); return true; } return false; }
  });
})();
