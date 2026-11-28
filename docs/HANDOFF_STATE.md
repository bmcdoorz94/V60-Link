## 1. Current Active Objective
**One tree redesign (2026-11-28, on branch `redesign`, worktree `.claude/worktrees/redesign`; NOT merged to `main`, NOT pushed).** Kyle answered eight questions (ROADMAP, Decisions 2026-11-28, and "One tree redesign"). Everything below this block is older history, and the older blocks name pages and tabs that have since moved or gone.
- **Shape:** Home (status, search, the car drawing, four branch cards), then Care, Fix, The car, Papers. Bar: Home · Care · Fix · The car · Papers. Three levels at most; branch pages are folds that open in place; every road ends on the part page.
- **Where it lives:** `TREE` in `src/js/modules/manual.js` (one name, branch, parent, fold and order per page; `window.V60_TREE`), `renderBranch` / `FOLD_EXTRA` / `FIX_NOW` / `areaDraw` / `hereDraw` there too; `src/js/modules/home.js` (Home, Maintenance, Settings, Volvo's schedule); `src/js/modules/search.js` (search and Ask Claude); `src/js/modules/shop.js` (`fold`, `partRows`, `list`); branch colours `--b-*` in `src/css/app.css`; the calm look and one-row header at the foot of `src/css/theme.css`.
- **Game code deleted** (`00325fb`): story, path, guide, Today's notes, Achievements, flashcards, XP, ranks, career, the lessons home, the bay game, the simulator and the retired panels. `story.js`, `guide.js`, `today.js`, `extras.js` and `cards.js` are stubs whose `clean()` passes old data through; core's `clean()` carries unknown `mods.<id>` through. `tests/olddata.js` guards this. Old jumps and `V60_ALIAS` still land somewhere.
- **Tests:** 27 tests, all passing in Chromium and in iPhone WebKit (54 of 54 at `00325fb`; after the final review the whole suite passed again in Chromium and regression, nav, manual, portrait, update, features and shop in WebKit).
- **Commits:** `ec95366` wording, `ffc031d` markers, `4cbeba5` lessons, `5fd38be` tree, `febde20` Home and branches, `0c2dad7` review, `bbf33d4` Care, `c3fc8e2` Fix, `4ab660d` part pages, `3a7b46f` search, `89638a1` drawing, `82149f7` header and look, `00325fb` game code deleted, `edad802` final review.

**Owner's reference, not a game (2026-11-26 to 2026-11-27, all on `main`, newest first).** Kyle chose the "status board" redesign; everything below it in this file is older history.
- **Page cleanup** (`a315119`, `src/js/modules/tidy.js`): one page per job, 29 pages in the Index to 19. The service log, oil watch and reminders live on Maintenance; code lookup and code log on Fix; backup on Settings; part ratings on each part page; My V60 is "This car" in Know your car. `window.V60_ALIAS` sends retired pages (records, diag, health, engine, bay, sim, cards) to their new home. Plan: https://claude.ai/artifact/QtDuvWWwRPnwHXBTm2VSCw
- **Plan & shop** (`src/js/modules/shop.js`, catalog `src/js/data/shop.js`): the whole car by section (By section / By need), each item with check / DIY / shop / ask Claude, hand-written and sourced for this exact car (Volvo 2016 US manual pages, Volvo journals on NHTSA, RepairPal 2016 V60 prices of Sep 3 2026, Texas law). "Your plan" totals priced jobs and writes a shop-quote text. Ask Claude posts to https://<pc>/drives/ask (12 an hour).
- **Recorded drives** (`src/js/modules/drives.js`): reads https://<pc>/drives/summary.json; an estimated odometer (entered reading + drives after it) feeds every due-by-miles figure; emissions readiness on Maintain, Glovebox and Health findings.
- **Corrections found in research:** oil (manual and hood label 5W-30 A5/B5 vs Volvo US bulletin TJ 34740 Castrol Edge Professional V 0W-20: both shown), tint (rear side windows exempt), roof rack (Thule 186006 flush rails), ceramic coating (Volvo advises against), rear pads (TJ 27500, VIDA needed), tire size unconfirmed for the Premier, accessory belt kit added to the schedule (Volvo p.16 footnote D, due at 10 years).
- **Kyle's engine bay (photos 2026-11-27):** the top engine cover is missing. Volvo Parts Counter's VIN lookup lists cover 31368886 ($131.05, MSRP $181.20) for his car; FCP Euro limits it to V60 chassis up to 251909 and his chassis is later, so a Volvo parts counter should confirm by VIN. Never put the VIN or chassis number in the repo.

**Claude live (2026-11-26, on `main`).** Kyle wants Claude beside him at the car in real time, not reports afterwards. Phone side: `tools/gen/live_claude.js` (built into live.js), a "Claude live" card under Connect on Link, off until paired. PC side: `bridge/` (MCP channel for Claude Code, research preview; WebSocket on 127.0.0.1:8788 published by `tailscale serve`). The bridge wakes Claude only on adapter connect/drop, Kyle's messages and saved health checks; the adapter conversation goes to `bridge/data/logs/`. Claude's tools: reply, car_status, car_send (reads at once, writes wait for Kyle's Allow on the phone), car_restore, car_log. Permission prompts relay to the phone. `tests/claude.js` covers it end to end. Waiting on Kyle: setup on the PC (`bridge/SETUP.md`), then the first session at the car.

**The path (2026-10-15, on `main`).** Kyle asked for one linear line instead of many ways in; his answers: strict, in a beginner's order starting with this car, home cut to the car + one next step + a progress bar. `src/js/data/path.js` holds 113 steps in 18 units (every chapter and every G1 task once; each quiz after what it tests). `src/js/modules/manual.js` `compute()` opens chapters only up to the current step; `window.V60_PATH` exposes it; `renderHome` shows the Next card first; `renderPath` is the whole-path page (tab `path`). track.js gained study steps (`study:` jump), quiz jumps (`quiz:`), and locks tasks, quizzes and the mock until the path reaches them; `V60_MANUAL.settled` counts set-aside chapters as hands-on done. core.js: the bar is three roots (Cases moved into the Index). story.js: the case board points at the path; case steps past it show "PATH STEP n". guide.js: header button hidden. Tests: tests/path.js new; manual, track, story, guide updated; all Chromium suites pass. Not yet: WebKit (`npm test` on the PC); porting the guided walkthrough onto path steps.

**G1 study guide, phase 2 (2026-10-15, on `main`).** Kyle approves the track only if it works as a real study guide he could pass with. `src/js/data/g1tasks.js` lists ASE's 173 G1 tasks (A22 B7 C22 D59 E34 F22 G7); `src/js/data/g1entries.js` holds a sourced study entry per task (body, how it applies to the V60, sources, ASE-style questions). Entries are written by research subagents from the brief in the session scratchpad (copied into this file's section 3) and merged with `python3 tools/gen/g1merge.py <json>`, which validates ids, https sources, banned domains and the four options. Done 2026-10-15: all 173 tasks, 335 questions; the mock G1 draws all 55. Next: Technician (rung 2) diagnosis questions for Automatic transmission, Manual drivetrain and HVAC, more practice questions in the thin areas (Automatic transmission and HVAC have 14 each), and `npm test` on the PC (WebKit).

**Flatten the menus and rebuild progression around ASE's G1 (2026-10-15, merged to `main`).** The car → a view → a part, nothing deeper: a part page holds all of its chapters as sections, and every step opens in place with the article, the lesson, the DIY job or the troubleshooter inside it (`src/js/modules/manual.js`, `renderItem`; the chapter page is gone, `ch:` jumps land on the part page). Inner pages get a one-row header; the home keeps the dashboard, the figure, one Next card, the Now strip, the G1 readiness strip, an Index button and the red list; every other page lives on the Index page. Progression is the certification track (`src/js/modules/track.js`, data in `src/js/data/track.js` and `quiz.js`): seven G1 areas as levels with Owner and Technician rungs, readiness meters (40 % hands-on, 20 % cards, 40 % quiz), ASE-style quizzes that open hands-on first, and a timed mock G1 with a score report. XP, ranks, the skill tree (`skills.js`) and the V60 Master exam (`exam.js`) are deleted; `window.V60_PERK` now lives in track.js; the story's finale needs `V60_TRACK.passedG1()`. Tests: `tests/track.js` new; `manual.js`, `nav.js`, `story.js` updated. All suites pass in Chromium here; WebKit not run (needs Kyle's PC).

**The redesign: the car is the menu.** Shipped 2026-10-12 as the new shell (see docs/GAME_DESIGN.md, "The manual"). Home = side view with five points → views → items → chapters. `src/js/data/manual.js` holds the spine; `src/js/modules/manual.js` the engine and UI; `src/css/manual.css` and `theme.css` the look. `tests/manual.js` covers it. Next: Kyle's photos as the figures (he will take them), the Cases page in the new dress, fold Today's cards into the home. Everything below this paragraph predates the redesign and still applies.

**First real health check saved (Kyle, 2026-10-15):** P0171 stored, pending and permanent, check-engine light on, all 8 readiness monitors ready; freeze frame warm at idle (916 rpm, coolant 83 °C) with short-term trim +48.4 % and long-term +14.8 %. The Dashboard and Drive mode did not show numbers: fixed the same day (own Start gauges button; Drive mode no longer a perk and starts the gauges itself). Kyle to confirm on the car.

**Live link works on the real car (Kyle, 2026-10-14):** it connected in Bluefy and held for his drive to work after the FFF0 service fix (2026-10-13). The log from that drive was lost to a page reload, so the log is now kept in localStorage `v60-link-log` and shown under the Connect buttons. Still to confirm: whether it stayed connected the whole drive, and whether Kyle saved a report (which closes The Signal). Earlier history follows.

Kyle's OBDLink CX connected in the official OBDLink app. In V60 Garage (Bluefy, Live link) it connected and then dropped instantly.

Commit `16f762e` (2026-10-11) shipped a fix:
- `BleTransport` in `src/link-legacy.html` keeps the device, and a drop during connecting no longer ends the attempt.
- `connect()` retries once through `transport.reopen()`, without reopening the picker. The status shows "Link dropped. Reconnecting...".
- Every step is logged to the "Adapter log" under the Connect buttons on Live link: picked, GATT connected, notifications on, dropped, retrying.
- Errors are mapped to plain advice:
  - pairing or encryption: re-plug, connect within 5 minutes, PIN 123456
  - NetworkError: close the OBDLink app, which can hold the adapter
  - NotAllowedError: turn on Bluetooth for Bluefy in iPhone Settings
- `tests/ble.js` mocks Web Bluetooth. A first link that drops gets retried and connects; a link that always drops shows the advice.

Most likely real cause: the OBDLink app was still holding the adapter. It only talks to one app at a time.

**Found 2026-10-13, from Kyle's adapter log.** Bluefy lists the CX's services with upper-case UUIDs and includes its FEF5 firmware-update (SUOTA) service, whose characteristics notify and write but never answer. The old `attach()` preferred "fff0" with a case-sensitive test, so it fell through to the first service with notify+write: FEF5 (`5F78DF94…`). ATZ timed out, later writes failed with an empty error, and `close()` logged a "drop" that was really our own disconnect. Fix: UUIDs normalised to lower case and short form, a list of known serial services (FFF0/FFF1/FFF2 first), housekeeping services never picked, every service and characteristic logged. `tests/ble.js` now mocks the decoy service with upper-case UUIDs. Still to confirm on the real car.

Update 2026-10-12: Kyle reports it still drops with the OBDLink app closed and a new adapter. Added (commit after `a9c4b12`): the retry now sends `ATWS` (warm start) instead of `ATZ`, in case the full reset drops the BLE link; a pending command is failed the moment the link drops (no 6 s wait); the log names the last command sent before each drop. `tests/ble.js` covers a drop after `ATZ`. Still unconfirmed on the real car. The next step is unchanged: get the Adapter conversation log.

**State of the app** (all on `main`, all test suites passing):
- **Story ("The As-Is File") is the only place to play.** Training (the old Academy) opens from a case step's Lesson button.
- **Guided mode** (`guide.js`): a full-screen walkthrough at first, then guidance fades per area. Rules are in GAME_DESIGN.md under "Guided mode".
- **Scanner** (`scan.js`): every photo is read on the device (Tesseract.js 5.1.1). Personal details are blacked out before storage or sync, and receipts, door labels and papers are decoded. On receipts, the shop's own details stay visible.
- **Sync**: works through the private repo `bmcdoorz94/v60-garage-data`. A Sync chip in the header opens the setup. The token expires Dec 10 2026, and an iPhone reminder is set for Dec 3.
- **Kyle uses Bluefy only.** Claude-powered features (`api.sample()`) work only inside the Claude artifact, not in Bluefy.
- **Trailer**: a 50-second 3D teaser built with Three.js 0.160.0 from jsDelivr, using bloom and a live 120 bpm Web Audio score. It's a Claude artifact (`LAGywEDVRqFdoNvh4vDcp7`) and **not in this repo**. Only Claude can republish it.

**Update 2026-10-11 evening.** Kyle reports the link still drops right after connecting (new adapter, OBDLink app closed). Added: Scan the label button (Bulletins), DIY cards for the cabin air filter and front turn signal bulb (sources named on the cards), wipers and window tint on Upgrades, clearer Story and Training wording. A block of text Kyle pasted that claimed Gemini had done auto-start trips, the door-pillar step and a cabin filter card was not in the repo and was not applied.

**Documents intake (2026-10-14):** `src/js/modules/docs.js`, tab `docs` (hidden, revealed with glove by The Belt; manual step `docs: 1` in Glovebox Service). pdf.js 3.11.174 legacy from jsDelivr (cached by the service worker with Tesseract). `V60_SCAN` gained `ocrText(canvas)`, `scrub(text)`, `classify`, `parse`, `titles`, and kinds recall/warranty/title/history/manual. Receipts hand off to `window.V60_GLOVE.pendReceipt`. Kyle reports Bluefy: downloads and print do nothing, share sheet passes only text: `window.V60_FILE.save` (ui.js) is the one way out for files.

## 2. Immediate Next Steps
- (2026-11-28) **Redesign, next:** 1. Kyle looks at the `redesign` branch on his phone. 2. Merge `redesign` into `main` (pull with rebase first; the GitHub Action commits build output), push, and republish the Claude artifact. 3. The bridge session adds `kind: "search"` to `/drives/ask`; until then search's Ask Claude shows the question to copy. 4. Check Home's Link row with the real adapter and inside the iPhone app. 5. Decide: "Know your car" page (merge into The car or retire), where the Home drawing sits (now under Coming due), whether the G1 shelf keeps its readiness meters. 6. Not built: the service log as a timeline; four-part wording on Home's status rows (the findings do not carry those parts).
- (2026-11-27) The iPhone app has not uploaded any drive yet (summary.json shows 0): check the upload path in the PC/iPhone session before relying on the odometer estimate.
- (2026-11-27) Open for this car: front rotor size, 12 V battery registration, support battery, whether the water pump runs off the timing belt, engine cover fit by VIN, tire size (placard). Open recalls by VIN (Kyle hasn't checked).
- (2026-11-27) Later: show Claude's weekly picks (reco) as a mark on matching Plan & shop items.
1. Run `npm test` on the PC (WebKit). Then Technician questions and more practice questions in the thin areas (see section 1), each sourced under the brief in section 3 and merged with `tools/gen/g1merge.py`.
2. Grow the quiz bank where it is thin (Automatic transmission 3, Manual drivetrain 2, HVAC 2; the mock draws 42 of 55) and add Technician (rung 2) questions for Automatic transmission, Manual drivetrain and HVAC. Every question needs a source.
3. Consider a climate-system part in the Cabin view so Heating & A/C has hands-on steps of its own.
0. **Redesign follow-ups (2026-10-13).** Done so far: the manual shell, the Cases page in the manual's dress, the home's Now strip counting today's notes, item glossaries trimmed to eight. Next, in order:
   1. When Kyle sends the five photos (side-on, engine bay, driver's seat, front wheel, rear), check them in the app as the figures ("Your photo" in each view) and that the scanner blacked out the VIN on anything with a label in frame.
   2. Retire the Today tab: move "welcome back", "protect your progress" and the garage map somewhere sensible (the Now strip or Cases), then drop the panel. `today.js` still renders module cards; the home only counts them.
   3. Better wheel and underside figures (`FIG` in `src/js/modules/manual.js`), or rely on photos.
   4. Desktop: figure and sheet side by side above 1000 px.

1. **Confirm the connection fix with Kyle at the car.**
   1. Close the OBDLink app fully, re-plug the adapter, start the engine, then reload the app in Bluefy.
   2. Open Live link, then Connect adapter, then pick OBDLink CX.
   3. If it still drops, ask Kyle to open "Adapter conversation", tap "Copy log", and paste the log. The log shows where it breaks:
      - no "notifications on": pairing failed
      - drops right after "notifications on": iOS pairing, or another app holding the adapter
      - drops after `ATZ`: the reset command
   4. If the drop follows `ATZ`, try `ATWS` (warm start) in `initElm()` in `src/link-legacy.html`, then run `python3 tools/gen/mklive.py`. This is untested; there is no source saying ATZ drops BLE on the CX.
2. **First real-car test, once connected.** Check that:
   - the health check runs and saves to the Garage; this is the real scan that The Signal and Baseline need
   - Decode chips appear for every supported PID; five decodes close The Signal
   - the live recording rate and the 0–60 sample rate are usable
   - clearing codes is refused while the engine runs
3. **Record what fixed pairing.** Ask Kyle what made the OBDLink app finally connect, then add it to the "Before you connect" list in `src/link-legacy.html`.
4. **Feature audit gaps** (checked 2026-10-11).

   Partly built:
   - Flashcards: 86 sourced facts; the plan was about 150. Add a daily 2-minute drill.
   - DIY cards missing: cabin filter, engine air filter, PY24W turn-signal bulb, tire rotation.
   - Systems articles have no interactive diagrams.
   - Glossary terms are not linked to the engine bay map.
   - No Volvo-specific code list. Add only codes with a public source.
   - Trips don't auto-start on connect.
   - Total cost of ownership has no forecast.
   - Owner complaints are a static article only; the NHTSA complaints API is not used.
   - The Austin shops article has no quote script.

   Not built: Mode 06 explained, resale tracker, parts encyclopedia (sourced only). "Explain it to a friend" and the mentor chat need an AI in Bluefy.
5. **Scanner follow-ups:**
   - Add a Paper Trail step, "Scan the door-pillar label", that closes the build-month step.
   - Test on a real iPhone: first-use download time and reading speed.
6. **Guided mode:** tune the thresholds (4 points for assisted, 10 for on your own) after Kyle uses it.
7. **Kyle's feedback pending** on the 3D trailer (sound mix, phone smoothness, drop lines) and on guided mode.
8. **After any change:** build, run the tests (`npm test` where `npm install` is done: both Chromium and iPhone WebKit), check `tests/shots/` (the `-iphone.png` shots first), and update ROADMAP.md, GAME_DESIGN.md and this file. Push small commits so the `handoff` branch stays current.

## 3. Pending Logic & Blockers
- (2026-11-28) **Redesign, pending:** Link's heading still reads "Live link" and the generated live.js still declares `xp` and `today` hooks and calls `api.updateHud()` (a no-op); those files belong to the Link session. The header's Health gauge and pulse strip are hidden by CSS, not removed, so a save error on an inner page would not show. Ask Claude inside the Claude artifact (`api.sample()`) is untested. Wide desktop layout was not re-checked by eye after the header change. Rule for new pages: a place in `TREE`, parent = its branch page, first `h2` = its tree name (`tests/nav.js`). Rule for removing a module: keep it registered with a pass-through `clean()`.
- **G1 entry rules (the research brief).** Every body line traces to a page fetched in that session; never from memory. Allowed: Volvo documents (2016 V60 US owner's manual PDF, maintenance schedule, support pages, NHTSA-hosted bulletins), US government (nhtsa, ecfr, epa, osha), industry bodies (USTMA, TIA, SAE), parts and tool makers' own technical pages. Banned: forums, Reddit, YouTube, Wikipedia, study-guide sites, repair-shop marketing (list in `g1merge.py`). Volvo wins over generic sources for this car. Unsourceable task: short body ending "No sourced procedure found yet." Output: JSON array of `{id, body[3-6 lines], car|null, src[[title,url]], qs[{q, o[4], a, why, src}]}`, two ASE-style questions per task. Run at most three research agents at once: eight at once used up a session.
- **OBDLink CX facts.** Source: OBDLink's "OBDLink CX adapter notes" support article.
  - BLE UART service FFF0: notify on FFF1, write on FFF2.
  - Bonding only works in the first 5 minutes after power-on. PIN 123456.
  - Always encrypted.
  - No queued writes; chunk writes to the MTU (Live link uses 20-byte chunks).
  - The CX has three LEDs: PWR, OBD, BLE.
- **Connection flow.** `connect()` runs `open()`, then `initElm()`.
  - `initElm()` sends `ATZ ATE0 ATL0 ATS1 ATH1 ATCAF1 ATAT1 ATSP0`, then `0100` with a 12 s timeout, then `ATDPN`, then reads the supported PIDs.
  - `transport.connecting` suppresses `onclose` while connecting, and `transport.dropped` records a drop.
  - It retries once. A second drop shows the NetworkError advice.
- **Bluefy has no AI.** In Bluefy, reading uploads uses on-device OCR. An own-API-key option was declined for now ("don't care either way").
- **Redaction must happen before storage.** Photos go to IndexedDB, then to the sync repo. `scan.js` redacts first. Never store the original.
- **Gate logic** (`story.js`):
  - Act 1 is open from the start. Later acts need the previous act closed. Within an act, a case opens once the previous one has started.
  - `revealedSet()` is the union of: Today, Story, the `reveals` of every available case, `ACT_REWARD`, and everything once the finale is reached or "Show everything" is on.
  - Jumps to hidden tabs still work.
- **Real scans versus simulated scans.** The Signal and Baseline need a real scan. `scans(api, true)` ignores `lastScan` when it matches a simulated scan's date.
- **Unconfirmed data** (keep it labeled unconfirmed in the UI):
  - Polestar availability and price in 2026
  - 4G modem (SMB 00-035)
  - live tire prices
  - NHTSA position on LED bulbs
  - petrol injection pressure and turbo type
  - which TG-81SC ratio set applies
  - contents of TJ30087
  - Kyle's build month
  - Kyle's oil consumption
- **Workflow.** Gemini's returned work comes back through Claude, which applies it with `tools/apply_handoff.py`, then builds, tests and commits. Gemini's last return (the first `scan.js`) was rewritten for these problems:
  - per-word matching
  - preview outlines saved into the photo
  - a broken script URL
  - not wired to anything
- **Size constraint.** `src/js/core.js` is about 240 KB. Put new features in `src/js/modules/`, and return core.js changes as find-and-replace edits under `## Edits to apply`.
- **Generated file.** Never edit `src/js/modules/live.js` directly. Edit `src/link-legacy.html`, `tools/gen/live_extra.js`, `tools/gen/cipher.py` or `tools/gen/mklive.py`, then run `python3 tools/gen/mklive.py`.
- **Privacy.** Never put the VIN, plate or chassis number in any repo file. Test fixtures use the public example VIN `1HGBH41JXMN109186` only.
