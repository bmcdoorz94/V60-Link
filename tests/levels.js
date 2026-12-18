/* Level 1 to 10, the owner's oil target and the three lines on a part page (Kyle, 2026-12-18). Checks: every step's link
   lands on a page, ticks and "I already know this level" move the level on and survive a reload, a how-to job marked done
   ticks its step, the oil target defaults to 5,000 miles, changes every due date and keeps Volvo's 10,000 beside it, every
   part page has its three lines, and the four bigger jobs name their sources with the warnings before the steps. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..'); const SH = path.join(ROOT, 'tests', 'shots'); require('fs').mkdirSync(SH, { recursive: true });
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.addInitScript(() => { window.__V60_TEST = true; });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => /Level 1 of 10/.test(document.getElementById('hmLevel').textContent)), 'Home names the level you are on');
  await p.click('#hmLevel button'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.getElementById('p-levels').hidden && document.querySelectorAll('#lvBody .lv').length === 10), 'the row opens a page with ten levels');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.getElementById('srBtn').getBoundingClientRect().right <= innerWidth), 'nothing runs off the side, the Search button included');
  await p.screenshot({ path: path.join(SH, 'levels-iphone.png'), fullPage: true });
  const bad = await p.evaluate(async () => {
    const out = [], ids = {};
    for (const l of V60_LEVELS) for (const s of l.steps) {
      if (ids[s.id]) out.push('twice ' + s.id); ids[s.id] = 1;
      if (s.diy && !V60_DIY.some(j => j.id === s.diy)) out.push('no job ' + s.diy);
      V60.jump('tab:levels'); V60.jump(s.go); await new Promise(r => setTimeout(r, 40));
      const v = [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden)[0];
      if (!v || v.id === 'p-levels' || v.innerText.trim().length < 80) out.push(s.id + ' ' + s.go);
    }
    return out;
  });
  ok(!bad.length, 'every step opens a real page' + (bad.length ? ': ' + bad.join(', ') : ''));
  const level = () => p.evaluate(() => { const l = V60_LEVEL.at(V60); return l && l.n; });
  await p.evaluate(() => V60.jump('tab:levels')); await p.waitForTimeout(100);
  await p.click('[data-lv="1a"]'); ok(await level() === 1 && await p.evaluate(() => /1 of 3/i.test(document.querySelector('.lv[data-n="1"] .pill').textContent)), 'a tick counts');
  await p.click('[data-lv="1a"]'); ok(await p.evaluate(() => /0 of 3/i.test(document.querySelector('.lv[data-n="1"] .pill').textContent)), 'a second tap takes it back');
  await p.click('[data-lvall="1"]'); ok(await level() === 2, '"I already know this level" moves on to the next');
  await p.click('[data-lvall="2"]');
  await p.evaluate(() => { ['j-oilcheck', 'j-fluids', 'j-tires'].forEach(j => V60_DIYUI.done(V60, j)); });
  ok(await level() === 4, 'how-to jobs marked done tick their steps');
  const oil = () => p.evaluate(() => { const r = V60_HOME.schedule(V60).filter(x => x.it.key === 'oil')[0]; return r.it.mi + ' | ' + r.line + ' | ' + r.interval; });
  await p.evaluate(() => { V60.state.odo = 91564; V60.state.odoAt = new Date().toISOString(); V60.state.log = [{ id: 'o1', item: 'oil', date: V60.todayStr(), miles: 91066, note: '' }]; V60.save(); V60.jump('tab:car'); }); await p.waitForTimeout(150);
  ok(/^5000 \| 4,502 mi left/.test(await oil()) && /Volvo says 10,000 mi/.test(await oil()), 'oil counts down from 5,000 miles, Volvo\'s 10,000 beside it (' + await oil() + ')');
  await p.evaluate(() => { document.querySelector('.rd[data-rd="oil"]').open = true; });
  await p.click('[data-oilmi="3000"]'); await p.waitForTimeout(150);
  ok(/^3000 \| 2,502 mi left/.test(await oil()) && await p.evaluate(() => document.querySelector('.rd[data-rd="oil"]').open && document.querySelector('[data-oilmi="3000"]').getAttribute('aria-pressed') === 'true' && /2,500 mi left/.test(document.querySelector('.rd[data-rd="oil"] .rd-v').textContent)), 'picking 3,000 changes the reading and the schedule');
  await p.waitForTimeout(400); await p.reload(); await p.waitForTimeout(600);
  ok(/^3000/.test(await oil()) && await level() === 4, 'the target and the level survive a reload');
  ok(await p.evaluate(() => V60_MANUAL.data.items.every(i => (V60_SHORT[i.id] || []).length === 3)), 'every part has its three lines');
  await p.evaluate(() => V60.jump('item:oil')); await p.waitForTimeout(120);
  ok(await p.evaluate(() => /Change it every 3,000 miles/.test(document.querySelector('#mnItem .lv-short').textContent)), 'the oil page uses the owner\'s miles');
  for (const id of ['j-oil', 'j-airfilter', 'j-plugs', 'j-fpads']) {
    await p.evaluate(j => V60.jump('diy:' + j), id); await p.waitForTimeout(100);
    ok(await p.evaluate(() => { const c = document.querySelector('#djCard'), n = c.querySelector('.note'), s = c.querySelector('.jsteps'); return !!(n.compareDocumentPosition(s) & 4) && c.querySelectorAll('a[href^="https://"]').length >= 1 && /not (from )?Volvo|bulletin/i.test(c.textContent); }), id + ': warnings first, sources named');
  }
  await p.screenshot({ path: path.join(SH, 'levels-job-iphone.png'), fullPage: true });
  ok(!errs.length, 'no errors' + (errs.length ? ': ' + errs.join('; ') : ''));
  await b.close();
})();
