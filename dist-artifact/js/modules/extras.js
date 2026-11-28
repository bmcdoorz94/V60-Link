/* Retired with the game code (2026-11-28): Achievements, seasonal checklists and extra career jobs. Saved: season.
   The screen is gone. The module stays registered so core keeps its saved data (mods.extras) exactly as it was, and an
   older phone that syncs after this update loses nothing. */
(window.V60_MODULES = window.V60_MODULES || []).push({
  id: "extras",
  clean: function (v) { if (v == null || typeof v !== "object") return null; try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
});
