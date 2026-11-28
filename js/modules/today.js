/* Retired with the game code (2026-11-28): Today's notes (the old daily page). It saved nothing of its own; anything under mod "today" is kept.
   The screen is gone. The module stays registered so core keeps its saved data (mods.today) exactly as it was, and an
   older phone that syncs after this update loses nothing. */
(window.V60_MODULES = window.V60_MODULES || []).push({
  id: "today",
  clean: function (v) { if (v == null || typeof v !== "object") return null; try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
});
