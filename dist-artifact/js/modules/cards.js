/* Retired with the game code (2026-11-28): the daily flashcards (tab:cards now opens the Library, tidy.js). Saved: b, rev, newDay.
   The screen is gone. The module stays registered so core keeps its saved data (mods.cards) exactly as it was, and an
   older phone that syncs after this update loses nothing. */
(window.V60_MODULES = window.V60_MODULES || []).push({
  id: "cards",
  clean: function (v) { if (v == null || typeof v !== "object") return null; try { return JSON.parse(JSON.stringify(v)); } catch (e) { return null; } }
});
