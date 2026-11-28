/* Saved data from before the game code was deleted (2026-11-28) must load, survive saves and reloads, and go out in a
   sync snapshot unchanged: every old key of the retired story, guide, today, extras and cards modules, the lesson ticks,
   the bay map, the track, the part pages' photo pins, the shop plan, the service log, fuel and the rest. A module
   removed from view stays registered, and core carries any unknown module's data through untouched. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
const GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const OLD = {
  odo: 91357, odoAt: '2026-10-14T15:00:00.000Z',
  log: [{ id: 'l1', date: '2026-09-02', miles: 90100, item: 'oil', notes: 'Shop oil change' }],
  oil: [{ id: 'o1', date: '2026-09-02', miles: 90100, qts: 0 }, { id: 'o2', date: '2026-10-14', miles: 91357, qts: 0.5 }],
  rate: { tread: { r: 3, d: '2026-10-01', n: 'Academy: quarter test' } },
  codes: [{ id: 'c1', code: 'P0128', date: '2026-10-01', miles: 91000, status: 'cleared', note: '' }],
  runs: [{ date: '2026-10-02', miles: 91010, min: 22 }],
  academy: { done: { 'm-sys': { date: '2026-09-01', outcome: 'good', note: '' }, 'm-psi': { date: '2026-09-03', outcome: 'off', note: 'LF low' } }, quiz: { 'm-sys': { best: 2, perfect: false } }, jobs: { 'j-lean': { correct: true, xp: 120, min: 20, pick: 1, date: '2026-09-04' } }, data: { 'm-psi': { vals: { lf: 33, rf: 38 }, steps: { 0: true } } }, bayFound: { oilcap: 1, coolant: 1 }, sim: { played: 4, correct: 3, clean: 1 } },
  lastScan: { date: '2026-10-01', mil: false, codes: 0, notReady: ['EVAP'], monitors: 8 },
  bayMap: { photo: 'ph1', pins: { oilcap: [0.4, 0.3] } },
  recalls: { R1: 'done' },
  specs: [{ k: 'Paint code', v: 'unconfirmed', src: 'owner' }],
  photos: [{ id: 'ph1', asset: 'a1', url: GIF, local: false, date: '2026-10-05', kind: 'bay', part: null, note: 'Engine bay', ai: null }],
  mods: {
    story: { seen: { pro: '2026-09-01' }, closed: { safe: { date: '2026-09-05', how: 'evidence', reason: '', lines: [['bay', 'The hood is open.']] } }, manual: { lightoff: '2026-09-10' }, beats: {}, avail: { safe: '2026-09-01' }, revealed: { bay: '2026-09-01' }, fresh: { kb: 1 }, known: { 'a:a-oil': '2026-09-02', 'f:oilcheck': '2026-09-02' }, read: { 'a-oil': 1 }, cb: { 'pid:0C': { seen: '2026-09-02', dec: '2026-09-03', sim: false }, 'dtc:1': { seen: '2026-09-02', dec: '', sim: true } }, quiz: { safe: { oilcheck: 'r' } }, pending: ['case-safe'], depth: 'mech', plain: true, all: true },
    guide: { sc: { hood: 3 }, lvl: { hood: 1 }, keep: { tires: true }, run: { hood: 2 }, seen: {}, cnt: null, last: '2026-09-01', note: null, at: null, back: null },
    extras: { season: { 'fall-2026': { items: { 0: true }, complete: false } } },
    cards: { b: { oilcheck: [4, '2026-09-20'] }, rev: { '2026-09-20': 3 }, newDay: { '2026-09-20': 5 } },
    today: { note: 'kept as it was' },
    track: { quiz: { 'eng:1': { passed: true, best: 8 } }, g1: { passed: false }, seen: { eng: '2026-09-01' }, read: { A1: '2026-09-01' } },
    manual: { opened: { '1.1.1': '2026-09-01' }, closed: { '1.1.1': '2026-09-02' }, manual: { 'x:1': '2026-09-03' }, went: { '1.1.2:0': 1 }, views: { bay: { photo: 'ph1', pins: { oil: [0.5, 0.5] } } }, sel: { bay: 'oil' }, parked: { 'ch:1.4.2': '2026-09-04' }, last: '1.1.2' },
    shop: { plan: { oil: 'shop', wipers: 'diy' } },
    fuel: { fills: [{ id: 'f1', date: '2026-10-01', odo: 91200, gal: 11.2, price: 3.09, full: true, oct: '91' }], exp: [{ id: 'e1', date: '2026-10-01', cat: 'ins', amt: 120, odo: null, note: '' }] },
    glove: { docs: { title: true }, contract: {}, tools: { gauge: true }, price: { gauge: 12.5 }, receipts: [{ id: 'r1', date: '2026-09-02', shop: 'Shop', summary: 'Oil change' }] },
    upg: { keep: 4, ans: { tires: { a: true } }, want: { wipers: 'done' } },
    tsb: { build: '2015-09', mark: { TJ29818: 'ask' } },
    diy: { done: { 'j-wipers': '2026-09-12' } },
    reco: { marks: { 'r-1': 'done' } },
    gone: { from: 'a module this version does not have', n: [1, 2, 3] }
  }
};
/* every old value is still there as it was: objects keep each old key with its old value (a page may add its own new
   keys beside them, such as a chapter's closing date), arrays and plain values are exactly the same */
function keeps(got, old) {
  if (Array.isArray(old)) return Array.isArray(got) && got.length === old.length && old.every((x, i) => keeps(got[i], x));
  if (old && typeof old === 'object') return !!got && typeof got === 'object' && !Array.isArray(got) && Object.keys(old).every(k => keeps(got[k], old[k]));
  return got === old;
}
function compare(got, label) {
  const bad = [];
  for (const k of Object.keys(OLD)) if (k !== 'mods' && !keeps(got[k], OLD[k])) bad.push(k);
  for (const m of Object.keys(OLD.mods)) for (const k of Object.keys(OLD.mods[m])) if (!keeps(((got.mods || {})[m] || {})[k], OLD.mods[m][k])) bad.push(m + '.' + k);
  ok(bad.length === 0, label + (bad.length ? ' (changed or lost: ' + bad.join(', ') + ')' : ''));
}
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.addInitScript(() => { window.__V60_TEST = true; window.__V60_NOSCAN = true; });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(300);
  await p.evaluate(s => localStorage.setItem('v60-garage-v1', JSON.stringify(s)), OLD);
  await p.reload(); await p.waitForTimeout(600);
  compare(await p.evaluate(() => V60.snapshot()), 'an old saved state loads with every key unchanged');
  /* walk the pages that read or write these modules, then save and reload twice */
  for (const t of ['car', 'care', 'fix', 'thecar', 'papers', 'maint', 'shop', 'plan', 'fuel', 'glove', 'kb', 'track', 'live', 'settings', 'index', 'know']) { await p.evaluate(t => __v60.go(t), t); await p.waitForTimeout(60); }
  await p.evaluate(() => V60_MANUAL.go('item', 'oil')); await p.waitForTimeout(120);
  await p.evaluate(() => V60.save()); await p.waitForTimeout(200);
  for (let i = 0; i < 2; i++) { await p.reload(); await p.waitForTimeout(500); }
  compare(await p.evaluate(() => V60.snapshot()), 'after visiting the pages, a save and two reloads, every key is still there unchanged');
  compare(await p.evaluate(() => JSON.parse(localStorage.getItem('v60-garage-v1'))), 'the copy in storage holds every old key');
  /* what sync sends to the other device */
  compare(await p.evaluate(() => V60.snapshot()), 'the sync snapshot carries every old key');
  ok(await p.evaluate(() => (V60.mod('gone') || {}).from === 'a module this version does not have'), 'data of a module this version does not have is carried through');
  ok(await p.inputValue('#odo') === '91357', 'the odometer shows the saved reading');
  ok(await p.evaluate(() => window.V60_CB.decoded('pid:0C') && !/Decode/.test(window.V60_CB.label('pid:0C', 'Engine speed'))), 'a decoded Codebook signal still shows its plain label');
  ok(await p.evaluate(() => window.V60_KNOW.read('a-oil') && window.V60_KNOW.article('a-tires') && window.V60_GATE.visible('kb')), 'the Library marks and the open gate still answer');
  ok(await p.evaluate(() => document.querySelector('#setBody [data-sdepth="mech"]') ? document.querySelector('#setBody [data-sdepth="mech"]').getAttribute('aria-pressed') === 'true' : true), 'Detail level reads the saved setting');
  ok(errs.length === 0, 'no errors ' + JSON.stringify(errs));
  await b.close();
})();
