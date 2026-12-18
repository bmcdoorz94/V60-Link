/* Recorded drives (2026-11-26): the iPhone app's drives, summed up by Kyle's PC at https://<pc>/drives/summary.json, keep the
   odometer estimate current without overwriting the entered reading; Care shows a Recorded drives card (in its
   "Fuel, costs and drives" fold, moved there from Maintenance 2026-11-28); emissions
   readiness comes from the newest drive that read it. No PC address, or no answer: nothing is shown and nothing breaks. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
const H = 3600e3, now = Date.now(), at = (h) => new Date(now - h * H).toISOString();
function summary(newest) {
  return { updated: at(0.1), drives: [
    Object.assign({ id: 'd3', start: at(2), end: at(1.8), minutes: 12, miles: 6.1, mpg: 24.8, idleTrim: 15.4, cruiseTrim: 3.7, coolMax: 194, mil: false, dtcs: 0, notReady: ['Evaporative system'], url: 'https://pc.test/drives/d3' }, newest || {}),
    { id: 'd2', start: at(30), end: at(29.5), minutes: 25, miles: 14.2, mpg: 27.1, idleTrim: null, cruiseTrim: null, coolMax: null, mil: null, dtcs: null, notReady: null, url: 'https://pc.test/drives/d2' },
    { id: 'd1', start: at(24 * 20), end: at(24 * 20 - 0.5), minutes: 30, miles: 400, mpg: 30, mil: false, dtcs: 0, notReady: [], url: 'https://pc.test/drives/d1' }
  ], totals: { drives: 3, miles: 420.3, first: at(24 * 20) }, links: { all: 'https://pc.test/drives/', trends: 'https://pc.test/drives/trends', week: 'https://pc.test/drives/week' } };
}
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  /* 1. no PC address: nothing shown, no errors */
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.addInitScript(() => { window.__V60_TEST = true; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(500);
    await p.evaluate(() => V60.jump('tab:maint')); await p.waitForTimeout(150);
    ok(!(await p.$('#mtBody #drives')), 'no PC address: no Recorded drives card on Maintenance');
    await p.evaluate(() => V60.jump('tab:care')); await p.waitForTimeout(150);
    ok(!(await p.$('#mnBr-care #drives')) && await p.evaluate(() => !!document.querySelector('#mnBr-care button.tr-go[data-fold="fuel"][data-jump="tab:fuel"]')), 'no PC address: no card on Care, and its fold is a plain link to Fuel & costs');
    await p.evaluate(() => V60.jump('tab:maint')); await p.waitForTimeout(150);
    /* Volvo's schedule PDF opens blank in some iPhone browsers: links to it open the printed rows in the app */
    ok(await p.evaluate(() => /Volvo's schedule: .Timing belt tensioner & idler pulley, replace \(engines A2\/26\/40\/49: 4-cylinder only\).*150,000 miles\/240,000 kilometers or 10 years/.test(document.querySelector('#mtBody').textContent)), "Maintain quotes Volvo's timing belt row and footnote");
    await p.evaluate(() => { const a = document.createElement('a'); a.href = V60_SOURCES.ms[1]; a.target = '_blank'; a.id = 'msLink'; a.textContent = 'x'; document.querySelector('#mtBody').appendChild(a); });
    const before = ctx.pages().length; await p.click('#msLink'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => !document.querySelector('#p-vsched').hidden && /10 years, whichever comes first/.test(document.querySelector('#vs-timingbelt').textContent) && !!document.querySelector('#vsBody a[data-direct][href="' + V60_SOURCES.ms[1] + '"]')), 'a link to the schedule PDF opens the printed rows, with the PDF one tap further');
    ok(ctx.pages().length === before, 'no blank window opened');
    ok(errs.length === 0, 'no errors without a PC ' + JSON.stringify(errs));
    await ctx.close();
  }
  /* 2. inside the iPhone app with the PC answering */
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { window.__V60_TEST = true; window.V60_NATIVE = Object.assign(window.V60_NATIVE || {}, { pc: 'pc.test' }); });
  let body = summary(), hits = 0;
  await ctx.route('https://pc.test/drives/summary.json', (r) => { hits++; r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
  /* the odometer was entered 26 h ago: only d3 (2 h ago) counts */
  await p.evaluate((t) => { V60.state.odo = 91357; V60.state.odoAt = t; V60.state.log = [{ id: 'x', item: 'oil', date: '2026-10-01', miles: 90000, note: '' }]; V60.save(); V60_DRIVES.refresh(); }, at(26));
  await p.waitForTimeout(500);
  ok(hits >= 1, 'the page asked the PC for the summary');
  const oe = await p.evaluate(() => V60.odoEst());
  ok(oe.est && oe.miles === 91363 && oe.drives === 1, 'estimate = entered reading + drives after it ' + JSON.stringify(oe));
  ok(await p.evaluate(() => V60.state.odo === 91357 && document.getElementById('odo').value === '91363' && /Estimated/.test(document.getElementById('odoFrom').textContent)), 'the Odometer box shows the estimate and says so; the entered reading is kept');
  await p.evaluate(() => { window.dispatchEvent(new Event('pagehide')); });
  ok(await p.evaluate(() => V60.state.odo === 91357), 'leaving the page does not save the estimate as if it had been typed');
  ok(await p.evaluate(() => /\(estimated\)/.test(V60.statusFor(V60.ITEMS.filter(i => i.key === 'oil')[0]).detail)), 'service miles left are marked estimated');
  ok(await p.evaluate(() => /estimated from recorded drives/.test(document.querySelector('#mnHome').textContent)), 'the home says the miles are estimated');
  await p.evaluate(() => V60.jump('fold:fuel')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector('#p-care').hidden && document.querySelector('#mnBr-care details[data-fold="fuel"]').open && !document.querySelector('#mtBody #drives')), 'the card is on Care, in the open Fuel, costs and drives fold, and no longer on Maintenance');
  const card = await p.evaluate(() => { const c = document.querySelector('#mnBr-care #drives'); return c ? c.textContent : ''; });
  ok(/RECORDED DRIVES/.test(card) && /91,363/.test(card) && /Last drive/.test(card) && /6\.1 mi/.test(card) && /24\.8 mpg estimated/.test(card), 'Care shows the card: estimate, last drive, mpg');
  ok(/This week: 20\.3 mi/.test(card) && /2 drives/.test(card), 'miles this week count only the last 7 days');
  ok(/Ready/.test(card) && /one self-test not ready \(Evaporative system\)/.test(card), 'readiness from the newest drive: one not ready passes');
  ok(await p.evaluate(() => ['https://pc.test/drives/', 'https://pc.test/drives/week', 'https://pc.test/drives/trends'].every(u => document.querySelector('#mnBr-care #drives a[href="' + u + '"][target="_blank"]'))), 'links to the PC report pages');
  await p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'drives-maint.png'), fullPage: true });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll on Care');
  /* readiness that would fail: check-engine light on */
  body = summary({ mil: true, dtcs: 2, notReady: ['Catalyst', 'Evaporative system'] });
  await p.evaluate(() => V60_DRIVES.refresh()); await p.waitForTimeout(400);
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /emissions test fails/.test(document.querySelector('#mnHome').textContent)), 'the home lists a lit check-engine light from a drive');
  await p.evaluate(() => V60.jump('tab:glove')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => { const e = document.getElementById('gbReady'); return e && !e.hidden && /Would fail/.test(e.textContent); }), 'the Glovebox shows readiness next to the inspection date');
  /* the summary is cached on the device, not in the synced state */
  ok(await p.evaluate(() => !!localStorage.getItem('v60-drives') && !JSON.stringify(V60.snapshot()).includes('pc.test')), 'cached on this device only');
  /* a reading typed after the drives drops them from the estimate */
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(150); await p.fill('#odo', '91400'); await p.dispatchEvent('#odo', 'change'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const o = V60.odoEst(); return !o.est && o.miles === 91400; }), 'a new reading restarts the count');
  /* an odometer saved before this feature (no time) is counted from now, never backwards */
  await p.evaluate(() => { delete V60.state.odoAt; V60.save(); V60.jump('fold:fuel'); }); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !!V60.state.odoAt && !V60.odoEst().est), 'an old reading with no time counts drives from now on');
  /* the PC read the car when it started (bridge/auto.js) and Claude sent a recap: Home shows both; the car's own
     odometer, newer than the typed one, becomes the base without changing the typed reading */
  const carAt = new Date(Date.now() + 60000).toISOString();
  body = summary();
  body.car = { odometer: { miles: 91500, at: carAt }, odometerListed: true, at: carAt, mil: true, dtcCount: 1, milMiles: 62, clearedMiles: 186, battery: { volts: 12.1, at: carAt, recent: [12.6, 12.1] }, codes: { stored: ['P0171'], pending: [], permanent: ['P0171'] } };
  body.claude = { text: 'Trims high at idle, near normal at cruise: points to an air leak. A lead, not a diagnosis.', at: carAt, url: 'https://pc.test/drives/x' };
  await p.evaluate(() => { V60_DRIVES.refresh(); }); await p.waitForTimeout(600); await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(200);
  const home = await p.textContent('#mnHome');
  ok(/CLAUDE'S NOTE/.test(home) && /Trims high at idle/.test(home), 'Home shows Claude\'s latest message');
  ok(await p.evaluate(() => { const d = document.querySelector('.rd[data-rd="light"]'); return /Light on/.test(d.textContent) && /P0171/.test(d.textContent) && /Driven 62 mi with it on/.test(d.textContent) && d.querySelector('.pill').textContent === 'Look into' && !/check-engine light/i.test((document.querySelector('#hmNow') || {}).textContent || '') && document.querySelector('.rd-top').getAttribute('data-state') === 'bad'; }), 'the lit light is a reading with its code and miles, said once');
  /* the readings: one number, one word, one sentence; what it means and the related jobs behind a tap */
  ok(await p.evaluate(() => { const d = document.querySelector('.rd[data-rd="mix"]'); return d.querySelector('.rd-v').textContent === '+15%' && d.querySelector('.pill').textContent === 'Watch' && /air is leaking in/.test(d.querySelector('.rd-s').textContent) && /Stopped: \+15%\. Moving: \+4%\./.test(d.textContent) && !!d.querySelector('[data-jump="shop:air"]'); }), 'fuel mix reads +15%, Watch, with the likely cause and the related jobs');
  ok(await p.evaluate(() => { const d = document.querySelector('.rd[data-rd="cool"]'); return /194/.test(d.querySelector('.rd-v').textContent) && d.querySelector('.pill').textContent === 'Normal'; }), 'engine temperature reads 194, Normal');
  ok(await p.evaluate(() => [...document.querySelectorAll('.rd')].every(d => !d.open && d.querySelector('.rd-s').textContent && d.querySelectorAll('.rd-j').length >= 2)), 'every reading starts closed, has a sentence and leads to related jobs');
  ok(await p.evaluate(() => { const b = document.querySelector('.rd[data-rd="batt"]'); return /12\.1 V/.test(b.textContent) && b.querySelector('.pill').textContent === 'Watch' && /Have the battery tested/.test(b.textContent) && /12\.6 → 12\.1/.test(b.textContent); }), 'a low battery before the start says to have it tested');
  const jumps = await p.evaluate(() => [...new Set([...document.querySelectorAll('#mnHome .rd-j')].map(b => b.getAttribute('data-jump')))]);
  for (const j of jumps) { const to = await p.evaluate(async j => { V60.jump('tab:car'); await new Promise(r => setTimeout(r, 40)); V60.jump(j); await new Promise(r => setTimeout(r, 120)); const v = [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden)[0]; return v && v.id; }, j); ok(to && to !== 'p-car', 'related job ' + j + ' opens ' + to); }
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => V60.computeHealth().score < 100), 'Health counts the light the PC read');
  await p.locator('#fromcar').scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'drives-fromcar.png') });
  ok(await p.evaluate(() => { const o = V60.odoEst(); return o.car && o.miles === 91500 && V60.state.odo === 91400; }), 'the car\'s newer reading is the base; the typed 91,400 is kept');
  ok(await p.evaluate(() => document.getElementById('odo').value === '91500' && document.getElementById('odoFrom').textContent === 'Read from the car'), 'the Odometer box updates to the car\'s reading');
  await p.evaluate(() => V60.jump('fold:fuel')); await p.waitForTimeout(150);
  ok(/Read from the car/.test(await p.textContent('#mnBr-care #drives')), 'Care says the mileage was read from the car');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll with the new section');
  /* a reading taken part-way through a drive counts only the rest of that drive; one that doesn't fit is not used */
  const mid = await p.evaluate((t) => V60_DRIVES.since(t), at(1.9));
  ok(Math.abs(mid.miles - 3) <= 0.2, 'read half-way through a 6.1 mile drive: about 3 miles added (' + mid.miles + ')');
  for (const wrong of [56800, 147358]) {
    body.car.odometer.miles = wrong; await p.evaluate(() => V60_DRIVES.refresh()); await p.waitForTimeout(400);
    ok(await p.evaluate(() => V60.odoEst().miles === 91400 && document.getElementById('odo').value === '91400' && /The car says/.test(document.querySelector('#mnBr-care #drives').textContent)), 'a car reading of ' + wrong + ' does not fit 91,400: the typed one stays and Care says so');
  }
  body.car.odometer.miles = 91500; await p.evaluate(() => V60_DRIVES.refresh()); await p.waitForTimeout(400);
  /* an old log entry against the car's newer read (Kyle's phone, 2026-12-18): the car wins, the log is left alone */
  const faults = () => p.evaluate(() => V60.computeHealth().actions.filter(a => /Active code|last V60 Link check/.test(a.text)).map(a => a.text).join('|'));
  await p.evaluate(() => { V60.state.codes = [{ id: 'old1', code: 'P0507', date: '2026-10-15', miles: 91300, status: 'active', note: '' }, { id: 'old2', code: 'P0171', date: '2026-10-15', miles: 91300, status: 'active', note: '' }]; V60.state.lastScan = { date: '2026-10-15', mil: true, codes: 2, notReady: [], monitors: 8 }; V60.save(); });
  ok(/P0171/.test(await faults()) && !/P0507/.test(await faults()) && /last V60 Link check/.test(await faults()), 'a logged code the car still reports is a fault; one it no longer reports is not (' + await faults() + ')');
  body.car = Object.assign({}, body.car, { mil: false, dtcCount: 0, codes: { stored: [], pending: [], permanent: [] } });
  await p.evaluate(() => { V60_DRIVES.refresh(); }); await p.waitForTimeout(600);
  ok((await faults()) === '', 'once the car reads clean, old log entries and an old scan are not faults (' + await faults() + ')');
  await p.evaluate(() => V60.jump('tab:car')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /None/.test(document.querySelector('.rd[data-rd="light"] .rd-v').textContent) && !/P0171|P0507/.test(document.querySelector('#mnHome').textContent.replace(/Trims high[^.]*/, ''))), 'Home does not say None and then list an old code');
  await p.evaluate(() => V60.jump('tab:diag')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => V60.state.codes.every(c => c.status === 'active') && (document.querySelector('#codeBody').textContent.match(/Not on the car when it was read on/g) || []).length === 2), 'the code log keeps both entries and says the car no longer reports them');
  /* the PC is off: the cached summary still shows, no errors */
  await ctx.unroute('https://pc.test/drives/summary.json'); await ctx.route('https://pc.test/**', (r) => r.abort());
  await p.reload(); await p.waitForTimeout(600); await p.evaluate(() => V60.jump('fold:fuel')); await p.waitForTimeout(150);
  ok(!!(await p.$('#mnBr-care #drives')), 'PC off: the last summary still shows');
  /* the PC has no drives yet (Kyle's real feed on 2026-11-27) */
  await ctx.unroute('https://pc.test/**'); body = { updated: at(0), drives: [], totals: { drives: 0, miles: 0, first: null }, links: summary().links };
  await ctx.route('https://pc.test/drives/summary.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) }));
  await p.evaluate(() => V60_DRIVES.refresh()); await p.waitForTimeout(400); await p.evaluate(() => V60.jump('fold:fuel')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => /No drives on your PC yet/.test(document.querySelector('#mnBr-care #drives').textContent) && !/This week:/.test(document.querySelector('#mnBr-care #drives').textContent)), 'no drives yet: says so plainly');
  ok(errs.length === 0, 'no errors ' + JSON.stringify(errs));
  await b.close();
})();
