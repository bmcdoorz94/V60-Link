/* Navigation: one tree (Kyle, 2026-11-28). Every page has exactly one parent and a way in, and says where it lives.
   - the tree (window.V60_TREE): one root (Home), four branches under it, every page in it with one parent that is also in
     it, no loops, no two pages with the same name, every part page's parent is its area of the car
   - every page that is not retired is in the tree, and is linked from another page or the bar
   - the bar is Home · Care · Link · More (2026-12-18); Fix, The car and Papers and their pages light More; Care reopens
     where you last were in it, and tapping it again goes to its branch page; Link and More always open their own page
   - the top line: a Back arrow that retraces your steps, and a parent line that names the right parent and leads there
   - retired pages (page cleanup, 2026-11-27) still land on their new home, and every old jump still works
   - the branch colours exist in light and dark and colour the bar button, the stripe and the parent line */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.addInitScript(() => { window.__V60_TEST = true; });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(600);
  const tab = () => p.evaluate(() => { const v = [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden)[0]; return v && v.id.slice(2); });
  const up = () => p.evaluate(() => { const c = document.getElementById('crumb'), u = c && !c.hidden && c.querySelector('[data-up]'); return u ? u.textContent.replace(/^↑\s*/, '').trim() : ''; });
  const back = () => p.evaluate(() => { const c = document.getElementById('crumb'), u = c && !c.hidden && c.querySelector('[data-back]'); return u ? u.getAttribute('aria-label') : ''; });
  const lit = () => p.evaluate(() => { const x = document.querySelector('#rail [aria-current="page"]'); return x && x.getAttribute('data-tab'); });
  const bar = async id => { await p.click('#rail [data-tab="' + id + '"]'); await p.waitForTimeout(120); };

  /* the tree itself */
  const T = await p.evaluate(() => { const T = V60_TREE.tree; return Object.keys(T).map(k => ({ k, n: T[k].n, b: T[k].b, p: T[k].p, jump: T[k].jump || null, view: T[k].view || null })); });
  const keys = new Set(T.map(x => x.k));
  ok(T.filter(x => !x.p).map(x => x.k).join() === 'car', 'the tree has one root, Home');
  ok(T.every(x => !x.p || keys.has(x.p)), 'every page\'s parent is in the tree ' + JSON.stringify(T.filter(x => x.p && !keys.has(x.p)).map(x => x.k)));
  ok(['care', 'fix', 'thecar', 'papers'].every(k => T.some(x => x.k === k && x.p === 'car')), 'Care, Fix, The car and Papers hang from Home');
  const loops = T.filter(x => { let k = x.k, seen = 0; while (k && seen < 10) { k = (T.find(y => y.k === k) || {}).p; seen++; } return seen >= 10; });
  ok(loops.length === 0, 'no page is its own ancestor ' + JSON.stringify(loops.map(x => x.k)));
  const depth = k => { let d = 0; while (k !== 'car') { k = T.find(y => y.k === k).p; d++; } return d; };
  /* three levels: Home, a branch page, then a full page. Only an area of the car sits beside the full pages (it opens in
     place on The car), with its part pages under it (checked below: a part's parent is its area). */
  const deep = T.filter(x => x.k !== 'car' && depth(x.k) > 2);
  ok(deep.length === 0, 'three levels: every page hangs straight from its branch, and only part pages sit under an area ' + JSON.stringify(deep.map(x => x.k)));
  const names = T.map(x => x.n), dup = names.filter((n, i) => names.indexOf(n) !== i);
  ok(dup.length === 0, 'no two pages share a name ' + JSON.stringify(dup));
  ok(T.every(x => x.k === 'car' || ['home', 'care', 'fix', 'car', 'papers'].includes(x.b)), 'every page is in Home or one of the four branches');
  const folds = await p.evaluate(() => ['care', 'fix', 'car', 'papers'].map(b => V60_TREE.folds(b).length));
  ok(folds.every(n => n >= 1 && n <= 5), 'each branch has five folds or fewer (' + folds.join(',') + ')');
  const parts = await p.evaluate(() => V60_MANUAL.data.items.map(it => ({ id: it.id, view: it.view, p: V60_TREE.node('item:' + it.id).p })));
  ok(parts.every(x => x.p === 'view:' + x.view) && parts.length > 20, 'every part page\'s parent is its area of the car (' + parts.length + ' parts)');
  ok(await p.evaluate(() => V60_MANUAL.data.views.every(v => V60_TREE.tree['view:' + v.id].p === 'thecar')), 'every area\'s parent is The car');
  ok(T.some(x => x.k === 'reco' && /Claude/.test(x.n)) && T.some(x => x.k === 'maint'), 'Claude\'s suggestions is its own labelled page, apart from Maintenance');

  /* every page is in the tree, or retired */
  const tabs = await p.evaluate(() => [...document.querySelectorAll('main > .panel')].map(x => x.id.slice(2)));
  /* retired with the game layer (2026-11-26) or the page cleanup (2026-11-27), and deleted with the game code
     (2026-11-28): only the lesson page stays (for an old mission: link no part page holds), not offered, not in the tree */
  const RETIRED = ['academy'];
  const GONE = ['path', 'story', 'today', 'achieve', 'engine', 'bay', 'health', 'records', 'diag', 'sim', 'cards'];
  const ALIASED = GONE;
  ok(GONE.every(t => !tabs.includes(t)), 'the retired pages are gone from the page');
  const missing = tabs.filter(t => !RETIRED.includes(t) && !['view', 'item'].includes(t) && !keys.has(t));
  ok(missing.length === 0, 'every page is in the tree' + (missing.length ? ' (missing: ' + missing.join(',') + ')' : ''));
  ok(T.filter(x => !x.jump && !x.view && !/^item:/.test(x.k)).every(x => tabs.includes(x.k)), 'every page in the tree exists');
  ok(ALIASED.every(t => !keys.has(t)) && await p.evaluate(A => A.every(t => !!V60_ALIAS[t]), ALIASED), 'retired pages are not in the tree and each has an alias');

  /* old links land on the new home, and the moved sections are there */
  await p.evaluate(() => V60.jump('tab:engine')); await p.waitForTimeout(150);
  ok(await tab() === 'view' && !(await p.$('#mnView .mn-mapbtn')), 'the old engine bay map link opens the hood view, which has no second map');
  await p.evaluate(() => V60.jump('tab:records')); await p.waitForTimeout(150);
  ok(await tab() === 'maint' && await p.evaluate(() => !!document.querySelector('#p-maint #log #logForm') && !!document.querySelector('#p-maint #oil') && !!document.querySelector('#p-maint section.remind') && !document.querySelector('#p-maint #due')), 'Service log links open Maintenance, which now holds the log, oil watch and reminders');
  await p.evaluate(() => V60.jump('tab:diag')); await p.waitForTimeout(150);
  ok(await tab() === 'trouble' && await p.evaluate(() => !!document.querySelector('#p-trouble #codeIn') && !!document.querySelector('#p-trouble #codeForm')), 'Diagnose links open Fix, which now holds the code lookup and code log');
  await p.evaluate(() => V60.jump('tab:health')); await p.waitForTimeout(150);
  ok(await tab() === 'car', 'Health links open Home');
  await p.evaluate(() => V60.jump('tab:bay')); await p.waitForTimeout(150);
  ok(await tab() === 'know', 'the whole-car parts list link opens Know your car');
  await p.evaluate(() => V60.jump('tab:sim')); await p.waitForTimeout(150);
  ok(await tab() === 'lab', 'the simulator link opens the Data lab');
  await p.evaluate(() => V60.jump('tab:cards')); await p.waitForTimeout(150);
  ok(await tab() === 'kb', 'the flashcards link opens the Library');
  for (const t of ['story', 'today', 'achieve', 'path']) { await p.evaluate(t => V60.jump('tab:' + t), t); await p.waitForTimeout(80); ok(await tab() === 'car', 'the old ' + t + ' link opens Home'); }
  for (const j of ['story:pro', 'case:safe', 'path:next']) { await p.evaluate(() => __v60.go('glove')); await p.evaluate(j => V60.jump(j), j); await p.waitForTimeout(80); ok(await tab() === 'car', 'the old jump ' + j + ' lands on Home'); }
  await p.evaluate(() => V60.jump('tab:academy')); await p.waitForTimeout(80);
  ok(await tab() === 'thecar', 'the old lessons home link opens The car');
  await p.evaluate(() => V60.jump('mission:m-oil')); await p.waitForTimeout(150);
  ok(await tab() === 'item' && await p.evaluate(() => { const d = document.querySelector('#mnItem details.mn-stepx[open]'); return !!d && !!d.querySelector('.mission'); }), 'an old lesson link opens its part page with the lesson open in place');
  await p.evaluate(() => V60.jump('part:battery')); await p.waitForTimeout(100);
  ok(await tab() === 'item', 'an old whole-car map part link opens its part page');
  await p.evaluate(() => V60.jump('bay:oilcap')); await p.waitForTimeout(100);
  ok(await tab() === 'view', 'an old engine bay explorer link opens the hood view');
  ok(await p.evaluate(() => !!document.querySelector('#p-settings #backupSec')), 'Back up and restore is on Settings');
  await p.evaluate(() => V60.jump('backup:go')); await p.waitForTimeout(150);
  ok(await tab() === 'settings', 'the backup link opens Settings');
  for (const [j, want] of [['tab:maint', 'maint'], ['tab:trouble', 'trouble'], ['tab:glove', 'glove'], ['tab:live', 'live'], ['tab:know', 'know'], ['tab:shop', 'shop'], ['tab:index', 'index'], ['item:oil', 'item'], ['ch:3.1.2', 'item'], ['view:wheel', 'view'], ['kb:a-lights', 'kb'], ['tree:cel', 'trouble']]) {
    await p.evaluate(j => V60.jump(j), j); await p.waitForTimeout(80);
    ok(await tab() === want, 'the old jump ' + j + ' still lands on ' + want);
  }

  /* the bar */
  await p.evaluate(() => __v60.go('car')); await p.waitForTimeout(150);
  const barTabs = await p.evaluate(() => [...document.querySelectorAll('#rail [data-tab]')].map(e => e.getAttribute('data-tab') + ':' + e.textContent.trim()).join(','));
  ok(barTabs === 'car:Home,care:Care,live:Link,index:More', 'the bar is Home, Care, Link, More (' + barTabs + ')');
  ok(await p.evaluate(() => !document.querySelector('#rail .locked, #rail .newdot')), 'nothing on the bar is locked or marked new');
  for (const [t, want] of [['maint', 'care'], ['vsched', 'care'], ['reco', 'care'], ['fix', 'index'], ['trouble', 'index'], ['live', 'live'], ['lab', 'live'], ['cases', 'index'], ['know', 'index'], ['my', 'index'], ['kb', 'index'], ['glove', 'index'], ['settings', 'index'], ['unlocks', 'index'], ['index', 'index'], ['answers', 'car'], ['search', 'car']]) {
    await p.evaluate(t => __v60.go(t), t); await p.waitForTimeout(50);
    ok(await lit() === want, t + ' lights ' + want + ' on the bar');
  }
  await p.evaluate(() => V60_MANUAL.go('item', 'oil')); await p.waitForTimeout(80);
  ok(await lit() === 'index', 'a part page lights More');
  /* each button reopens where you last were in its branch */
  const openAll = br => p.evaluate(br => document.querySelectorAll('#mnBr-' + br + ' details').forEach(d => { d.open = true; }), br);
  await bar('care'); ok(await tab() === 'reco', 'Care reopens the last Care page you were on (Claude\'s suggestions)');
  await bar('care'); ok(await tab() === 'care', 'tapping Care while in Care opens its branch page');
  await openAll('care'); await p.click('#mnBr-care [data-jump="tab:vsched"]'); await p.waitForTimeout(120);
  ok(await tab() === 'vsched', 'the Care page leads to Volvo\'s schedule');
  await bar('index'); ok(await tab() === 'index' && await p.evaluate(() => [...document.querySelectorAll('#mnIndex .tr-root')].map(x => x.getAttribute('data-jump')).join() === 'tab:fix,tab:thecar,tab:papers,tab:care'), 'More opens its own page, led by Fix, The car, Papers and Care');
  await p.click('#mnIndex .tr-root[data-jump="tab:papers"]'); await p.waitForTimeout(120);
  ok(await tab() === 'papers', 'More leads to the Papers page');
  await openAll('papers'); await p.click('#mnBr-papers [data-jump="tab:glove"]'); await p.waitForTimeout(120);
  await bar('care'); ok(await tab() === 'vsched' && /Back to Care/.test(await back()), 'Care reopens where you were (Volvo\'s schedule), with its own way back (' + await back() + ')');
  await bar('care'); ok(await tab() === 'care', 'tapping Care again goes to the Care page');
  await bar('live'); ok(await tab() === 'live', 'Link opens the live car page');
  await bar('car'); ok(await tab() === 'car' && await p.evaluate(() => document.getElementById('crumb').hidden), 'Home goes home, with no top line');

  /* the branch pages list their children from the tree */
  for (const [br, d] of [['care', 'care'], ['fix', 'fix'], ['thecar', 'car'], ['papers', 'papers']]) {
    await p.evaluate(t => __v60.go(t), br); await p.waitForTimeout(80);
    const want = await p.evaluate(d => V60_TREE.folds(d).reduce((a, f) => a.concat(f.rows), []), d);
    const has = await p.evaluate(br => [...document.querySelectorAll('#mnBr-' + br + ' [data-jump],#mnBr-' + br + ' [data-view],#mnBr-' + br + ' [data-ch]')].map(e => e.getAttribute('data-jump') || ('view:' + e.getAttribute('data-view'))), br);
    const lack = want.filter(k => !/^item:/.test(k) && !has.some(h => h === 'tab:' + k || h === k || h === (T.find(x => x.k === k) || {}).jump));
    ok(lack.length === 0 && (await up()) === 'Home', 'the ' + br + ' page lists every page under it and its parent line says Home' + (lack.length ? ' (missing ' + lack.join(',') + ')' : ''));
  }
  await p.evaluate(() => __v60.go('thecar')); await p.waitForTimeout(80);
  await p.click('#mnBr-thecar details.tr-area[data-area="bay"] > summary'); await p.waitForTimeout(80);
  ok(await p.evaluate(() => document.querySelector('#mnBr-thecar details.tr-area[data-area="bay"]').open && !!document.querySelector('#mnBr-thecar details.tr-area[data-area="bay"] [data-item="oil"]')), 'on The car an area opens its parts in place');
  await p.click('#mnBr-thecar details.tr-area[data-area="bay"] [data-item="oil"]'); await p.waitForTimeout(120);
  ok(await tab() === 'item', 'a part in the area opens its part page');

  /* one name per page: the heading on a page is its name in the tree. The branch pages carry their longer title; Link's
     page is generated from the original V60 Link and the optional G1 shelf keeps its own heading. */
  const heads = await p.evaluate(async () => { const T = V60_TREE.tree, out = []; for (const k of Object.keys(T)) { if (/:/.test(k) || T[k].jump || !T[k].p || ['care', 'fix', 'live', 'track'].includes(k)) continue; __v60.go(k); await new Promise(r => setTimeout(r, 40)); const h = document.querySelector('#p-' + k + ' h2'); if (!h || h.textContent.trim() !== T[k].n) out.push(k + ': ' + (h ? h.textContent.trim() : 'no heading') + ' / ' + T[k].n); } return out; });
  ok(heads.length === 0, 'the heading on every page is its name in the tree ' + JSON.stringify(heads));
  /* the parent line names the right parent, and leads there */
  const cases = [['maint', 'Care'], ['vsched', 'Care'], ['plan', 'Care'], ['upgrades', 'Care'], ['reco', 'Care'], ['trouble', 'Fix'], ['lab', 'Fix'], ['live', 'Fix'], ['know', 'The car'], ['my', 'The car'], ['glove', 'Papers'], ['settings', 'Papers'], ['index', 'Home'], ['care', 'Home']];
  for (const [t, want] of cases) {
    await p.evaluate(t => __v60.go(t), t); await p.waitForTimeout(50);
    const u = await up(); ok(u.toLowerCase() === want.toLowerCase(), t + ': the parent line says ' + want + ' (' + u + ')');
  }
  await p.evaluate(() => V60_MANUAL.go('item', 'oil')); await p.waitForTimeout(80);
  const area = await p.evaluate(() => { const it = V60_MANUAL.data.items.find(x => x.id === 'oil'); return V60_MANUAL.data.views.find(v => v.id === it.view).n; });
  ok((await up()).toLowerCase() === ('The car · ' + area).toLowerCase(), 'a part page\'s parent line names its area (' + await up() + ')');
  await p.click('#crumb [data-up]'); await p.waitForTimeout(100);
  ok(await tab() === 'view' && await p.evaluate(a => document.querySelector('#mnView h2').textContent.trim() === a, area), 'the parent line on a part page opens its area');
  ok((await up()).toLowerCase() === 'the car', 'the area\'s parent line says The car');
  await p.click('#crumb [data-up]'); await p.waitForTimeout(100);
  ok(await tab() === 'thecar', 'and leads to The car');
  /* the same part reached from Care has the same parent */
  await p.evaluate(() => __v60.go('shop')); await p.waitForTimeout(60);
  await p.evaluate(() => V60_MANUAL.go('ch', '3.1.2')); await p.waitForTimeout(80);
  const a2 = await p.evaluate(() => V60_MANUAL.data.views.find(v => v.id === V60_MANUAL.chapters['3.1.2'].item.view).n);
  ok((await up()).toLowerCase() === ('The car · ' + a2).toLowerCase(), 'a part page reached from Care still names its area (' + await up() + ')');

  /* every page has a way in */
  const into = {};
  for (const t of tabs) {
    if (RETIRED.includes(t)) continue;
    await p.evaluate(t => __v60.go(t), t); await p.waitForTimeout(50);
    const outs = await p.evaluate(() => { const v = [...document.querySelectorAll('main > .panel')].filter(x => !x.hidden)[0]; return [...v.querySelectorAll('[data-jump^="tab:"],[data-jump^="ans:"],[data-tab]')].map(e => { const j = e.getAttribute('data-jump'); return j ? (j.indexOf('ans:') === 0 ? 'answers' : j.slice(4)) : e.getAttribute('data-tab'); }); });
    outs.forEach(o => { if (o !== t) (into[o] = into[o] || new Set()).add(t); });
  }
  const navTabs = await p.evaluate(() => [...document.querySelectorAll('#rail [data-tab]')].map(e => e.getAttribute('data-tab')));
  navTabs.forEach(o => (into[o] = into[o] || new Set()).add('bar'));
  const orphans = tabs.filter(t => !['view', 'item'].concat(RETIRED).includes(t) && !into[t]);
  ok(orphans.length === 0, 'every page is linked from another page or the bar' + (orphans.length ? ' (missing: ' + orphans.join(',') + ')' : ''));
  /* a link to a retired page counts when window.V60_ALIAS sends it to a page that exists */
  const alias = await p.evaluate(() => Object.fromEntries(Object.entries(window.V60_ALIAS || {}).map(([k, v]) => [k, v.tab])));
  const broken = Object.keys(into).filter(t => !tabs.includes(t) && !(alias[t] && tabs.includes(alias[t])));
  ok(broken.length === 0, 'no link points at a page that does not exist ' + JSON.stringify(broken));
  await p.evaluate(() => __v60.go('index')); await p.waitForTimeout(100);
  const offered = await p.evaluate(() => [...document.querySelectorAll('#mnIndex [data-jump],#mnIndex [data-view]')].map(e => e.getAttribute('data-jump') || 'view:' + e.getAttribute('data-view')));
  const notIn = T.filter(x => x.k !== 'car' && x.k !== 'index' && x.k !== 'item:0' && !offered.some(o => o === 'tab:' + x.k || o === x.k || o === x.jump));
  ok(notIn.length === 0, 'the Index lists every page in the tree' + (notIn.length ? ' (missing ' + notIn.map(x => x.k).join(',') + ')' : ''));
  ok(!offered.includes('tab:path') && !offered.includes('tab:story') && !offered.includes('tab:academy'), 'the path, the cases and the old lessons home are not offered');
  for (const r of ['glove', 'live', 'trouble', 'maint']) {
    await p.evaluate(r => __v60.go(r), r); await p.waitForTimeout(80);
    ok(await p.evaluate(r => document.querySelectorAll('#also-' + r + ' [data-jump]').length > 0, r), 'More in its branch on ' + r);
  }

  /* Back retraces two pages, a branch page clears the trail */
  await p.evaluate(() => __v60.go('papers')); await p.waitForTimeout(100);
  await openAll('papers'); await p.click('#mnBr-papers [data-jump="tab:glove"]'); await p.waitForTimeout(100);
  await p.click('#also-glove [data-jump="tab:docs"]'); await p.waitForTimeout(100);
  ok(await tab() === 'docs' && /Back to Glovebox/.test(await back()), 'Glovebox → Documents offers Back to Glovebox');
  await p.evaluate(() => V60.jump('tab:kb')); await p.waitForTimeout(100);
  ok(/Back to Documents/.test(await back()) && (await up()) === 'The car', 'a second hop offers Back to Documents, and the Library names its own parent (' + await back() + ')');
  await p.click('#crumb [data-back]'); await p.waitForTimeout(100);
  ok(await tab() === 'docs' && /Back to Glovebox/.test(await back()), 'Back once: Documents, still offering Glovebox');
  await p.click('#crumb [data-back]'); await p.waitForTimeout(100);
  ok(await tab() === 'glove' && /Back to Papers/.test(await back()), 'Back twice: Glovebox');
  await p.click('#crumb [data-back]'); await p.waitForTimeout(100);
  ok(await tab() === 'papers' && !(await back()), 'Back three times: the Papers page, with nothing left to retrace');

  /* the branch colours: light and dark, on the bar button, the stripe and the parent line */
  const colours = async () => p.evaluate(() => {
    const cs = getComputedStyle(document.documentElement), b = getComputedStyle(document.body).getPropertyValue('--b').trim();
    const tok = ['--b-care', '--b-fix', '--b-car', '--b-papers'].map(k => cs.getPropertyValue(k).trim());
    const btn = document.querySelector('#rail [aria-current="page"]'), cr = document.getElementById('crumb'), upb = cr.querySelector('[data-up]');
    const probe = document.createElement('i'); probe.style.color = b; document.body.appendChild(probe); const want = getComputedStyle(probe).color; probe.remove();
    return { tok, want, bar: getComputedStyle(btn).color, stripe: getComputedStyle(document.body, '::before').backgroundColor, stripeW: getComputedStyle(document.body, '::before').height, stripeTop: getComputedStyle(document.body, '::before').top, line: getComputedStyle(upb).color, nw: cs.getPropertyValue('--new').trim(), ok: cs.getPropertyValue('--ok').trim(), warn: cs.getPropertyValue('--warn').trim(), bad: cs.getPropertyValue('--bad').trim() };
  });
  const light = {};
  for (const br of ['care', 'fix', 'thecar', 'papers']) {
    await p.evaluate(t => __v60.go(t), br === 'care' ? 'maint' : br === 'fix' ? 'cases' : br === 'thecar' ? 'my' : 'docs'); await p.waitForTimeout(60);
    const c = await colours(); light[br] = c.want;
    ok(c.bar === c.want && c.stripe === c.want && c.line === c.want && parseFloat(c.stripeW) >= 3 && c.stripeTop === '0px', br + ': the bar button, the stripe and the parent line share the branch colour (' + c.want + ')');
  }
  const lc = await colours();
  ok(new Set(lc.tok).size === 4 && lc.tok.every(t => t && ![lc.nw, lc.ok, lc.warn, lc.bad].includes(t)), 'four distinct branch colours, none of them amber or a status colour (' + lc.tok.join(' ') + ')');
  await p.emulateMedia({ colorScheme: 'dark' }); await p.waitForTimeout(100);
  const dc = await colours();
  ok(new Set(dc.tok).size === 4 && dc.tok.join() !== lc.tok.join() && dc.tok.every(t => t && ![dc.nw, dc.ok, dc.warn, dc.bad].includes(t)), 'dark mode has its own four branch colours (' + dc.tok.join(' ') + ')');
  ok(dc.bar === dc.want && dc.line === dc.want && dc.want !== light.papers, 'in dark mode the bar button and parent line use the dark colour');
  await p.emulateMedia({ colorScheme: 'light' });

  ok(errs.length === 0, 'no errors ' + JSON.stringify(errs));
  await b.close();
})();
