/* Step by step (howto.js, 2026-11-28): Change a wheel from its part page (Tires), Before you start, steps 1-7 with
   Next, Back, arrow keys and a swipe, the outside videos (new tab, "not checked" label), Finish and Mark done recording
   the job as the card does, Escape and the crumb trail. Then every drawn job end to end, a job without drawings,
   search ("how do I change a tire", "jump start"), dark theme, reduced motion (no animation runs) and a desktop. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '..'); const SH = path.join(ROOT, 'tests', 'shots'); fs.mkdirSync(SH, { recursive: true });
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
const DRAWN = ['j-wheel', 'j-jump', 'j-wipers', 'j-bulb', 'j-cabin', 'j-fuse'];
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = async (o) => {
    const ctx = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 } }, o || {}));
    await ctx.addInitScript(() => { window.__V60_TEST = true; });
    const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.errs.push(m.text()); });
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(700);
    return p;
  };
  const shot = (p, n) => p.screenshot({ path: path.join(SH, 'howto-' + n + '.png') });
  const txt = (p, s) => p.evaluate((s) => (document.querySelector(s) || {}).textContent || '', s);
  const shown = (p) => p.evaluate(() => { const o = document.getElementById('htOv'); return !!o && !o.hidden && getComputedStyle(o).display !== 'none'; });
  const anims = (p) => p.evaluate(() => { const o = document.getElementById('htOv'); return document.getAnimations().filter(a => a.effect && a.effect.target && o.contains(a.effect.target)).length; });
  /* phone fit inside the player: text >= 11 px (drawings too, after scaling), taps >= 32 px, nothing sideways */
  const fit = (p) => p.evaluate(() => {
    const o = document.getElementById('htOv'), out = [];
    const vis = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    o.querySelectorAll('*').forEach(e => { if (e.closest('svg') || !vis(e)) return; if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) return; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 11) out.push('small text ' + e.className + ' ' + fs); });
    o.querySelectorAll('svg text').forEach(t => { const h = t.getBoundingClientRect().height; if (vis(t) && h < 11) out.push('small drawing text ' + h.toFixed(1)); });
    o.querySelectorAll('button, a[href]').forEach(e => { if (!vis(e)) return; const r = e.getBoundingClientRect(); if (r.width < 32 || r.height < 32) out.push('small tap ' + e.textContent.trim().slice(0, 20) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); });
    const scr = document.getElementById('htScr'); if (scr.scrollWidth > scr.clientWidth + 1) out.push('screen scrolls sideways ' + scr.scrollWidth + ' in ' + scr.clientWidth);
    if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways');
    return out;
  });
  const steps = (p, id) => p.evaluate((id) => V60_DIY.filter(j => j.id === id)[0].steps, id);

  /* ---------- Change a wheel from its part page ---------- */
  const p = await page();
  await p.evaluate(() => V60_MANUAL.go('item', 'tires')); await p.waitForTimeout(200);
  await p.evaluate(() => { const d = [...document.querySelectorAll('#mnItem details.mn-stepx')].find(x => /Change a wheel/.test(x.querySelector('summary').textContent)); d.querySelector('summary').click(); });
  await p.waitForTimeout(250);
  ok(await p.evaluate(() => { const b = document.querySelector('#djCard-j-wheel [data-howto="j-wheel"]'); return !!b && b.offsetParent !== null && /Step by step/.test(b.textContent); }), 'the job card on the Tires page has a Step by step button');
  const crumb0 = await txt(p, '#crumb');
  await p.click('#djCard-j-wheel [data-howto="j-wheel"]'); await p.waitForTimeout(200);
  ok(await shown(p), 'the player opens over the page');
  ok(/Change a wheel/.test(await txt(p, '#htJob')) && /Before you start/.test(await txt(p, '#htH')), 'it starts with Before you start, under the job title');
  ok(await p.evaluate(() => document.activeElement && document.activeElement.id === 'htH'), 'focus moves to the screen heading');
  ok(await p.evaluate(() => { const o = document.getElementById('htOv'); return o.getAttribute('role') === 'dialog' && o.getAttribute('aria-modal') === 'true' && !!document.querySelector('#htOv [data-ht="close"][aria-label]'); }), 'a labelled modal dialog with a labelled close button');
  ok(await p.evaluate(() => { const t = [...document.querySelectorAll('#htOv .ht-tools li')]; return t.length === 2 && t.every(li => li.querySelector('svg path, svg rect')) && /Torque wrench/.test(t[0].textContent) && /Glovebox/.test(t[0].textContent); }), 'tools are listed as drawings, each with its Glovebox status');
  ok(await p.evaluate(() => document.querySelectorAll('#htOv .ht-check li').length >= 2 && /Volvo's warnings/.test(document.getElementById('htScr').textContent) && document.querySelectorAll('#htOv .ht-sec .note').length === 2), 'a check-first list and Volvo\'s two warnings');
  ok(/LEVEL 2 · ABOUT 30 MIN/.test(await txt(p, '#htScr .ht-n')) && /pp\. 299–303/.test(await txt(p, '#htScr .ht-src')), 'level, time and the manual pages are shown');
  const vids = await p.evaluate(() => [...document.querySelectorAll('#htOv a.ht-vid')].map(a => ({ h: a.href, t: a.target, r: a.rel, x: a.textContent })));
  ok(vids.length === 2 && vids.every(v => v.t === '_blank' && /noopener/.test(v.r) && /carcarekiosk\.com\/video\/2015_Volvo_V60_T5/.test(v.h) && /Outside video · not checked against your car/.test(v.x) && /CarCareKiosk/.test(v.x) && /2015 V60 T5 2\.0 L/.test(v.x)), 'two outside videos open in a new tab, labelled "not checked" with the site and model year');
  let f = await fit(p); ok(!f.length, 'Before you start fits the phone ' + JSON.stringify(f.slice(0, 4)));
  await shot(p, 'before');
  await p.evaluate(() => { document.getElementById('htScr').scrollTop = 9999; }); await shot(p, 'before-end');

  const W = await steps(p, 'j-wheel');
  ok(W.length === 7, 'Change a wheel has 7 steps');
  for (let i = 0; i < W.length; i++) {
    await p.click('#htNext'); await p.waitForTimeout(120);
    const s = await p.evaluate(() => ({ n: document.querySelector('#htScr .ht-n').textContent, s: document.querySelector('#htScr .ht-s').textContent, svg: !!document.querySelector('#htScr .ht-draw svg'), cap: (document.querySelector('#htScr figcaption') || {}).textContent || '', focus: document.activeElement && document.activeElement.id }));
    ok(s.n === (i + 1) + ' OF 7' && s.s === W[i] && s.svg && /Schematic drawing, not Volvo's artwork/.test(s.cap) && s.focus === 'htH', 'step ' + (i + 1) + ' of 7: its drawing, caption and the job\'s own sentence');
    f = await fit(p); if (f.length) ok(false, 'step ' + (i + 1) + ' fits the phone ' + JSON.stringify(f.slice(0, 4)));
    if (i === 0 || i === 2 || i === 3 || i === 5) await shot(p, 'wheel-' + (i + 1));
  }
  ok(await anims(p) > 0, 'the drawing moves (animations run)');
  await p.click('#htBack'); await p.waitForTimeout(100);
  ok((await txt(p, '#htScr .ht-n')) === '6 OF 7', 'Back goes to the step before');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100);
  ok((await txt(p, '#htScr .ht-n')) === '7 OF 7', 'the right arrow key goes forward');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(100);
  ok((await txt(p, '#htScr .ht-n')) === '6 OF 7', 'the left arrow key goes back');
  const swipe = (dx) => p.evaluate((dx) => { const s = document.getElementById('htScr'), o = { bubbles: true, pointerType: 'touch', isPrimary: true, pointerId: 7 }; s.dispatchEvent(new PointerEvent('pointerdown', Object.assign({ clientX: 200, clientY: 300 }, o))); s.dispatchEvent(new PointerEvent('pointerup', Object.assign({ clientX: 200 + dx, clientY: 310 }, o))); }, dx);
  await swipe(-150); await p.waitForTimeout(100);
  ok((await txt(p, '#htScr .ht-n')) === '7 OF 7', 'a swipe left goes forward');
  await swipe(150); await p.waitForTimeout(100);
  ok((await txt(p, '#htScr .ht-n')) === '6 OF 7', 'a swipe right goes back');
  await swipe(-150); await p.waitForTimeout(100);
  ok(/finish/i.test(await txt(p, '#htNext')), 'the last step offers Done, finish');
  await p.click('#htNext'); await p.waitForTimeout(120);
  ok(/Finished/.test(await txt(p, '#htH')) && /Mark done/.test(await txt(p, '#htDone')), 'the finish screen offers Mark done');
  await shot(p, 'finish');
  const today = await p.evaluate(() => V60.todayStr());
  await p.click('#htDone'); await p.waitForTimeout(200);
  ok(await p.evaluate((t) => { const d = V60.mod('diy'); return d && d.done && d.done['j-wheel'] === t; }, today), 'Mark done records the job with today\'s date, as the card does');
  ok(await p.evaluate(() => /Done again/.test((document.querySelector('#djCard-j-wheel [data-djdone="j-wheel"]') || {}).textContent || '')), 'the job card under the player shows Done again');
  ok(await p.evaluate(() => !!(V60.state.rate && V60.state.rate.tread)), 'the part got its rating from the job, as before');
  ok(/Logged as done/.test(await txt(p, '#htDoneMsg')), 'the player says it was logged');
  await p.click('#htOv [data-ht="close"]'); await p.waitForTimeout(120);
  ok(!(await shown(p)), 'the × closes the player');
  ok(await p.evaluate(() => !document.querySelector('#p-item').hidden), 'the part page is still there');
  ok((await txt(p, '#crumb')) === crumb0, 'the crumb trail is unchanged');
  ok(await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-howto') === 'j-wheel'), 'focus returns to the Step by step button');
  await p.click('#djCard-j-wheel [data-howto="j-wheel"]'); await p.waitForTimeout(120);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  ok(!(await shown(p)), 'Escape closes it');
  ok(!(await p.evaluate(() => document.documentElement.classList.contains('ht-open'))), 'the page scrolls again after closing');

  /* ---------- every drawn job end to end ---------- */
  for (const id of DRAWN) {
    const S = await steps(p, id);
    await p.evaluate((id) => V60_HOWTO.open(id), id); await p.waitForTimeout(80);
    let good = true, msgs = [];
    for (let i = 0; i < S.length; i++) {
      await p.click('#htNext'); await p.waitForTimeout(60);
      const s = await p.evaluate(() => ({ n: document.querySelector('#htScr .ht-n').textContent, s: document.querySelector('#htScr .ht-s').textContent, svg: document.querySelectorAll('#htScr .ht-draw svg').length, words: [...document.querySelectorAll('#htScr .ht-draw svg text')].filter(t => !/^\d$/.test(t.textContent.trim())).length }));
      if (s.n !== (i + 1) + ' OF ' + S.length || s.s !== S[i] || s.svg !== 1 || s.words) { good = false; msgs.push(i + 1 + ':' + JSON.stringify(s)); }
      const fi = await fit(p); if (fi.length) { good = false; msgs.push(i + 1 + ':' + fi.slice(0, 2).join('; ')); }
      if (id !== 'j-wheel' && i < 2) await shot(p, id.slice(2) + '-' + (i + 1));
    }
    ok(good, id + ': ' + S.length + ' steps, one drawing each with no words, the job\'s sentences unchanged ' + msgs.slice(0, 3).join(' | '));
    ok(await p.evaluate(() => document.querySelectorAll('#htOv a.ht-vid[target="_blank"]').length === 0), id + ': (videos live on Before you start)');
    await p.keyboard.press('Escape'); await p.waitForTimeout(60);
  }
  await p.evaluate(() => V60_HOWTO.open('j-jump')); await p.waitForTimeout(80);
  ok(/p\. 259/.test(await txt(p, '#htScr')) && /ground point against Volvo's, p\. 259/.test(await txt(p, '#htOv .ht-vids')), 'jump-start: Volvo\'s p. 259 and the video\'s ground-point warning');
  await p.keyboard.press('Escape');
  await p.evaluate(() => V60_HOWTO.open('j-bulb')); await p.waitForTimeout(80);
  ok(/xenon bulbs are workshop only/.test(await txt(p, '#htOv .ht-vids')), 'headlight bulb: the xenon line under its video');
  await p.keyboard.press('Escape');
  await p.evaluate(() => V60_HOWTO.open('j-cabin')); await p.waitForTimeout(80);
  ok(/Hella/.test(await txt(p, '#htScr .ht-src')) && /2016 V60 T5 2\.0 L/.test(await txt(p, '#htOv .ht-vids')) && /^Warnings$/.test(await txt(p, '#htOv .ht-sec:nth-of-type(3) h3')), 'cabin filter: its own source label, the 2016 video, and "Warnings" (not Volvo\'s)');
  await p.keyboard.press('Escape');
  /* a job without drawings plays words only */
  await p.evaluate(() => V60_HOWTO.open('j-oilcheck')); await p.waitForTimeout(80);
  await p.click('#htNext'); await p.waitForTimeout(60);
  ok(await p.evaluate(() => !document.querySelector('#htScr svg') && document.querySelector('#htScr .ht-n').textContent === '1 OF 5' && /Park on level ground/.test(document.querySelector('#htScr .ht-s').textContent)), 'a job without drawings plays its steps as words');
  await p.keyboard.press('Escape');

  /* ---------- search finds the job, and its card has the button ---------- */
  for (const [q, id] of [['how do I change a tire', 'j-wheel'], ['change tire', 'j-wheel'], ['flat tire', 'j-wheel'], ['jump start', 'j-jump'], ['dead battery', 'j-jump']]) {
    await p.evaluate(() => V60.jump('tab:search')); await p.waitForTimeout(80);
    await p.fill('#srIn', q); await p.waitForTimeout(350);
    const js = await p.evaluate(() => [...document.querySelectorAll('#srBody .sr-g[data-g="job"] [data-jump]')].map(e => e.getAttribute('data-jump')));
    ok(js[0] === 'diy:' + id, '"' + q + '" finds ' + id + ' first (' + js.slice(0, 3).join(',') + ')');
  }
  await p.evaluate(() => V60.jump('tab:search')); await p.fill('#srIn', 'how do I change a tire'); await p.waitForTimeout(350);
  await p.click('#srBody .sr-g[data-g="job"] [data-jump="diy:j-wheel"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => { const b = document.querySelector('#p-diy:not([hidden]) #djCard [data-howto="j-wheel"]'); return !!b && b.offsetParent !== null; }), 'the job result opens the card with Step by step on it');
  await p.click('#djCard [data-howto="j-wheel"]'); await p.waitForTimeout(120);
  ok(await shown(p), 'and it opens the player from the job list too');
  await p.keyboard.press('Escape');
  ok(p.errs.length === 0, 'no console errors ' + JSON.stringify(p.errs.slice(0, 3)));
  await p.context().close();

  /* ---------- dark theme ---------- */
  const d = await page({ colorScheme: 'dark' });
  await d.evaluate(() => V60_HOWTO.open('j-wheel')); await d.waitForTimeout(150);
  await shot(d, 'before-dark');
  for (let i = 0; i < 4; i++) { await d.click('#htNext'); await d.waitForTimeout(60); }
  await shot(d, 'wheel-4-dark');
  ok(await d.evaluate(() => { const c = getComputedStyle(document.getElementById('htOv')).backgroundColor, m = c.match(/\d+/g).map(Number); return m[0] + m[1] + m[2] < 150; }), 'dark theme: the player is dark');
  await d.evaluate(() => V60_HOWTO.close());
  await d.evaluate(() => V60_HOWTO.open('j-jump')); await d.waitForTimeout(80);
  for (let i = 0; i < 5; i++) { await d.click('#htNext'); await d.waitForTimeout(60); }
  await shot(d, 'jump-5-dark');
  ok(d.errs.length === 0, 'dark: no console errors ' + JSON.stringify(d.errs.slice(0, 3)));
  await d.context().close();

  /* ---------- reduced motion: the finished step, nothing moving ---------- */
  const m = await page({ reducedMotion: 'reduce' });
  await m.evaluate(() => V60_HOWTO.open('j-wheel')); await m.waitForTimeout(100);
  let still = true;
  for (let i = 0; i < 7; i++) { await m.click('#htNext'); await m.waitForTimeout(80); if (await anims(m) !== 0) still = false; }
  ok(still, 'reduced motion: no animation runs on any step');
  await m.evaluate(() => { V60_HOWTO.close(); V60_HOWTO.open('j-wheel'); }); for (let i = 0; i < 4; i++) await m.click('#htNext');
  ok(await m.evaluate(() => { const g = document.querySelector('#htScr .a-y24'); return !!g && getComputedStyle(g).transform === 'none'; }), 'reduced motion: the jack step shows the car raised (its end state)');
  await shot(m, 'wheel-4-still');
  await m.context().close();

  /* ---------- desktop: centred at phone width ---------- */
  const k = await page({ viewport: { width: 1366, height: 900 } });
  await k.evaluate(() => V60_HOWTO.open('j-fuse')); await k.waitForTimeout(100); await k.click('#htNext'); await k.waitForTimeout(60);
  ok(await k.evaluate(() => { const r = document.querySelector('.ht-box').getBoundingClientRect(); return r.width <= 440 && Math.abs((r.left + r.right) / 2 - innerWidth / 2) < 2; }), 'desktop: the player is centred at phone width');
  await shot(k, 'desk');
  await k.context().close();
  await b.close();
})();
