/* V60 Garage service worker, version 2026.12.18-1713-012b72a9 */
var CACHE = "v60-garage-2026.12.18-1713-012b72a9";
var OCR = "v60-ocr-2"; /* CDN libraries, fetched with CORS so their integrity can be checked; older copies are dropped */
var SHELL = ["./", "index.html", "app.css", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-180.png", "js/data/answers.js", "js/data/articles.js", "js/data/codebook.js", "js/data/dashmsg.js", "js/data/facts.js", "js/data/g1entries.js", "js/data/g1tasks.js", "js/data/history.js", "js/data/howto.js", "js/data/levels.js", "js/data/manual.js", "js/data/omtoc.js", "js/data/quiz.js", "js/data/shop.js", "js/data/toolprices.js", "js/data/track.js", "js/modules/today.js", "js/modules/home.js", "js/modules/reader.js", "js/modules/levels.js", "js/modules/drives.js", "js/modules/shop.js", "js/modules/kb.js", "js/modules/cards.js", "js/modules/story.js", "js/modules/manual.js", "js/modules/track.js", "js/modules/fuel.js", "js/modules/glovebox.js", "js/modules/docs.js", "js/modules/diy.js", "js/modules/howto.js", "js/modules/trees.js", "js/modules/cases.js", "js/modules/dashmsg.js", "js/modules/reco.js", "js/modules/bulletins.js", "js/modules/upgrades.js", "js/modules/live.js", "js/modules/extras.js", "js/modules/sync.js", "js/modules/ui.js", "js/modules/scan.js", "js/modules/guide.js", "js/modules/tidy.js", "js/modules/omanual.js", "js/modules/answers.js", "js/modules/search.js", "js/core.js"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return (k !== CACHE && k.indexOf("v60-garage-") === 0) || (k.indexOf("v60-ocr") === 0 && k !== OCR); }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("message", function (e) { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (req.mode === "navigate") { e.respondWith(fetch(req).then(function (r) { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put("index.html", cp); }); return r; }).catch(function () { return caches.match("index.html"); })); return; }
  if (url.origin === location.origin) { e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || fetch(req); })); return; }
  if (url.hostname === "cdn.jsdelivr.net" && /tesseract|pdfjs-dist/.test(url.pathname)) {
    e.respondWith(caches.open(OCR).then(function (c) { return c.match(req).then(function (hit) { return hit || fetch(req).then(function (r) { if (r.ok) c.put(req, r.clone()); return r; }); }); }));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE + "-fonts").then(function (c) { return c.match(req).then(function (hit) { var net = fetch(req).then(function (r) { c.put(req, r.clone()); return r; }).catch(function () { return hit; }); return hit || net; }); }));
  }
});
