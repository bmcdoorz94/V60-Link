/* Answers (2026-11-28): one page per question, with switches that reshape it. Checks: the four built-in answers are listed
   and have a way in (Home's link, the Index, a part page); a switch swaps the content and is remembered across a reload;
   Search lists matching answers and "Research this" saves the question as waiting when there is no PC; with a mocked PC
   the question is POSTed as {kind:"research"}, an answer that needs questions shows them, the choices go back as a deep
   request, a ready answer from the PC replaces the waiting one; and Claude's text can never become HTML or a foreign link. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const txt = (p, sel) => p.evaluate((s) => (document.querySelector(s) || {}).textContent || '', sel);
  const shown = (p) => p.evaluate(() => [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden).map(x => x.id.slice(2))[0]);

  /* 1. no PC */
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { window.__V60_TEST = true; });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
    ok(await p.evaluate(() => !!document.querySelector('#hmSearch [data-jump="ans:list"]')), 'Home has a link to your answers under the search box');
    await p.click('#hmSearch [data-jump="ans:list"]'); await p.waitForTimeout(200);
    ok(await shown(p) === 'answers', 'it opens Answers');
    const rows = await p.evaluate(() => [...document.querySelectorAll('#anBody .an-row .t')].map(e => e.textContent));
    ok(['Fluids', 'Clean the car', 'Timing belt', 'A flat tire'].every(t => rows.some(r => r.startsWith(t))), 'the four answers from your questions are listed (' + rows.join(' | ') + ')');
    ok(/Home/.test(await txt(p, '#crumb [data-up]')), 'its parent line is Home');

    /* the fluids answer: the switch reshapes it */
    await p.click('#anBody [data-an-open="a-fluids"]'); await p.waitForTimeout(150);
    let body = await txt(p, '.an-page');
    ok(/8\.7 US qt/.test(body) && !/6\.2 US qt/.test(body), 'Fluids opens on coolant: 8.7 US qt, nothing about oil');
    ok(/Owner's manual|owner's manual pp\. 337/.test(body), 'with Volvo page numbers');
    ok(/close to the sensor/.test(body) && /app's reading, not Volvo's/.test(body), 'your coolant-on-braking note is there, marked as the app\'s reading');
    await p.click('.an-page [data-an-sw="f"][data-v="oil"]'); await p.waitForTimeout(150);
    body = await txt(p, '.an-page');
    ok(/6\.2 US qt/.test(body) && /ACEA A5\/B5/.test(body) && !/8\.7 US qt/.test(body), 'Engine oil: the page swaps to oil (6.2 US qt, ACEA A5/B5)');
    ok(await p.evaluate(() => [...document.querySelectorAll('.an-page [data-an-sw="f"]')].filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.v).join() === 'oil'), 'the pressed switch shows the choice');
    await p.reload(); await p.waitForTimeout(600);
    await p.evaluate(() => V60.jump('ans:a-fluids')); await p.waitForTimeout(200);
    ok(/6\.2 US qt/.test(await txt(p, '.an-page')), 'the choice is remembered after a reload');
    await p.click('.an-page [data-jump="diy:j-oilcheck"]'); await p.waitForTimeout(200);
    ok(await shown(p) === 'diy', 'a step link opens the how-to job');

    /* cleaning: the ways table changes with where you wash */
    await p.evaluate(() => V60.jump('ans:a-clean')); await p.waitForTimeout(200);
    ok(/1 oz of No Rinse in 2 gallons/.test(await txt(p, '.an-page')) && /Your shopping list/.test(await txt(p, '.an-page')), 'Cleaning opens on No hose: the shopping list and the rinseless steps');
    await p.click('.an-page [data-an-sw="w"][data-v="bay"]'); await p.waitForTimeout(150);
    body = await txt(p, '.an-page');
    ok(/not the bay's foam brush/.test(body) && !/1 oz of No Rinse in 2 gallons/.test(body), 'Self-serve bay swaps the steps');
    await p.click('.an-page [data-an-sw="tire"][data-v="gloss"]'); await p.waitForTimeout(150);
    ok(/sparingly, and nothing solvent-based/.test(await txt(p, '.an-page')), 'Glossy tires shows BFGoodrich\'s water-based advice instead of the satin pick');
    ok(await p.evaluate(() => [...document.querySelectorAll('.an-page .an-links a')].every(a => a.target === '_blank' && /^https:\/\//.test(a.href))), 'store links open outside, https only');
    await p.click('.an-all'); await p.waitForTimeout(150);
    ok(!!(await p.$('#anBody .an-row')), '"All answers" goes back to the list');

    /* a part page lists its answers */
    await p.evaluate(() => V60_MANUAL.go('item', 'coolant')); await p.waitForTimeout(200);
    ok(await p.evaluate(() => !!document.querySelector('.mn-ans [data-jump="ans:a-fluids"]')), 'the Coolant part page links the Fluids answer');

    /* Search: answers group, and Research this with no PC */
    await p.evaluate(() => V60.jump('search:timing belt')); await p.waitForTimeout(250);
    ok(await p.evaluate(() => !!document.querySelector('#srBody .sr-g[data-g="ans"] [data-jump="ans:a-tbelt"]')), 'Search lists the Timing belt answer under Your answers');
    await p.evaluate(() => V60.jump('search:how often to rotate tires')); await p.waitForTimeout(250);
    await p.click('#srResearch'); await p.waitForTimeout(250);
    ok(await shown(p) === 'answers' && /how often to rotate tires/.test(await txt(p, '.an-page')) && /Waiting for PC/.test(await txt(p, '.an-page')), 'Research this opens a waiting page for the question');
    ok(/Saved/.test(await txt(p, '#anMsg')), 'it says the question is saved until the PC answers');
    const pend = await p.evaluate(() => V60.mod('answers').pending);
    ok(pend.length === 1 && pend[0].sent === false && /^a-\d{14}-how-often/.test(pend[0].id), 'the question is kept, not sent ' + JSON.stringify(pend.map(x => x.id)));
    await p.evaluate(() => V60.jump('tab:answers')); await p.evaluate(() => V60.jump('ans:list')); await p.waitForTimeout(150);
    ok(/Waiting for PC/.test(await txt(p, '#anBody')), 'the list shows it as waiting');
    const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(over <= 0, 'no sideways scroll (' + over + ')');
    ok(errs.length === 0, 'no page errors ' + JSON.stringify(errs));
    await ctx.close();
  }

  /* 2. with the PC answering */
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(() => { window.__V60_TEST = true; window.V60_NATIVE = Object.assign(window.V60_NATIVE || {}, { pc: 'pc.test' }); });
    const posts = []; let answers = [];
    const H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' };
    await ctx.route('https://pc.test/drives/ask', (r) => { if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: H }); posts.push(JSON.parse(r.request().postData() || '{}')); r.fulfill({ status: 200, headers: H, body: 'ok' }); });
    await ctx.route('https://pc.test/drives/summary.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: H, body: JSON.stringify({ updated: new Date().toISOString(), drives: [], totals: {}, links: {}, answers }) }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
    await p.evaluate(() => V60.jump('search:wiper blade size')); await p.waitForTimeout(250);
    await p.click('#srResearch'); await p.waitForTimeout(500);
    ok(posts.length === 1 && posts[0].kind === 'research' && posts[0].question === 'wiper blade size' && posts[0].depth === 'quick' && /^a-/.test(posts[0].id), 'Research this POSTs {kind:"research", id, question, depth} ' + JSON.stringify(posts[0] || {}));
    ok(typeof posts[0].facts === 'string' && posts[0].facts.length > 0, 'with the app\'s own matches as facts');
    const id = posts[0].id;
    ok(/Sent to Claude/.test(await txt(p, '#anMsg')), 'it says the question was sent');
    /* the PC asks two questions first */
    answers = [{ id, q: 'wiper blade size', t: 'Wiper blades that fit', status: 'questions', date: new Date().toISOString(), ask: [{ id: 'side', q: 'Which blades?', opts: [['front', 'Front pair'], ['rear', 'Rear'], ['all', 'All three']] }] }];
    await p.evaluate(() => V60_DRIVES.refresh()); await p.waitForTimeout(500);
    await p.evaluate((i) => V60.jump('ans:' + i), id); await p.waitForTimeout(200);
    ok(/Which blades\?/.test(await txt(p, '.an-page')) && /Needs your answers/.test(await txt(p, '.an-page')), 'the questions from the PC are shown');
    await p.click('.an-page [data-an-ask="side"][data-v="all"]'); await p.waitForTimeout(100);
    await p.click('.an-page [data-an-go="deep"]'); await p.waitForTimeout(500);
    const last = posts[posts.length - 1];
    ok(last.id === id && last.depth === 'deep' && last.choices && last.choices.side === 'all', 'Start researching sends the choices as a deep request ' + JSON.stringify(last));
    /* the PC's ready answer, with things that must not get through */
    answers = [{ id, q: 'wiper blade size', t: 'Wiper blades <img src=x onerror=alert(1)>', status: 'ready', date: new Date().toISOString(), short: 'Front 26 in and 18 in <b>bold</b>.',
      sec: [{ k: 'buy', t: 'What to buy', items: [{ p: 'Plain text' }, { go: ['Bad link', 'javascript:alert(1)'] }, { buy: { name: 'Blade', links: [['Shop', 'http://insecure.test/'], ['Store', 'https://store.test/blade']] } }] }],
      src: [['A source', 'https://example.test/s']] }];
    await p.evaluate(() => V60_DRIVES.refresh()); await p.waitForTimeout(500);
    await p.evaluate((i) => V60.jump('ans:' + i), id); await p.waitForTimeout(200);
    ok(/Ready/.test(await txt(p, '.an-page .mn-kick')), 'the ready answer replaces the waiting one');
    ok(await p.evaluate(() => !document.querySelector('.an-page img, .an-page b:not(:is(.an-bt b, .an-q1 b, .an-fq b))') && /<img src=x/.test(document.querySelector('.an-h').textContent)), 'Claude\'s text is shown as text, never HTML');
    ok(await p.evaluate(() => ![...document.querySelectorAll('.an-page [data-jump]')].some(x => /javascript/.test(x.getAttribute('data-jump'))) && ![...document.querySelectorAll('.an-page a')].some(a => /^http:/.test(a.getAttribute('href')))), 'unknown jumps and http links are dropped');
    ok(await p.evaluate(() => !!document.querySelector('.an-page a[href="https://store.test/blade"]')), 'an https store link is kept');
    /* a follow-up */
    await p.fill('#anFu', 'Do they fit the rear too?'); await p.click('[data-an-fu]'); await p.waitForTimeout(500);
    const fu = posts[posts.length - 1];
    ok(fu.id === id && fu.follow === true && fu.question === 'Do they fit the rear too?', 'a follow-up is sent for the same answer');
    ok(errs.length === 0, 'no page errors ' + JSON.stringify(errs));
    await ctx.close();
  }
  await b.close();
})();
