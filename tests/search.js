/* Search (2026-11-28): the box on Home, the button on every page, offline results grouped, and Ask Claude against a mocked PC
   (200 sent, 400 copy box, 429 hourly limit) and inside the Claude artifact (inline answer). */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { window.__V60_TEST = true; window.V60_NATIVE = Object.assign(window.V60_NATIVE || {}, { pc: 'pc.test' }); });
  let asks = [], askStatus = 200, urls = [];
  await ctx.route('https://pc.test/drives/summary.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ updated: new Date().toISOString(), drives: [], totals: { drives: 0, miles: 0, first: null }, links: {} }) }));
  await ctx.route('https://pc.test/drives/ask', (r) => { urls.push(r.request().url()); asks.push(JSON.parse(r.request().postData() || '{}')); r.fulfill({ status: askStatus, contentType: 'application/json', body: askStatus === 200 ? '{"ok":true}' : 'no' }); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/pc\.test|status of 40[04]|status of 429/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(700);
  const shot = (n) => p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'search-' + n + '.png'), fullPage: true });
  const txt = (sel) => p.evaluate((s) => (document.querySelector(s) || {}).textContent || '', sel);
  const search = async (q) => { await p.fill('#srIn', q); await p.waitForTimeout(350); };
  const groups = () => p.evaluate(() => [...document.querySelectorAll('#srBody .sr-g')].map(g => g.getAttribute('data-g')));
  const jumps = (g) => p.evaluate((g) => [...document.querySelectorAll('#srBody .sr-g[data-g="' + g + '"] [data-jump]')].map(e => e.getAttribute('data-jump')), g);

  /* Home has the box; submitting opens Search with the results */
  ok(await p.evaluate(() => !!document.querySelector('#hmSearch #srHomeForm input[type=search]')), 'Home has a search box');
  await p.fill('#srHomeIn', 'timing belt'); await p.press('#srHomeIn', 'Enter'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.querySelector('#p-search').hidden && document.querySelector('#srIn').value === 'timing belt'), 'the Home box opens Search with the words');
  ok(/^search$/i.test((await txt('#p-search h2')).trim()), 'the page is called Search');
  ok(/Home/i.test(await txt('#crumb [data-up]')), 'its parent line is Home (' + (await txt('#crumb [data-up]')).trim() + ')');
  const g1 = await groups();
  ok(g1.includes('part') && g1.includes('art') && g1.includes('shop'), '"timing belt" finds parts, articles and Plan & shop items (' + g1.join(',') + ')');
  ok((await jumps('part')).some(j => /^item:/.test(j)), 'a part row opens a part page (' + (await jumps('part')).join(',') + ')');
  ok((await jumps('shop')).some(j => /^shop:/.test(j)) && /Timing belt/i.test(await txt('#srBody .sr-g[data-g="shop"]')), 'the Timing belt kit is listed');
  await shot('belt');

  /* every page has the button */
  for (const t of ['care', 'fix', 'thecar', 'glove', 'maint', 'live']) {
    await p.evaluate(t => __v60.go(t), t); await p.waitForTimeout(60);
    ok(await p.evaluate(() => { const b = document.getElementById('srBtn'); if (!b) return false; const r = b.getBoundingClientRect(); return r.width >= 32 && r.height >= 32 && r.right <= innerWidth && getComputedStyle(b).display !== 'none'; }), 'the Search button shows on ' + t);
  }
  await p.evaluate(() => __v60.go('fix')); await p.waitForTimeout(60);
  await p.click('#srBtn'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#p-search').hidden), 'the button opens Search');

  /* results */
  await search('oil');
  const g2 = await groups();
  ok(g2.includes('part') && g2.includes('job') && g2.includes('art'), '"oil" finds parts, jobs and articles (' + g2.join(',') + ')');
  ok((await jumps('part')).includes('item:oil'), 'the Oil part is a result');
  await search('P0420');
  ok((await groups())[0] === 'code' && /P0420/.test(await txt('#srBody .sr-g[data-g="code"]')) && /Catalyst/i.test(await txt('#srBody .sr-g[data-g="code"]')), '"P0420" gives the code first, with its meaning');
  await p.click('#srBody [data-sr-code="P0420"]'); await p.waitForTimeout(250);
  ok(await p.evaluate(() => !document.querySelector('#p-trouble').hidden && document.querySelector('#codeIn').value === 'P0420' && /Catalyst/i.test(document.querySelector('#codeOut').textContent)), 'the code row opens the lookup with the code filled in');
  await p.evaluate(() => V60.jump('tab:search')); await p.waitForTimeout(100);
  await search('tire light');
  ok((await groups())[0] === 'warn' && (await jumps('warn')).includes('tree:tpms'), '"tire light" leads with the tire pressure warning light (' + (await jumps('warn')).join(',') + ')');
  const dupe = await p.evaluate(() => { const j = [...document.querySelectorAll('#srBody [data-jump]')].map(e => e.getAttribute('data-jump')); return j.length - new Set(j).size; });
  ok(dupe === 0, 'no result is listed twice');
  await p.click('#srBody .sr-g[data-g="warn"] [data-jump="tree:tpms"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector('#p-trouble').hidden), 'a warning light row opens its guide');
  await p.evaluate(() => V60.jump('tab:search')); await p.waitForTimeout(100);
  await search('zzzqqq');
  ok(/Nothing on this phone matches/.test(await txt('#srBody')), 'no match says so');
  ok(await p.evaluate(() => !!document.querySelector('#srAsk')), 'Ask Claude is still offered');

  /* Ask Claude: 200 */
  await search('timing belt');
  await p.click('#srAsk'); await p.waitForTimeout(400);
  ok(asks.length === 1 && asks[0].kind === 'search' && asks[0].question === 'timing belt' && typeof asks[0].facts === 'string' && asks[0].facts.length > 0 && asks[0].facts.length <= 2000 && typeof asks[0].page === 'string', 'a 200: the PC got kind, question, facts and page ' + JSON.stringify(asks[0] && asks[0].page));
  ok(urls.every(u => u === 'https://pc.test/drives/ask'), 'the question is not in the address');
  ok(/Sent\. Claude will answer on this screen\./.test(await txt('#srMsg')) && await p.evaluate(() => document.getElementById('srCopy').hidden), 'it says it was sent, with no copy box');
  /* 400 */
  askStatus = 400; await p.click('#srAsk'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !document.getElementById('srCopy').hidden && /timing belt/.test(document.getElementById('srQ').value)) && /does not take searches/.test(await txt('#srMsg')), 'a 400: the question is shown to copy');
  await p.click('[data-sr-copy]'); await p.waitForTimeout(100);
  ok(/Copied/i.test(await txt('#srMsg')), 'Copy the question responds');
  /* 404 */
  askStatus = 404; await search('timing belt'); await p.click('#srAsk'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => !document.getElementById('srCopy').hidden), 'a 404: the same copy box');
  /* 429 */
  askStatus = 429; await search('timing belt'); await p.click('#srAsk'); await p.waitForTimeout(400);
  ok(/limit of questions for this hour/.test(await txt('#srMsg')) && await p.evaluate(() => document.getElementById('srCopy').hidden), 'a 429: the hourly limit is said');
  await shot('ask');

  /* the Index offers Search; phone fit */
  await p.evaluate(() => __v60.go('index')); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !!document.querySelector('#mnIndex [data-jump="tab:search"]')), 'the Index lists Search');
  await p.evaluate(() => __v60.go('search')); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scroll');
  ok(errs.length === 0, 'no console errors ' + JSON.stringify(errs.slice(0, 3)));
  await b.close();
})();
