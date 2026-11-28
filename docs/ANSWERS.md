# Answers: one page per question (format shared by the Garage and the PC)

Kyle, 2026-11-28: "a free form section that becomes curated to the question/inquiry, almost in a sandbox mode with all the
most relevant correct information." Mock-up he approved: https://claude.ai/artifact/3GgJxq3XygRWfuf5ird4Z5

## How a question travels
1. Kyle types in Search (Home box or the Search page) and taps **Research this**. The Garage (`src/js/modules/answers.js`)
   makes an id `a-YYYYMMDDhhmmss-slug`, keeps the question in its saved state (mod `answers`.pending) and POSTs to
   `https://<pc>/drives/ask`:
   `{ "kind": "research", "id": "a-…", "question": "…", "depth": "quick", "facts": "the app's own matches, ≤2000 chars", "page": "search" }`
   - Later requests for the same id: `depth: "deep"` with `choices: { questionId: value }` after Kyle answers the questions,
     or "Go deeper" on a quick answer; `follow: true` with a follow-up question (`question` is the follow-up).
   - 200 = taken. 400/404 = the PC doesn't know `research` yet: the Garage keeps the question and tries again later
     (at most every 10 minutes). 429 = hourly limit. No answer = PC off: kept and sent next time.
2. Claude on the PC writes the page into `bridge/data/notes/answers.json` (an array, newest first, one object per id;
   merge into the existing object for the same id) and the bridge adds it to `summary.json` as `"answers": [...]`.
3. The Garage reads `summary.json` (drives.js passes `answers` through; answers.js validates every field) and shows the page.
   An answer from the PC replaces a built-in or waiting one with the same id.

## Flow on the PC (suggested)
- `depth: "quick"`: within about a minute, from Volvo's manual, the schedule, bulletins and the app's facts. If the best
  answer depends on things only Kyle knows (where he washes, the look he wants, budget, what's under the cargo floor),
  set `status: "questions"` with `ask` (at most 4, each with 2–5 tap options) and a short `short`. Otherwise
  `status: "quick"` with `short` and the sections Volvo's sources cover.
- `depth: "deep"` (or answers to the questions): the full research: ways to do it compared, products with independent
  reviews (tests from Consumer Reports, Car and Driver, The Drive, AutoGuide, Wirecutter; forums only as forums), store
  product pages opened and the price seen with the date, then `status: "ready"`. Put Kyle's choices into `sw` as switches
  (`def` = what he chose) and mark the alternative content with `when`, so he can flip them later.
- `follow: true`: append `{q, a, at}` to `follow` (a short answer); update sections if the answer changes them.
- Send Kyle one line with `reply` when a page is ready ("Your page on X is ready: Answers").

## The answer object
```
{ "id": "a-20261128190512-wiper-blade-size",   // the id the Garage sent; a-[\w-]{1,60}
  "q": "wiper blade size",                       // the question as asked
  "t": "Wiper blades that fit",                  // title, ≤120
  "topic": "wipers",                             // one word
  "parts": ["wipers"],                           // manual item ids (src/js/data/manual.js) whose part pages should link it
  "date": "2026-11-28T19:05:12Z",
  "status": "questions" | "quick" | "ready" | "building",
  "short": "the short answer, ≤1500 chars",
  "sw":  [ { "id": "w", "t": "Where you wash", "opts": [["nohose","No hose"],["hose","Hose at home"]], "def": "nohose" } ],
  "ask": [ { "id": "side", "q": "Which blades?", "opts": [["front","Front pair"],["rear","Rear"]] } ],
  "sec": [ { "k": "car|tell|ways|how|buy|avoid|yours|more", "t": "section title", "when": {"w":"hose"}, "items": [ … ] } ],
  "src": [ ["title", "https://…"] ],
  "follow": [ { "q": "…", "a": "…", "at": "ISO date" } ] }
```
Section kinds, in this order when present: `car` What your car needs (Volvo first, page numbers), `tell` How to tell,
`ways` Ways to do it (a table, `pick` = the recommended row), `how` Your steps, `buy` What to buy, `avoid` What to avoid,
`yours` Your car (from Kyle's data: cases, drives, log), `more`.

Items (plain text only; any HTML shows as text; each item may carry `when`):
- `{ "p": "paragraph" }`, `{ "ul": ["…"] }`, `{ "ol": ["…"] }`
- `{ "note": "a caution" }`, `{ "from": "Volvo 2016 V60 owner's manual p. 337" }` (a source line)
- `{ "table": { "head": ["Way","For","Note"], "rows": [["…","…","…"]], "pick": 0 } }` (≤5 columns, ≤12 rows)
- `{ "go": ["label", "diy:j-fluids"] }` jump kinds allowed: `tab: item: view: diy: msg: om: shop: kb: tree: case: ans:`
- `{ "buy": { "name": "…", "price": "Walmart $9.85 (28 Nov 2026)", "why": "…", "caveat": "…", "links": [["Walmart","https://…"]] } }`
  (https links only; a price only with the store and the date it was seen)

## Rules (the app's own)
Volvo's manual and bulletins first, with page numbers; anything else named as someone else's. No guessed prices, part
numbers, torque figures or options for this car ("if fitted" when the manual marks an option). Say "not checked" when a
source couldn't be read. Nothing that changes emissions. Never Kyle's VIN, plate or address in a page or a request.

## Built-in answers
`src/js/data/answers.js` holds the questions Kyle had already asked (fluids, cleaning, timing belt, flat tire), written in
the app in the same format (`by: "app"`). Tests: `tests/answers.js`.
