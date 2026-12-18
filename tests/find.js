/* Hidden readings and the gauge screen (2026-12-18), against the simulated car, which answers four made-up data IDs:
   - Find asks one computer for its IDs block by block, only reads (service 22 and 01), never asks F1xx (the VIN), and puts
     the adapter back on the normal address afterwards; a text reply is kept as text only
   - it refuses with the engine off or the car moving, can be stopped, and goes on from where it was after a reload
   - Watch lists the reading that moves and not the one that stands still; a name makes it a gauge
   - the gauge screen shows the chosen gauges with alerts, and Home shows the live numbers */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..'); const SH = path.join(ROOT, 'tests', 'shots'); fs.mkdirSync(SH, { recursive: true });
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.addInitScript(() => { window.__V60_TEST = true; });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
  const open = async () => {
    await p.evaluate(() => V60.jump('tab:live')); await p.waitForTimeout(200);
    await p.evaluate(() => { document.querySelectorAll('#p-live details').forEach(d => { d.open = true; }); });
    await p.click('#lk-btnDemo');
    await p.waitForFunction(() => !document.getElementById('lk-findGo').disabled || document.getElementById('lk-findGo').hidden, null, { timeout: 20000 });
    await p.evaluate(() => { const s = __link.sim(); if (s.__seen) return; s.__seen = []; const f = s.send; s.send = function (c, t) { s.__seen.push(c); return f.call(s, c, t); }; });
  };
  ok(await p.evaluate(() => { V60.jump('tab:live'); return document.getElementById('lk-findGo').disabled && /Connect the adapter/.test(document.getElementById('lk-findSt').textContent); }), 'nothing to press before the adapter is connected');
  await open();
  const st = () => p.textContent('#lk-findSt');
  /* engine off: refused, nothing asked */
  await p.evaluate(() => __link.sim().engine(false)); await p.click('#lk-findGo');
  await p.waitForFunction(() => /Start the engine/.test(document.getElementById('lk-findSt').textContent), null, { timeout: 10000 }).catch(() => {});
  ok(/Start the engine first/.test(await st()) && await p.evaluate(() => !__link.sim().__seen.some(c => /^22/.test(c))), 'with the engine off it refuses and asks nothing (' + await st() + ')');
  await p.evaluate(() => __link.sim().engine(true));
  /* moving: refused */
  await p.waitForSelector('#lk-findGo', { state: 'visible' });
  await p.evaluate(() => { const s = __link.sim(); s.__park = s.park; s.park = () => {}; }); await p.click('#lk-findGo');
  await p.waitForFunction(() => /moving/.test(document.getElementById('lk-findSt').textContent), null, { timeout: 10000 }).catch(() => {});
  ok(/The car is moving/.test(await st()) && await p.evaluate(() => !__link.sim().__seen.some(c => /^22/.test(c))), 'with the car moving it refuses and asks nothing (' + await st() + ')');
  await p.waitForSelector('#lk-findGo', { state: 'visible' });
  await p.evaluate(() => { const s = __link.sim(); s.park = s.__park; });
  /* only the first block here: 256 IDs through the simulated adapter's own pace */
  await p.evaluate(() => { __link.find.quick = [0x40]; });
  await p.click('#lk-findGo'); await p.waitForTimeout(1500);
  ok(await p.isVisible('#lk-findStop') && !(await p.isVisible('#lk-findGo')), 'while it looks there is one button: Stop');
  await p.waitForFunction(() => /Done\./.test(document.getElementById('lk-findSt').textContent), null, { timeout: 120000 }).catch(() => {});
  ok(/Done\. Engine has 2 readings/.test(await st()), 'both engine readings found (' + await st() + ')');
  await p.waitForFunction(() => document.getElementById('lk-findStop').hidden);
  const seen = await p.evaluate(() => __link.sim().__seen);
  ok(seen.every(c => /^(22|01|AT)/.test(c)), 'it only reads ' + JSON.stringify([...new Set(seen.map(c => c.slice(0, 2)))]));
  ok(!seen.some(c => /^22F1/.test(c)), 'it never asks for the VIN block');
  ok(seen.lastIndexOf('ATSH7DF') > seen.lastIndexOf('ATSH7E0') && seen.lastIndexOf('ATCRA') > seen.lastIndexOf('ATCRA7E8'), 'the adapter is back on the normal address');
  ok(!/4001|2240/.test(await p.inputValue('#lk-log')), 'the adapter log is not flooded');
  /* watch: 4001 moves, 4002 stands still */
  await p.click('#lk-findWatch');
  await p.waitForFunction(() => document.querySelector('#lk-findMoves [data-fdname="4001"]'), null, { timeout: 60000 }).catch(() => {});
  ok(await p.evaluate(() => !!document.querySelector('#lk-findMoves [data-fdname="4001"]') && !document.querySelector('#lk-findMoves [data-fdname="4002"]')), 'Watch lists the one that moved and not the one that stood still');
  await p.click('#lk-findMoves [data-fdname="4001"]');
  await p.waitForSelector('#lk-fdName', { timeout: 15000 }).catch(() => {});
  await p.fill('#lk-fdName', 'Test <b>angle'); await p.click('[data-fdsave="4001"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /Test <b>angle/.test(document.getElementById('lk-findNamed').textContent)), 'a name is saved as plain text');
  await p.screenshot({ path: path.join(SH, 'find.png'), fullPage: false });
  /* it becomes a gauge */
  await p.check('#lk-gset [data-gpick="7E0:4001"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => document.querySelectorAll('#lk-gset [data-gpick]:checked').length === 5), 'it can be picked beside the four standard gauges');
  await p.fill('#lk-gset [data-gal="hi"][data-gk="rpm"]', '100'); await p.dispatchEvent('#lk-gset [data-gal="hi"][data-gk="rpm"]', 'change');
  await p.click('#lk-driveBtn');
  const g = await p.waitForFunction(() => { const v = id => (document.getElementById('lk-dv2-' + id) || {}).textContent; return /\d/.test(v('rpm')) && /\d/.test(v('7E0-4001')) ? { rpm: v('rpm'), hid: v('7E0-4001') } : null; }, null, { timeout: 30000 }).then(h => h.jsonValue()).catch(() => null);
  ok(g && +g.hid >= 40 && +g.hid <= 160, 'the gauge screen shows the hidden reading beside the standard ones ' + JSON.stringify(g));
  ok(await p.evaluate(() => document.getElementById('lk-dv2-rpm-t').classList.contains('hot') && /Engine speed above 100/.test(document.getElementById('lk-dvMsg').textContent) && !document.getElementById('lk-dv2-cool-t').classList.contains('hot')), 'a gauge past its alert turns red and says why; the others stay calm');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll');
  await p.screenshot({ path: path.join(SH, 'gauges.png') });
  await p.click('#lk-driveX');
  /* Home while the car is read */
  await p.click('#lk-dashGo'); await p.evaluate(() => V60.jump('tab:car'));
  await p.waitForFunction(() => /RIGHT NOW/.test((document.getElementById('rdLive') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(1500);
  ok(await p.evaluate(() => { const t = document.getElementById('rdLive').textContent; return /SIMULATED CAR/.test(t) && /Engine temperature/.test(t) && /Engine speed/.test(t); }), 'Home shows the live numbers, marked as the simulated car');
  await p.screenshot({ path: path.join(SH, 'reader-live.png') });
  /* saved: the find, the name, the gauges */
  await p.evaluate(() => V60.save && V60.save()); await p.reload(); await p.waitForTimeout(700);
  ok(await p.evaluate(() => { const d = V60.mod('live'); return d.find.mods['7E0'].done.join() === '64' && d.find.mods['7E0'].got['4001'].n === 'Test <b>angle' && d.gauges.pick.includes('7E0:4001') && d.gauges.al.rpm.hi === 100 && d.gauges.al.cool.hi === 230; }), 'what was found, the name and the gauges survive a reload');
  ok(errs.length === 0, 'no page errors ' + JSON.stringify(errs));
  await b.close();
})();
