/* Volvo's owner's manual inside the app (2026-11-28): Volvo's manual PDF opened blank on Kyle's iPhone, so every link to it
   opens the in-app page first. Checks: a manual link with #page=N (as dash messages make) lands on "Page N-2" with the
   sections on it; a link without a page opens the contents; the page offers the PDF (data-direct, so it goes straight
   through) and a visible link to copy; the contents search narrows the list and a row shows its page; the page has a way
   in (The car) and no sideways scroll in light and dark. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  for (const scheme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme });
    await ctx.addInitScript(() => { window.__V60_TEST = true; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    const popups = []; ctx.on('page', pg => popups.push(pg.url()));
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
    const txt = (sel) => p.evaluate((s) => (document.querySelector(s) || {}).textContent || '', sel);
    const shown = () => p.evaluate(() => [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden).map(x => x.id.slice(2))[0]);
    const URL = await p.evaluate(() => window.V60_SOURCES.om[1]);

    if (scheme === 'light') {
      const n = await p.evaluate(() => (window.V60_OMTOC || []).length);
      const bad = await p.evaluate(() => (window.V60_OMTOC || []).filter(x => !x[0] || /\d{2,}\s|\.{2}/.test(x[0]) || !(x[1] > 0 && x[1] < 400)));
      ok(n > 300 && bad.length === 0, n + ' contents entries, each a title and a page ' + JSON.stringify(bad.slice(0, 3)));

      /* a manual link with a page, as the dash message page makes: lands on the page, not the PDF */
      await p.evaluate((u) => { const a = document.createElement('a'); a.href = u + '#page=255'; a.target = '_blank'; a.id = 'tLink'; a.textContent = "Volvo owner's manual"; document.querySelector('#p-car').appendChild(a); V60.jump('tab:car'); }, URL);
      await p.click('#tLink'); await p.waitForTimeout(300);
      ok(await shown() === 'vmanual', 'a manual link opens the in-app manual page, not the PDF');
      ok(popups.length === 0, 'no browser tab was opened');
      ok(/Page 253/.test(await txt('#omPgT')), 'PDF page 255 is shown as printed page 253 (' + (await txt('#omPgT')) + ')');
      ok(/BLIS - messages/.test(await txt('.om-on')), 'it names the section on that page (' + (await txt('.om-on')).trim() + ')');
      const direct = await p.evaluate(() => { const a = document.querySelector('.om-open a[data-direct]'); return a && a.getAttribute('href'); });
      ok(direct === URL + '#page=255' , 'the PDF button goes straight to the PDF at that page');
      ok(await p.evaluate(() => { const i = document.getElementById('omUrl'); const r = i && i.getBoundingClientRect(); return i && r.width > 200 && i.value.length > 50; }), 'the link to copy is in a visible box');
      ok((await txt('#crumb [data-up]')).includes('The car'), 'its parent line is The car (' + (await txt('#crumb [data-up]')).trim() + ')');

      /* "p. N" in the link's words, without #page */
      await p.evaluate((u) => { const a = document.createElement('a'); a.href = u; a.id = 'tLink2'; a.textContent = 'Manual p. 337'; document.querySelector('#p-car').appendChild(a); V60.jump('tab:car'); }, URL);
      await p.click('#tLink2'); await p.waitForTimeout(300);
      ok(/Page 337/.test(await txt('#omPgT')) && /coolant/i.test(await txt('.om-on')), 'a link that says "p. 337" opens page 337 (' + (await txt('.om-on')).trim() + ')');

      /* a plain manual link opens the contents */
      await p.evaluate((u) => { const a = document.createElement('a'); a.href = u; a.id = 'tLink3'; a.textContent = "Volvo 2016 V60 US Owner's Manual (TP20238)"; document.querySelector('#p-car').appendChild(a); V60.jump('tab:car'); }, URL);
      await p.click('#tLink3'); await p.waitForTimeout(300);
      ok(await shown() === 'vmanual' && !(await p.$('#omPgT')), 'a link without a page opens the contents');

      /* the contents search */
      await p.fill('#omQ', 'wiper'); await p.waitForTimeout(150);
      const rows = await p.evaluate(() => [...document.querySelectorAll('#omList .om-row .t')].map(e => e.textContent));
      ok(rows.length > 0 && rows.length < 15 && rows.every(r => /wiper/i.test(r)), '"wiper" narrows the contents (' + rows.length + ')');
      await p.click('#omList .om-row'); await p.waitForTimeout(150);
      ok(/Page \d+/.test(await txt('#omPgT')), 'a row opens its page');

      /* the schedule's own direct link is untouched */
      const passed = await p.evaluate((u) => { const a = document.createElement('a'); a.href = u; a.setAttribute('data-direct', ''); a.id = 'tLink4'; document.body.appendChild(a); let prevented = null; a.addEventListener('click', e => { prevented = e.defaultPrevented; e.preventDefault(); }); a.click(); return prevented; }, URL);
      ok(passed === false, 'a data-direct link to the manual still goes to the PDF');

      /* a way in: The car's "Library and how it works" fold */
      await p.evaluate(() => V60.jump('tab:thecar')); await p.waitForTimeout(150);
      ok(await p.evaluate(() => !!document.querySelector('#p-thecar [data-jump="tab:vmanual"]')), 'The car lists Volvo\'s owner\'s manual');
    }
    await p.evaluate(() => V60.jump('tab:vmanual')); await p.waitForTimeout(200);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(over <= 0, scheme + ': no sideways scroll (' + over + ')');
    await p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'omanual' + (scheme === 'dark' ? '-dark' : '') + '.png'), fullPage: false });
    ok(errs.length === 0, scheme + ': no page errors ' + JSON.stringify(errs));
    await ctx.close();
  }
  await b.close();
})();
