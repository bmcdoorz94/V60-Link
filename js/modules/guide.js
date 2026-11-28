/* Retired with the game code (2026-11-28): the guided walkthrough (step-by-step help through the old story cases). Saved: sc, lvl, keep, run, seen, cnt, last, note, at, back.
   The screen is gone. The module stays registered so core keeps its saved data (mods.guide) exactly as it was, and an
   older phone that syncs after this update loses nothing. */
(window.V60_MODULES = window.V60_MODULES || []).push({
  id: "guide",
  clean: function (v) { if (v == null || typeof v !== "object") return null; try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
});
