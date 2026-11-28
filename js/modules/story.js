/* The old story module, cut to what the rest of the app still asks of it (2026-11-28, the game code was deleted).
   The cases, scenes, The File, the timeline and the Codebook screen are gone; the app is a reference and everything in it
   is open. What stays:
     window.V60_GATE   every page is visible; nothing is new or locked (core and manual.js ask it)
     window.V60_KNOW   every article and fact is known; reading an article still records it (kb.js, manual.js)
     window.V60_CB     Codebook labels for Live link (the generated live.js calls it through tools/gen/cipher.py): every
                       signal shows its plain name, as it has since 2026-11-26; a signal heard for the first time is still
                       noted under cb, as before
   Saved data under mod "story" (seen, closed, manual, beats, avail, revealed, fresh, known, read, cb, quiz, pending,
   depth, plain, all, and anything else an older version wrote) is carried through untouched, so an older phone that
   syncs after this update loses nothing. Settings (home.js) still keeps Detail level here, in depth. */
(function () {
  var API = null;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* the saved object, created only when something is written to it */
  function D() {
    var d = API.mod("story"); if (!d || typeof d !== "object" || Array.isArray(d)) { d = {}; API.setMod("story", d); }
    ["known", "read", "cb"].forEach(function (k) { if (!d[k] || typeof d[k] !== "object" || Array.isArray(d[k])) d[k] = {}; });
    return d;
  }
  function peek(k) { var d = API && API.mod("story"); return d && d[k] && typeof d[k] === "object" ? d[k] : {}; }

  window.V60_GATE = {
    visible: function () { return true; },
    feature: function () { return true; },
    isNew: function () { return false; },
    sync: function () {},
    shown: function () {}
  };
  window.V60_KNOW = {
    article: function () { return true; },
    fact: function () { return true; },
    discover: function (kind, id) { if (!API) return; var d = D(), k = kind + ":" + id, ch = false; if (!d.known[k]) { d.known[k] = API.todayStr(); ch = true; } if (kind === "a" && !d.read[id]) { d.read[id] = 1; ch = true; } if (ch) API.save(); },
    isNew: function (id) { return !!(API && !peek("read")[id]); },
    read: function (id) { return !!(API && peek("read")[id]); }
  };
  function cbEntry(k) { return (window.V60_CODEBOOK || []).filter(function (e) { return e.k === k; })[0]; }
  function decodedN() { var cb = peek("cb"); return Object.keys(cb).filter(function (k) { return cb[k] && cb[k].dec; }).length; }
  window.V60_CB = {
    plain: function () { return !!API; },
    seen: function (k, sim) { if (!API || !cbEntry(k)) return; var cb = D().cb; if (!cb[k]) { cb[k] = { seen: API.todayStr(), sim: !!sim }; API.save(); } },
    decoded: function () { return true; },
    label: function (k, plain) { var e = cbEntry(k); if (e) window.V60_CB.seen(k); return esc(e ? e.n || plain : plain); },
    text: function (k, plain) { var e = cbEntry(k); return e ? e.n : plain; },
    codeHint: function (code, hint) { ["dtc:1", "dtc:2", "dtc:3", "dtc:4"].forEach(function (k) { window.V60_CB.seen(k); }); return esc(hint); },
    count: function () { return API ? decodedN() : 0; },
    open: function () {}
  };

  (window.V60_MODULES = window.V60_MODULES || []).push({
    id: "story",
    /* every old key passes through as it was saved */
    clean: function (v) { if (!v || typeof v !== "object" || Array.isArray(v)) return null; try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; } },
    init: function (api) { API = api; },
    jump: function (api, kind, id) {
      /* old links to scenes and cases land on Home */
      if (kind === "story" || kind === "case") { api.go("car"); return true; }
      if (kind === "opts") { api.go("settings"); var o = document.getElementById(id === "sync" ? "syncBox" : "setBody"); if (o && o.scrollIntoView) o.scrollIntoView({ block: "start" }); if (id === "sync") { var f = document.getElementById("syncTok"); if (f && f.focus) try { f.focus({ preventScroll: true }); } catch (e) {} } return true; }
      return false;
    }
  });
})();
