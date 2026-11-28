/* A message on the dash (2026-11-28): Fix > What is happening? has a row for it; the page's search finds a message as
   it shows on the dash; a message opens in place with Volvo's meaning, action and page; optional systems say "if fitted";
   "It keeps coming back" opens Problem cases with the message filled in; Search lists dash messages and opens one; no
   sideways scroll on a phone. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  for (const scheme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, colorScheme: scheme });
    await ctx.addInitScript(() => { window.__V60_TEST = true; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
    const txt = (sel) => p.evaluate((s) => (document.querySelector(s) || {}).textContent || '', sel);
    const shown = () => p.evaluate(() => [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden).map(x => x.id.slice(2))[0]);

    if (scheme === 'light') {
      /* the data: every message has its text, system, severity, meaning, action and page */
      const bad = await p.evaluate(() => (window.V60_DASHMSG || []).filter(x => !x.id || !x.m || !x.sys || !['stop', 'soon', 'info'].includes(x.sev) || !x.means || !x.todo || !(x.pg > 0)).map(x => x.id || x.m));
      const n = await p.evaluate(() => (window.V60_DASHMSG || []).length);
      ok(n >= 40 && bad.length === 0, n + ' messages, each complete ' + JSON.stringify(bad));

      /* a way in from Fix: the row in "What is happening?", right after "A warning light" */
      await p.evaluate(() => V60.jump('tab:fix')); await p.waitForTimeout(150);
      const rows = await p.evaluate(() => [...document.querySelectorAll('#mnBr-fix .tr-fold[data-g="What is happening?"] .tr-rows > .tr-now > summary .t, #mnBr-fix .tr-fold[data-g="What is happening?"] .tr-rows > button.tr-row .t')].map(e => e.textContent));
      const wl = await p.evaluate(() => { const f = document.querySelector('#mnBr-fix .tr-fold[data-g="What is happening?"] .tr-rows'); const kids = [...f.children].filter(e => e.matches('details.tr-now, button.tr-row')); const i = kids.findIndex(e => /A warning light/.test(e.textContent)); return kids[i + 1] ? kids[i + 1].getAttribute('data-jump') : null; });
      ok(wl === 'tab:dashmsg', 'Fix lists "A message on the dash" right after "A warning light" (' + rows.join(' | ') + ')');
      await p.click('#mnBr-fix [data-jump="tab:dashmsg"]'); await p.waitForTimeout(200);
      ok(await shown() === 'dashmsg' && (await txt('#p-dashmsg h2')).trim() === 'A message on the dash', 'the row opens the page, named as in the tree');
      ok(/Fix/.test(await txt('#crumb [data-up]')), 'its parent line is Fix (' + (await txt('#crumb [data-up]')).trim() + ')');
      ok(await p.evaluate(() => document.body.getAttribute('data-branch')) === 'fix', 'the bar lights Fix');

      /* search as you type */
      await p.fill('#dmIn', 'coolant'); await p.waitForTimeout(300);
      const hits = await p.evaluate(() => [...document.querySelectorAll('#dmRes .dm-msg .dm-m')].map(e => e.textContent));
      ok(hits.some(h => /^Coolant level low/.test(h)), '"coolant" finds Coolant level low (' + hits.join(' | ') + ')');
      ok(await p.evaluate(() => { const d = document.querySelector('#dmRes .dm-msg'); return d && d.querySelector('.pill.bad') && /Stop/.test(d.querySelector('.pill').textContent); }), 'it carries a red Stop pill');
      await p.click('#dmRes .dm-msg summary'); await p.waitForTimeout(100);
      const body = await txt('#dmRes .dm-msg[open] .dm-body');
      ok(/What it means/.test(body) && /What to do/.test(body) && /Volvo owner's manual p\. 75/.test(body), 'a tapped row opens with the meaning, the action and the page');
      ok(/expansion tank cap/.test(body) && /50\/50/.test(body), 'the coolant action is Volvo\'s (cap, 50/50 coolant)');
      await p.fill('#dmIn', 'zzqx'); await p.waitForTimeout(300);
      ok(/No message in the manual matches/.test(await txt('#dmRes')), 'no match says so');
      await p.fill('#dmIn', 'blis'); await p.waitForTimeout(300);
      const blis = await p.evaluate(() => [...document.querySelectorAll('#dmRes .dm-msg')].map(e => e.querySelector('.dm-s').textContent));
      ok(blis.length >= 3 && blis.every(s => /if fitted/.test(s)), 'the BLIS rows say "if fitted" (' + blis.join(' | ') + ')');
      await p.fill('#dmIn', ''); await p.waitForTimeout(300);

      /* the folds: stop groups first, the coolant group holds the note on Kyle's case */
      const sys = await p.evaluate(() => [...document.querySelectorAll('#dmAll > .dm-sys')].map(d => d.getAttribute('data-sys')));
      ok(sys[0] === 'Engine temperature and coolant' && sys.length >= 15, 'messages grouped by system, coolant first (' + sys.length + ' groups)');
      ok(await p.evaluate(() => [...document.querySelectorAll('#dmAll > .dm-sys')].every(d => !d.open)), 'every fold starts closed');
      const order = await p.evaluate(() => [...document.querySelectorAll('#dmAll .dm-sys')].map(d => [...d.querySelectorAll('.dm-msg > .dm-sum .pill')].map(x => x.textContent)));
      ok(order.every(o => o.join(',') === o.slice().sort((a, b) => ['Stop', 'Soon', 'Info'].indexOf(a) - ['Stop', 'Soon', 'Info'].indexOf(b)).join(',')), 'within each system, Stop first, then Soon, then Info');
      ok(await p.evaluate(() => [...document.querySelectorAll('#dmAll .dm-sys[data-sys^="BLIS"] .dm-msg')].length === 3 && /if fitted/.test(document.querySelector('#dmAll .dm-sys[data-sys^="BLIS"] > summary').textContent)), 'the BLIS fold says "if fitted"');
      await p.click('#dmAll .dm-sys[data-sys="Engine temperature and coolant"] > summary'); await p.waitForTimeout(100);
      const note = await txt('#dmAll .dm-sys[data-sys="Engine temperature and coolant"] .dm-note');
      ok(/brake harder/.test(note) && /The app's reading, not Volvo's/.test(note) && /Volvo \(pp\. 75, 337-338\)/.test(note) && /MIN and MAX/.test(note), 'the coolant fold starts with the note on braking harder, the app\'s reading labelled');
      await p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'dashmsg.png'), fullPage: true });

      /* It keeps coming back -> Problem cases, filled in */
      await p.click('#dmAll .dm-note [data-dm-case]'); await p.waitForTimeout(250);
      ok(await shown() === 'cases', 'the note\'s button opens Problem cases');
      ok(/Coolant level low/.test(await p.inputValue('#csText')) && /brake harder/.test(await p.inputValue('#csText')), 'with the message and when it shows filled in');
      ok(await p.evaluate(() => document.querySelector('#csWhen button[data-csv="Braking"]').getAttribute('aria-pressed') === 'true'), 'and Braking picked under When');
      await p.evaluate(() => V60.jump('msg:blis-service')); await p.waitForTimeout(250);
      ok(await shown() === 'dashmsg' && await p.evaluate(() => { const d = document.querySelector('#dmAll .dm-msg[data-dm="blis-service"]'); return d && d.open && d.closest('.dm-sys').open; }), 'msg:<id> opens the page with that message open');
      await p.click('#dmAll .dm-msg[data-dm="blis-service"] [data-dm-case]'); await p.waitForTimeout(250);
      ok(await shown() === 'cases' && /BLIS and CTA Service required/.test(await p.inputValue('#csText')) && /It shows when:/.test(await p.inputValue('#csText')), 'a message\'s button fills Problem cases with its text (' + (await p.inputValue('#csText')) + ')');

      /* Search lists dash messages and opens one */
      await p.evaluate(() => V60.jump('search:coolant level low')); await p.waitForTimeout(300);
      const g = await p.evaluate(() => [...document.querySelectorAll('#srBody .sr-g')].map(x => x.getAttribute('data-g')));
      ok(g.includes('msg') && /Dash messages/i.test(await txt('#srBody .sr-g[data-g="msg"]')), 'Search has a Dash messages group (' + g.join(',') + ')');
      await p.click('#srBody .sr-g[data-g="msg"] [data-jump^="msg:"]'); await p.waitForTimeout(250);
      ok(await shown() === 'dashmsg' && await p.evaluate(() => { const d = document.querySelector('#dmAll .dm-msg[open]'); return d && /Coolant level low/.test(d.textContent); }), 'a Search row opens the page with that message open');
    } else {
      await p.evaluate(() => V60.jump('msg:coolant-low')); await p.waitForTimeout(250);
      await p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'dashmsg-dark.png'), fullPage: true });
    }
    /* phone: no sideways scroll, no tiny text, taps at least 32 px */
    await p.evaluate(() => V60.jump('tab:dashmsg')); await p.waitForTimeout(150);
    await p.evaluate(() => document.querySelectorAll('#p-dashmsg details').forEach(d => { d.open = true; })); await p.waitForTimeout(100);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), scheme + ': no sideways scroll with every fold open');
    const small = await p.evaluate(() => [...document.querySelectorAll('#p-dashmsg *')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 11).map(e => e.textContent.slice(0, 30)));
    ok(small.length === 0, scheme + ': no text under 11 px ' + JSON.stringify(small.slice(0, 5)));
    const tiny = await p.evaluate(() => [...document.querySelectorAll('#p-dashmsg button, #p-dashmsg summary, #p-dashmsg input')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()).filter(r => r.height < 32).length);
    ok(tiny === 0, scheme + ': every tap target is at least 32 px tall');
    ok(errs.length === 0, scheme + ': no errors ' + JSON.stringify(errs));
    await ctx.close();
  }
  await b.close();
})();
