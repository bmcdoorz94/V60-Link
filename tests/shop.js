/* Plan & shop (2026-11-27): the five sections with their counts, a section's grouped list, the by-need switch, an item's
   four ways (check, DIY only when sourced, shop with what to ask for, ask Claude), the plan with totals and a shop-quote
   text, Log it, the belt-squeal troubleshooter leading to the item, and Ask Claude against a mocked PC (and its fallback).
   One page per part (2026-11-28): an item with a part page opens there, in its Plan & shop section; only items with no
   part page keep their own view under Care. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { window.__V60_TEST = true; window.V60_NATIVE = Object.assign(window.V60_NATIVE || {}, { pc: 'pc.test' }); });
  let asks = [], askStatus = 200;
  await ctx.route('https://pc.test/drives/summary.json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ updated: new Date().toISOString(), drives: [], totals: { drives: 0, miles: 0, first: null }, links: {} }) }));
  await ctx.route('https://pc.test/drives/ask', (r) => { asks.push(JSON.parse(r.request().postData() || '{}')); r.fulfill({ status: askStatus, contentType: 'application/json', body: askStatus === 200 ? '{"ok":true}' : 'no' }); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/pc\.test|status of 40[4]|status of 429/.test(m.text())) errs.push(m.text()); }); /* the 404 is the test's own PC refusing a question */
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(700);
  const shot = (n) => p.screenshot({ path: path.join(ROOT, 'tests', 'shots', 'shop-' + n + '.png'), fullPage: true });
  const txt = (sel) => p.evaluate((s) => (document.querySelector(s) || {}).textContent || '', sel);
  await p.evaluate(() => { V60.state.odo = 91357; V60.save(); });

  /* Care is the one place for what the car needs (2026-11-28): its Plan & shop fold opens the catalog by section and by
     need; Maintenance no longer repeats Care's links */
  await p.evaluate(() => V60.jump('fold:shop')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => { const f = document.querySelector('#mnBr-care details[data-fold="shop"]'); return f && f.open && !!f.querySelector('[data-jump="tab:shop"]') && ['need', 'rec', 'opt'].every(g => f.querySelector('[data-jump="shopneed:' + g + '"]')) && !f.querySelector('[data-jump="tab:reco"]'); }), 'Care\'s Plan & shop fold leads to the catalog by section and to each group by need, and holds none of Claude\'s suggestions');
  ok(await p.evaluate(() => { const r = [...document.querySelectorAll('#mnBr-care details[data-fold="shop"] .tr-rows > .tr-row')].map(x => x.getAttribute('data-jump')); return r[r.length - 1] === 'tab:upgrades'; }), 'Upgrades is the last row of Plan & shop');
  const recN = await p.evaluate(() => V60_SHOP.counts(V60).rec);
  ok(await p.evaluate(n => new RegExp(n + ' items?').test(document.querySelector('#mnBr-care [data-jump="shopneed:rec"]').textContent), recN), 'the Recommended row counts the catalog\'s Recommended group (' + recN + ')');
  await p.click('#mnBr-care [data-jump="shopneed:rec"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector('#p-shop').hidden && document.querySelector('#spBody [data-sp-mode="need"]').getAttribute('aria-pressed') === 'true' && /RECOMMENDED/.test(document.querySelector('#spBody').textContent) && !/NEEDED|UPGRADES/.test(document.querySelector('#spBody').textContent)), 'a group row opens Plan & shop by need, showing that group');
  await p.click('#spBody [data-sp-filter="all"]'); await p.waitForTimeout(100);
  ok(/NEEDED/.test(await txt('#spBody')) && /UPGRADES/.test(await txt('#spBody')), 'Every group brings the other groups back');
  ok(await p.evaluate(() => !!document.querySelector('#spBody [data-jump="tab:upgrades"]')), 'the Upgrades group leads to the ranked Upgrades page');
  await p.click('#spBody [data-sp-mode="section"]'); await p.waitForTimeout(100);
  await p.evaluate(() => V60.jump('tab:maint')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#mtBody [data-jump="tab:shop"]') && !document.querySelector('#mtBody .mn-chips') && !!document.querySelector('#p-maint .mn-alsofoot [data-jump="tab:shop"]')), 'Maintenance drops its own Plan & shop button and More chips; its More in Care strip still leads there');
  await p.evaluate(() => V60.jump('tab:shop')); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.querySelectorAll('#spBody .sp-secrow').length === 5), 'the five sections of the car are listed');
  ok(await p.evaluate(() => ['Needed', 'Recommended', 'If needed', 'Upgrade'].every(t => document.querySelector('#spBody .sp-tot').textContent.includes(t))), 'totals for each group');
  await shot('menu');
  ok(await p.evaluate(() => V60_SHOP_DATA.items.every(i => i.tiers && i.tiers.check && i.tiers.diy && (i.tiers.shop || i.up))), 'every item has hand-written check, DIY and shop steps');
  ok(await p.evaluate(() => V60_SHOP_DATA.items.every(i => ['check', 'diy', 'shop'].every(k => !i.tiers[k] || !i.tiers[k].src || (typeof i.tiers[k].src[0] === 'string' ? [i.tiers[k].src] : i.tiers[k].src).every(x => /^https:\/\//.test(x[1]))))), 'every cited source is a link');

  /* a section */
  await p.click('#spBody [data-sp-sec="bay"]'); await p.waitForTimeout(150);
  const bay = await txt('#spBody');
  ok(/NEEDED/.test(bay) && /Accessory belt kit/.test(bay) && /Timing belt kit/.test(bay), 'Engine bay lists the timing and accessory belt kits as needed (10 years, no record)');
  ok(/RECOMMENDED/.test(bay) && /UPGRADES/.test(bay) && /Polestar/.test(bay), 'and recommended items and upgrades');
  ok(/\$736–986 shop \(belt alone/.test(bay) && /\$488–639 shop/.test(bay), 'prices only where a source gives one');
  await p.click('#spBody [data-sp-filter="up"]'); await p.waitForTimeout(100);
  ok(!/NEEDED/.test(await txt('#spBody')) && /UPGRADES/.test(await txt('#spBody')), 'the Upgrades filter shows only upgrades');
  await p.click('#spBody [data-sp-filter="all"]'); await p.waitForTimeout(100);
  await shot('bay');

  /* an item: four ways, on its part page (one page per part, 2026-11-28) */
  await p.click('#spBody [data-sp-item="abelt"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#p-item').hidden && /Belts/.test(document.querySelector('#mnItem .mn-h1').textContent) && !!document.querySelector('#mnItem #ch-shop details.sp-px[data-spx="abelt"][open]') && document.querySelector('#p-shop').hidden), 'an item opens on its part page (Belts & timing), in its Plan & shop section, open');
  ok(/the car · engine bay/i.test(await txt('#crumb [data-up]')), 'the parent line names the area (' + await txt('#crumb [data-up]') + ')');
  ok(await p.evaluate(() => [...document.querySelectorAll('#mnItem #ch-shop details.sp-px')].map(d => d.getAttribute('data-spx')).join() === 'tbelt,abelt'), 'the part page lists both belt items from the catalog');
  const it = await txt('#mnItem #ch-shop');
  ok(/FOUR WAYS/.test(it) && /Check it yourself/.test(it) && /Do it yourself/.test(it) && /Have a shop do it/.test(it) && /Ask Claude/.test(it), 'the item shows the four ways');
  ok(/page 16/.test(it) && /10 years/.test(it), "it quotes Volvo's schedule row and footnote");
  ok(/No Volvo owner procedure for this engine/.test(it) && /VIDA/.test(it), 'DIY says plainly that no procedure is sourced');
  ok(/Ask for: .Accessory drive belt, belt tensioner & idler pulley, replace/.test(it), 'the shop step says exactly what to ask for');
  ok(await p.evaluate(() => !!document.querySelector('#mnItem #ch-shop a[href*="gatestechzone"]')), 'the check cites Gates');
  ok(await p.evaluate(() => !document.querySelector('#mnItem [data-sp-addas="abelt:diy"]')), 'no DIY option without a sourced procedure');
  ok(await p.evaluate(() => document.querySelectorAll('#mnItem .sp-q').length === 1 && !!document.getElementById('mnSpQ')), 'only the open item draws its four ways');
  await shot('item');
  /* the timing belt row opens in place, and the belt item closes */
  await p.click('#mnItem details.sp-px[data-spx="tbelt"] > summary'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !!document.querySelector('#mnItem details.sp-px[data-spx="tbelt"][open] .sp-tier') && !document.querySelector('#mnItem details.sp-px[data-spx="abelt"][open]') && /\$736–986/.test(document.querySelector('#mnItem details.sp-px[data-spx="tbelt"]').textContent)), 'another item opens in place with its own price and source');
  await p.evaluate(() => V60.jump('shop:tpms')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => /Pressure monitor/.test(document.querySelector('#mnItem .mn-h1').textContent)) && /Calibrate tire pressure/.test(await txt('#mnItem #ch-shop')) && /12–15 minutes/.test(await txt('#mnItem #ch-shop')) && await p.evaluate(() => document.querySelectorAll('#mnItem details.sp-px[open] .sp-steps li').length >= 7), "shop:tpms lands on the pressure monitor's part page, with Volvo's calibration steps");
  await shot('tpms');
  /* an item with no part page keeps its own view under Care */
  await p.evaluate(() => V60.jump('shop:carplay')); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#p-shop').hidden && /FOUR WAYS/.test(document.querySelector('#spBody').textContent) && !!document.querySelector('#spBody h3.sp-h')) && /^\W*care$/i.test((await txt('#crumb [data-up]')).trim()), 'an item with no part page (CarPlay) keeps its own view in Plan & shop, under Care');
  ok(await p.evaluate(() => V60_SHOP_DATA.items.filter(i => !V60_SHOP.partOf(i.id)).map(i => i.id).join() === 'carplay,dashcam,modem'), 'only the whole-car upgrades have no part page');
  ok(await p.evaluate(() => V60_SHOP_DATA.items.filter(i => V60_SHOP.partOf(i.id)).every(i => V60_SHOP.ids(V60, i.part).includes(i.id))), 'every other catalog item sits on its part page');
  await p.evaluate(() => V60.jump('shop:abelt')); await p.waitForTimeout(150);
  await p.click('#mnItem [data-sp-addas="abelt:shop"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => V60.mod('shop').plan.abelt === 'shop' && !!document.querySelector('#mnItem details.sp-px[data-spx="abelt"][open]') && /IN YOUR PLAN/.test(document.querySelector('#mnItem details.sp-px[data-spx="abelt"] .kind').textContent) && /In your plan as a shop job/.test(document.querySelector('#mnItem #ch-shop').textContent)), 'adding it to the plan from the part page saves it and keeps the item open');
  /* Ask Claude: sent to the PC, then the fallback when the PC refuses */
  await p.click('#mnItem [data-sp-ask="abelt"]'); await p.waitForTimeout(300);
  ok(asks.length === 1 && asks[0].kind === 'item' && /Accessory belt/.test(asks[0].item) && /B4204T11/.test(asks[0].question), 'Ask Claude sends the item and the car to the PC');
  ok(/Sent/.test(await txt('#mnSpAskMsg')), 'and says it was sent');
  askStatus = 404; await p.click('#mnItem [data-sp-ask="abelt"]'); await p.waitForTimeout(300);
  ok(/Copy the question/.test(await txt('#mnSpAskMsg')), 'a PC that refuses gets the copy fallback');
  askStatus = 429; await p.click('#mnItem [data-sp-ask="abelt"]'); await p.waitForTimeout(300);
  ok(/limit of questions for this hour/.test(await txt('#mnSpAskMsg')), "the PC's hourly limit gets its own message");
  await p.evaluate(() => V60.jump('tab:shop')); await p.waitForTimeout(100);

  /* add a DIY item from the list, and a shop item */
  await p.click('#spBody [data-sp-add="cabinf"]'); await p.waitForTimeout(100);
  await p.click('#spBody [data-sp-add="tbelt"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => { const pl = V60.mod('shop').plan; return pl.cabinf === 'diy' && pl.tbelt === 'shop' && pl.abelt === 'shop'; }), '+ Add picks DIY where there is a step-by-step, shop otherwise');
  ok(/Your plan/.test(await txt('#spBody .sp-planbar')) && /\$1,234–1,655 priced/.test(await txt('#spBody .sp-planbar')), 'the plan bar totals what is priced ' + await txt('#spBody .sp-planbar'));

  /* by need */
  await p.click('#spBody [data-sp-mode="need"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.querySelectorAll('#spBody .sp-sec').length > 10 && /Wheels & brakes/.test(document.querySelector('#spBody').textContent)), 'By need lists the whole car with each item\'s section');
  await shot('need');
  await p.click('#spBody [data-sp-sec="wheel"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !/Accessory belt/.test(document.querySelector('#spBody').textContent) && /tire monitor/.test(document.querySelector('#spBody').textContent)), 'a section chip narrows it');

  /* the plan */
  await p.click('#spBody .sp-planbar'); await p.waitForTimeout(150);
  const pl = await txt('#plBody');
  ok(/SHOP VISIT/.test(pl) && /DO IT YOURSELF/.test(pl) && /Cabin air filter/.test(pl), 'the plan splits shop and DIY jobs');
  ok(await p.evaluate(() => /Please quote/.test(document.getElementById('plQuote').value) && /Timing belt tensioner & idler pulley, replace/.test(document.getElementById('plQuote').value) && !/Cabin/.test(document.getElementById('plQuote').value)), 'the shop-quote text lists only the shop jobs, in Volvo\'s words');
  await shot('plan');
  await p.click('#plBody [data-sp-addas="cabinf:shop"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => V60.mod('shop').plan.cabinf === 'shop'), 'a job can switch from DIY to shop');
  askStatus = 200; await p.click('#plBody [data-sp-askplan]'); await p.waitForTimeout(300);
  ok(asks.some(a => a.kind === 'plan' && a.items.length === 3), 'Ask Claude to check this plan sends every job');
  await p.click('#plBody [data-sp-log="cabin"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#p-maint').hidden && !!document.querySelector('#p-maint #logItem') && document.getElementById('logItem').value === 'cabin'), 'Log it done opens the service log on that item');

  /* the belt squeal troubleshooter leads to the item */
  await p.evaluate(() => V60.jump('tree:belt')); await p.waitForTimeout(150);
  await p.click('#trBox [data-ans="n"]'); await p.waitForTimeout(80); await p.click('#trBox [data-ans="y"]'); await p.waitForTimeout(80);
  ok(/too little belt tension/.test(await txt('#trBox')) && /Gates/.test(await txt('#trBox')), 'a squeal at start-up points to belt tension, citing Gates');
  await p.click('#trBox [data-jump="shop:abelt"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => !document.querySelector('#p-item').hidden && !!document.querySelector('#mnItem details.sp-px[data-spx="abelt"][open]') && /Accessory belt kit/.test(document.querySelector('#mnItem details.sp-px[data-spx="abelt"] .t').textContent)), 'and opens the accessory belt item on the Belts & timing page');

  /* the plan survives a reload */
  await p.reload(); await p.waitForTimeout(700);
  ok(await p.evaluate(() => Object.keys(V60.mod('shop').plan).length === 3), 'the plan survives a reload');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll');
  ok(errs.length === 0, 'no errors ' + JSON.stringify(errs));
  await b.close();
})();
