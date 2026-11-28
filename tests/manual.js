/* The manual as a reference (2026-11-26): the home is the status board, every chapter and page is open from the start with no
   glow or "pick up here" markers, steps open in place (lesson, article, troubleshooter), the Go/back crumb, saved data
   survives a reload, and a photo as a view with pinned points. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.addInitScript(() => { window.__V60_TEST = true; window.__V60_NOSCAN = true; });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(700);
  const st = id => p.evaluate(id => V60_MANUAL.status(id), id);
  ok(await p.evaluate(() => V60.state && document.querySelector('#p-car') && !document.querySelector('#p-car').hidden), 'the app opens on Home');
  ok(await p.evaluate(() => !!document.querySelector('#mnHome .hm') && /ON THE CAR NOW/.test(document.querySelector('#mnHome').textContent) && /COMING DUE/.test(document.querySelector('#mnHome').textContent)), 'Home is the status board: on the car now, coming due');
  ok(await p.evaluate(() => { const c = [...document.querySelectorAll('#mnHome .hm-br')]; return c.map(x => x.getAttribute('data-jump')).join() === 'tab:care,tab:fix,tab:thecar,tab:papers' && !document.querySelector('#mnHome .hm-tile'); }), 'Home ends in the four branch cards (Care, Fix, The car, Papers), no tile grid');
  ok(await p.evaluate(() => !!document.querySelector('#mnHome #hmDraw') && !!document.querySelector('#mnHome #hmSearch') && document.querySelectorAll('#mnHome .hm-sec:first-of-type .hm-row, #mnHome .hm-sec .hm-row').length < 12 && !!document.querySelector('#mnHome .hm-sos[data-jump="tab:fix"]') && !document.querySelector('#mnHome .mn-sos')), 'Home keeps slots for the drawing and the search box, and a link to the Fix branch');
  /* the car drawing as the map (Q4): on Home under the status rows, tap an area, land on The car with its parts open in place */
  ok(await p.evaluate(() => { const d = document.querySelector('#mnHome #hmDraw'), sec = document.querySelector('#mnHome #hmDue'); return !!d.querySelector('.mn-fig svg') && d.querySelectorAll('.mn-hs[data-hs]').length === 5 && d.querySelectorAll('[data-areago]').length === 5 && !!sec && (sec.compareDocumentPosition(d) & 4) === 4 && !d.querySelector('svg text'); }), 'Home shows the side-view drawing under the status rows: five areas, no text inside the drawing');
  await p.click('#mnHome .mn-hs[data-hs="wheel"]'); await p.waitForTimeout(250);
  ok(await p.evaluate(() => { const t = document.querySelector('#p-thecar'); return !t.hidden && !!t.querySelector('#hmBrDraw .mn-fig') && t.querySelector('details.tr-area[data-area="wheel"]').open && !t.querySelector('details.tr-area[data-area="bay"]').open && t.querySelector('#hmBrDraw .mn-hs[data-hs="wheel"]').classList.contains('sel'); }), 'a tap on the drawing on Home opens The car with that area open in place; The car leads with the drawing');
  await p.click('#mnBr-thecar .mn-hs[data-hs="cabin"]'); await p.waitForTimeout(250);
  ok(await p.evaluate(() => { const t = document.querySelector('#p-thecar'); return t.querySelector('details.tr-area[data-area="cabin"]').open && !t.querySelector('details.tr-area[data-area="wheel"]').open; }), 'on The car a tap on another area opens its parts on the same page and closes the first');
  await p.click('#mnBr-thecar details.tr-area[data-area="cabin"] [data-item]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const c = document.querySelector('#crumb .cr-here'); const r = c && c.getBoundingClientRect(); return !!c && r.width >= 32 && r.height >= 32 && c.getAttribute('aria-label') === 'You are here: Cabin' && !!c.querySelector('circle.fg-here') && !c.querySelector('text') && c.getAttribute('data-up') === 'view:cabin' && /Cabin/.test(document.querySelector('#crumb .cr-up').textContent); }), 'a part page carries a small you-are-here car in its top line with its area marked, beside the parent line');
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => document.querySelector('#crumb').hidden && !document.querySelector('#crumb .cr-here')), 'Home has no top line and no small car');
  for (const t of ['care', 'fix', 'thecar', 'papers']) {
    await p.evaluate(t => V60.jump('tab:' + t), t); await p.waitForTimeout(120);
    ok(await p.evaluate(t => { const r = document.querySelectorAll('#mnBr-' + t + ' > .tr-fold'), d = document.querySelectorAll('#mnBr-' + t + ' > details.tr-fold'); return d.length >= 1 && r.length <= 5 && [...r].every(f => f.querySelector('.tr-d') && !f.querySelector('details details details')) && [...d].every(f => f.querySelectorAll('.tr-rows > .tr-row, .tr-rows > details, .tr-rows > .tr-inline').length > 1) && [...r].filter(f => f.matches('button')).every(f => f.getAttribute('data-jump')); }, t), 'the ' + t + ' branch page has at most five rows (folds, or a plain link where a fold would hold one page), each with a line about it, never three deep');
  }
  /* Care is the one place for what the car needs (2026-11-28): Home's Coming due is the top of Care's due list */
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(100);
  const homeDue = await p.evaluate(() => [...document.querySelectorAll('#hmDue .hm-row .hm-t')].map(x => x.textContent));
  await p.click('#hmDue [data-jump="fold:due"]'); await p.waitForTimeout(150);
  const careDue = await p.evaluate(() => { const f = document.querySelector('#mnBr-care details[data-fold="due"]'); return f && f.open ? [...f.querySelectorAll('.tr-inline .hm-row .hm-t')].map(x => x.textContent) : []; });
  ok(homeDue.length >= 1 && careDue.length > homeDue.length && homeDue.every((t, i) => careDue[i] === t), "Home's Coming due is the top of Care's due list, and its link opens that list on Care (" + homeDue.length + ' of ' + careDue.length + ')');
  ok(await p.evaluate(() => { const f = document.querySelector('#mnBr-care details[data-fold="due"]'); return !!f.querySelector('[data-jump="tab:maint"]') && !!f.querySelector('[data-jump="tab:vsched"]') && !!f.querySelector('[data-jump="tab:records"]') && !!f.querySelector('.tr-inline [data-jump^="shop:"]'); }), 'the due fold leads to Maintenance, Volvo\'s schedule and Log a service, and each due item to its Plan & shop item (on its part page where it has one)');
  ok(await p.evaluate(() => [...document.querySelectorAll('#mnBr-care > .tr-fold')].map(f => f.getAttribute('data-fold')).join() === 'due,shop,reco,fuel'), 'Care holds four folds: due now and soon, Plan & shop, Claude\'s suggestions, fuel, costs and drives');
  await p.evaluate(() => V60.jump('tab:fix')); await p.waitForTimeout(100);
  ok(await p.evaluate(() => { const f = document.querySelector('#mnBr-fix > details.tr-fold'); return f.open && /What is happening/.test(f.textContent) && f.querySelectorAll('[data-jump^="tree:"]').length >= 5; }), 'Fix opens with the What is happening list (the symptom guides)');
  ok(await p.evaluate(() => { const L = [...document.querySelectorAll('#mnBr-fix .tr-now, #mnBr-fix > details.tr-fold:first-of-type > .tr-rows > .tr-row')].map(x => x.querySelector('.t').textContent); return L.join('|') === 'A warning light|A message on the dash|A noise|A smell or steam|A leak|Won\'t start|A code|A recall or bulletin|Something else'; }), 'Fix lists nine things in order: warning light, a message on the dash, noise, smell, leak, wont start, a code, a recall, something else');
  ok(await p.evaluate(() => { const f = document.querySelector('#mnBr-fix .tr-now[data-now="0"]'); const r = [...f.querySelectorAll('[data-jump]')].map(b => b.getAttribute('data-jump')); return f.open && r[0] === 'kb:a-lights' && /stop for those/.test(document.querySelector('#mnBr-fix .status').textContent); }), 'red warning lights come first, with the Volvo stop note');
  ok(await p.evaluate(() => { const j = [...document.querySelectorAll('#mnBr-fix [data-jump]')].map(b => b.getAttribute('data-jump')); return ['tab:cases', 'tab:diag', 'tab:live', 'tab:bulletins', 'tab:trouble', 'tree:nostart', 'tree:cel'].every(x => j.includes(x)); }), 'every row goes to its tool: guides, Problem cases, code lookup, Link, Bulletins, all guides');
  ok(await p.evaluate(() => !document.querySelector('#mnBr-fix [data-g="Describe it or send a photo"], #mnBr-fix [data-g="Recalls and bulletins"]') && !document.querySelector('.mn-sos')), 'Fix and the Index list the symptoms once');
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(100);
  const sts = await p.evaluate(() => Object.keys(V60_MANUAL.chapters).map(id => V60_MANUAL.status(id)));
  ok(sts.every(s => s === 'open' || s === 'closed'), 'every chapter is open from the start, none new or locked ' + JSON.stringify([...new Set(sts)]));
  ok(await p.evaluate(() => ['diy', 'kb', 'fuel', 'upgrades', 'bulletins', 'academy', 'lab', 'track'].every(t => V60_GATE.visible(t))), 'every old page is visible from the start');
  ok(await p.evaluate(() => document.querySelectorAll('#rail button').length === 5 && document.querySelectorAll('#rail button.locked').length === 0), 'the bar has five roots, none locked');
  /* Know your car: the figure and the five views */
  await p.evaluate(() => V60.jump('tab:know')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => document.querySelectorAll('#mnKnow .mn-hs').length === 5 && !document.querySelector('#mnKnow .mn-hs.new, #mnKnow .mn-hs.locked, #mnKnow .mn-hs.resume')), 'Know your car shows the five views with no markers');
  /* chapter 0 is a part page; its first step opened in place with the lesson inside it */
  await p.evaluate(() => V60_MANUAL.go('ch', '0')); await p.waitForTimeout(100);
  ok(await st('0') === 'open', 'opening a chapter leaves no marker');
  ok(await p.evaluate(() => !document.querySelector('#p-item').hidden && !!document.querySelector('#mnItem #ch-0 details.mn-stepx[open] .mn-train .mission')), 'the chapter is a section on the part page and the lesson renders inside the open step');
  await p.evaluate(() => { const m = V60.CHAPTERS[0].missions.filter(x => x.id === 'm-sys')[0]; m.quiz.forEach((q, i) => { document.querySelector('#mnItem input[name="q' + i + '"][value="' + q.a + '"]').checked = true; }); });
  await p.evaluate(() => { document.querySelector('#mnItem details.quiz').open = true; });
  ok(await p.evaluate(() => !!document.querySelector('#mnItem details.quiz summary') && !/best|Passed|pass|★/.test(document.querySelector('#mnItem .mn-train').textContent)), 'Check yourself is a fold with no best score, star or pass mark');
  await p.click('#mnItem #ch-0 details.mn-stepx[open] #quizGo'); await p.waitForTimeout(250);
  ok(await p.evaluate(() => !/Passed|Need \d|\d \/ \d/.test(document.querySelector('#mnItem .mn-train').textContent)), 'checking answers shows no score or pass line');
  ok(await p.evaluate(() => { const x = V60.acad().done['m-sys']; return !!(x && x.outcome === 'good') && !document.querySelector('#mnItem details.mn-stepx[data-k="0:0"] .mn-tick, #mnItem details.mn-stepx[data-k="0:0"].done'); }), 'finishing a lesson in place saves it but shows no tick (reading and lessons carry no ticks)');
  ok(await p.evaluate(() => document.querySelector('#p-academy').hidden), 'Training stayed on the part page');
  await p.evaluate(() => { const A = V60.acad(); ['m-sys', 'm-safe', 'm-hood', 'm-five'].forEach(m => { A.done[m] = { date: V60.todayStr(), outcome: 'good' }; }); V60.save(); V60_MANUAL.bust(); __v60.go('car'); });
  await p.waitForTimeout(200);
  ok(await st('0') === 'closed', 'doing every step still closes the chapter in the saved data');
  /* no completion markers on part, view, Index or Know pages (Kyle, 2026-11-28) */
  const noMarks = sel => p.evaluate(sel => { const r = document.querySelector(sel); const t = r.textContent; return !r.querySelector('.mn-prog, .mn-segs, .mn-stamp, .mn-pill, .mn-locked, .mn-legend') && !/closed|CLOSED|NEW ·|Pick up|Pointed at|Locked|Every page|back of the book|\d+ \/ \d+|\d+ of \d+ chapters/.test(t) && !r.querySelector('.mn-hs.new, .mn-hs.locked, .mn-hs.resume, .mn-hs.closed, .mn-ix.new, .mn-ix.closed, .mn-ix.locked, .mn-chs.new, .mn-chs.closed'); }, sel);
  await p.evaluate(() => V60_MANUAL.go('ch', '0')); await p.waitForTimeout(100);
  ok(await noMarks('#mnItem'), 'a part page (chapter 0, every step done) shows no bars, counts, stamps or markers');
  ok(await p.evaluate(() => !document.querySelector('#mnItem .mn-chip.locked')), 'the glossary shows every term');
  await p.evaluate(() => V60_MANUAL.go('item', 'oil')); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.querySelector('#p-item').hidden && /Engine oil|Oil/i.test(document.querySelector('#mnItem .mn-h1').textContent)) && await noMarks('#mnItem'), 'an ordinary part page shows no markers');
  await p.evaluate(() => V60_MANUAL.go('view', 'bay')); await p.waitForTimeout(100);
  ok(await noMarks('#mnView') && await p.evaluate(() => /\d+ chapters/.test(document.querySelector('#mnView .mn-ix .st').textContent)), 'an area page lists its parts with plain counts and no markers');
  await p.evaluate(() => V60.jump('tab:index')); await p.waitForTimeout(100);
  ok(await noMarks('#mnIndex') && await p.evaluate(() => /^Index$/.test(document.querySelector('#mnIndex h2').textContent) && !document.querySelector('#mnIndex [data-ch="0"]') && [...document.querySelectorAll('#mnIndex .mn-ix .st')].some(x => /^\d+ parts$/.test(x.textContent)) && ![...document.querySelectorAll('#mnIndex .mn-ix .st')].some(x => /\d+ \/ \d+/.test(x.textContent))), 'the Index is retitled, has no chapter 0 row and no fractions');
  /* ticks only on how-to jobs and checks at the car */
  await p.evaluate(() => { for (const id of Object.keys(V60_MANUAL.chapters)) { const c = V60_MANUAL.chapters[id]; if (c.steps.some(s => s.diy) && c.steps.some(s => s.kb)) { window.__tickCh = id; break; } } V60_MANUAL.go('ch', window.__tickCh); });
  await p.waitForTimeout(120);
  ok(await p.evaluate(() => { const c = V60_MANUAL.chapters[window.__tickCh]; const ds = [...document.querySelectorAll('#mnItem #ch-' + CSS.escape(window.__tickCh) + ' details.mn-stepx')]; return ds.every((d, i) => { const s = c.steps[i]; const want = !!(s.diy || s.record || s.oil || s.scans || s.photo || s.manual); return want === !!d.querySelector('.mn-tick'); }); }), 'a chapter with both reading and a how-to job ticks only the job');
  await p.evaluate(() => __v60.go('car')); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.querySelector('#mnHome .mn-toast')), 'no announcement toast on the home');
  /* a step that leads to a workbench page keeps a Go button and the crumb leads back to the part */
  await p.evaluate(() => V60_MANUAL.go('ch', '3.1.2')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !!document.querySelector('#mnItem #ch-3\\.1\\.2 details.mn-stepx[open] [data-go="tab:my"]')), 'arriving at 3.1.2 opens its first undone step (the photo, with a Go button)');
  await p.click('#mnItem #ch-3\\.1\\.2 details.mn-stepx[open] [data-go="tab:my"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#p-my').hidden && !document.getElementById('crumb').hidden), 'Go opens My V60 with a way back');
  await p.click('#crumb [data-back]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.querySelector('#p-item').hidden && /Driver display/.test(document.querySelector('#mnItem .mn-h1').textContent)), 'the crumb leads back to the part');
  /* the article is inside the Know step */
  await p.evaluate(() => V60_MANUAL.go('ch', '3.1.1')); await p.waitForTimeout(150);
  await p.click('#mnItem #ch-3\\.1\\.1 details.mn-stepx:nth-of-type(2) summary'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !!document.querySelector('#mnItem #ch-3\\.1\\.1 details.mn-stepx:nth-of-type(2)[open] .kbart h4')), 'opening an article step shows the article in place');
  /* the troubleshooter walks in place and marks the step on an outcome */
  await p.evaluate(() => V60_MANUAL.go('ch', '1.1.4')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !!document.querySelector('#mnItem #ch-1\\.1\\.4 details.mn-stepx:nth-of-type(1)[open] .mn-tree [data-tree]')), 'the troubleshooter opens in place');
  for (let i = 0; i < 4; i++) { const b = await p.$('#mnItem #ch-1\\.1\\.4 .mn-tree [data-tree$=":n"]'); if (!b) break; await b.click(); await p.waitForTimeout(120); }
  ok(await p.evaluate(() => !!V60.mod('manual').went['1.1.4:0'] && !!document.querySelector('#mnItem #ch-1\\.1\\.4 .mn-note')), 'reaching an outcome marks the troubleshooter step done');
  /* one page per part (2026-11-28): Plan & shop is a section of the part page, after Know, Check and Service and before
     Diagnose, and the door you came through decides where the page opens */
  await p.evaluate(() => V60_MANUAL.go('item', 'oil')); await p.waitForTimeout(120);
  ok(await p.evaluate(() => [...document.querySelectorAll('#mnItem .mn-chs')].map(s => s.id).join() === 'ch-1.1.1,ch-1.1.2,ch-1.1.3,ch-shop,ch-1.1.4' && [...document.querySelectorAll('#mnItem #ch-shop details.sp-px')].map(d => d.getAttribute('data-spx')).join() === 'oil,enginecover'), 'the oil page holds its Plan & shop items as a section between Service and Diagnose');
  await p.evaluate(() => V60.jump('tab:care')); await p.waitForTimeout(80);
  await p.evaluate(() => V60_MANUAL.go('item', 'belts')); await p.waitForTimeout(250);
  ok(await p.evaluate(() => { const d = document.querySelector('#mnItem #ch-shop details.sp-px[open]'); return !!d && d.getAttribute('data-spx') === 'tbelt' && !!d.querySelector('.sp-tier') && window.scrollY > 0 && d.getBoundingClientRect().top < 300 && !document.querySelector('#mnItem details.mn-stepx:not(.sp-px)[open]'); }), 'from Care a part page opens on Plan & shop, its first item open with the four ways');
  await p.evaluate(() => V60.jump('tab:fix')); await p.waitForTimeout(80);
  await p.evaluate(() => V60_MANUAL.go('item', 'coolant')); await p.waitForTimeout(250);
  ok(await p.evaluate(() => !!document.querySelector('#mnItem #ch-1\\.2\\.3 details.mn-stepx[open] .mn-tree') && !document.querySelector('#mnItem details.sp-px[open]') && window.scrollY > 0), 'from Fix a part page opens on Diagnose, its first step open');
  await p.evaluate(() => V60.jump('tab:thecar')); await p.waitForTimeout(80);
  await p.evaluate(() => { const a = document.querySelector('#mnBr-thecar details.tr-area[data-area="bay"]'); a.open = true; }); await p.waitForTimeout(50);
  await p.click('#mnBr-thecar details.tr-area[data-area="bay"] [data-item="battery"]'); await p.waitForTimeout(250);
  ok(await p.evaluate(() => /Battery/.test(document.querySelector('#mnItem .mn-h1').textContent) && window.scrollY < 40 && !document.querySelector('#mnItem details.mn-stepx[open]') && document.querySelector('#mnItem .mn-chs').id === 'ch-1.3.1'), 'from The car a part page opens at the top, on Know');
  ok(/the car · engine bay/i.test(await p.evaluate(() => document.querySelector('#crumb [data-up]').textContent)), 'whichever door, the parent line names the area');
  /* reload: what was done survives */
  await p.reload(); await p.waitForTimeout(700);
  ok(await st('0') === 'closed' && !!(await p.evaluate(() => V60.mod('manual').went['1.1.4:0'])), 'saved closures and done steps survive a reload');
  await p.evaluate(() => { V60.state.photos = (V60.state.photos || []).concat([{ id: 'ph1', asset: 'x', url: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', local: false, date: V60.todayStr(), kind: 'bay', part: null, note: '', ai: null }]); V60.save(); V60_MANUAL.go('view', 'bay'); });
  await p.waitForTimeout(100); await p.click('#mnView [data-fm="photo"]'); await p.waitForTimeout(100);
  ok(await p.isVisible('#mnView [data-usephoto="ph1"]'), 'the bay offers the saved engine-bay photo');
  await p.click('#mnView [data-usephoto="ph1"]'); await p.waitForTimeout(150);
  const pins = await p.evaluate(() => { const v = V60.mod('manual').views.bay; return v && Object.keys(v.pins).length; });
  ok(pins === 9 && await p.evaluate(() => !!document.querySelector('#mnView .mn-fig.photo img')), 'the photo is the figure and every item got a starting point ' + pins);
  const box = await p.$('#mnView .mn-fig'); const bb = await box.boundingBox(); const pin = await p.$('#mnView .mn-hs[data-hs="oil"]'); const pb = await pin.boundingBox();
  await p.mouse.move(pb.x + pb.width / 2, pb.y + pb.height / 2); await p.mouse.down(); await p.mouse.move(bb.x + bb.width * 0.8, bb.y + bb.height * 0.8, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(100);
  const moved = await p.evaluate(() => V60.mod('manual').views.bay.pins.oil);
  ok(moved && moved[0] > 0.7 && moved[1] > 0.7, 'dragging a point saves its new place ' + JSON.stringify(moved));
  await p.click('#mnView [data-arrange]'); await p.waitForTimeout(50); await p.click('#mnView .mn-hs[data-hs="coolant"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => /Coolant/.test(document.querySelector('#mnView .mn-sheet h3').textContent)), 'after moving, tapping a point selects it again');
  ok(errs.length === 0, 'no errors ' + JSON.stringify(errs));
  await b.close();
})();
