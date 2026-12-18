/* The car's CARFAX service history (2026-11-30): private, on Kyle's PC (bridge/data/notes/history.json), sent in
   summary.json as `history` and cached on the device. This test uses MADE-UP records (never the real ones; the repo is
   public). Lines that name an item count toward Volvo's schedule, marked (CARFAX); the owner's own log wins; part-page ticks
   read only the owner's log; Maintenance lists every record; with no history the app reads as before. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('path'); const ROOT = path.resolve(__dirname, '..');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
const FAKE = { source: 'carfax', read: '2030-01-02', records: [
  { date: '2030-01-01', miles: 50500, shop: 'Test Lube A', lines: ['Vehicle serviced', 'Oil and filter changed'] },
  { date: '2029-06-01', miles: null, shop: 'Test Motor Vehicle Office', lines: ['Registration issued or renewed'] },
  { date: '2029-05-05', miles: 48000, shop: 'Test Garage B', lines: ['Vehicle serviced', 'Spark plug(s) replaced', 'Front brake pads replaced'] },
  { date: '2027-03-03', miles: 40100, shop: 'Test Dealer C', lines: ['Vehicle serviced', '40,000 mile service performed', 'Oil and filter changed'] },
  { date: '2026-02-02', miles: 30000, shop: 'Test Tire D', lines: ['Tire(s) replaced'] },
  { date: 'not a date', miles: 1, shop: 'Bad', lines: ['x'] }
] };
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  async function open(withHistory) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript((h) => {
      window.__V60_TEST = true;
      if (h) localStorage.setItem('v60-drives', JSON.stringify({ at: Date.now(), data: { updated: new Date().toISOString(), drives: [], history: h } }));
      else localStorage.removeItem('v60-drives');
    }, withHistory ? FAKE : null);
    const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
    await p.goto('file://' + ROOT + '/index.html'); await p.waitForTimeout(400);
    return p;
  }
  const p = await open(true);
  const H = await p.evaluate(() => ({ n: V60_HISTORY.records().length, has: V60_HISTORY.has(), un: V60_HISTORY.unmentioned() }));
  ok(H.has && H.n === 5, 'five valid records reach the app, the bad one dropped (' + H.n + ')');
  ok(H.un.join('|') === 'the timing belt|the accessory belt|coolant|brake fluid|transmission fluid', 'items no record mentions (' + H.un + ')');
  const L = await p.evaluate(() => {
    const f = (k, own) => { const l = V60.lastFor(k, own); return l ? l.date + '|' + l.miles + '|' + (l.src || 'own') : null; };
    return { oil: f('oil'), plugs: f('plugs'), brakes: f('brakes'), tires: f('tires'), belt: f('timingbelt'), oilOwn: f('oil', true) };
  });
  ok(L.oil === '2030-01-01|50500|carfax', 'oil: the newest CARFAX oil change (' + L.oil + ')');
  ok(L.plugs === '2029-05-05|48000|carfax' && L.brakes === '2029-05-05|48000|carfax', 'plugs and brakes from their lines');
  ok(L.tires === '2026-02-02|30000|carfax', 'tires (' + L.tires + ')');
  ok(L.belt === null, 'nothing for the timing belt');
  ok(L.oilOwn === null, 'the owner-only lookup (part-page ticks) ignores CARFAX');
  const W = await p.evaluate(() => {
    V60.state.log.push({ id: 't1', date: '2030-01-01', miles: 50000, item: 'oil', notes: '' });
    const a = V60.lastFor('oil'); V60.state.log.push({ id: 't2', date: '2030-02-01', miles: 51000, item: 'oil', notes: '' });
    const c = V60.lastFor('oil'); V60.state.log.splice(-2, 2);
    return [a.id, c.id];
  });
  ok(W[0] === 't1' && W[1] === 't2', 'the owner\'s log wins on the same date and when newer (' + W + ')');
  await p.evaluate(() => { V60.state.odo = 52000; V60.go('maint'); }); await p.waitForTimeout(300);
  const M = await p.evaluate(() => { const el = document.getElementById('mtBody'); return { t: el.innerText, all: el.textContent, rows: el.querySelectorAll('.hm-hist details .hm-row').length }; });
  ok(/SERVICE HISTORY ON CARFAX/i.test(M.t), 'Maintenance shows the CARFAX section');
  ok(M.rows === 5, 'every record is listed (' + M.rows + ')');
  ok(/2030-01-01 at 50,500 mi \(CARFAX\)/.test(M.t), 'the oil row is marked (CARFAX)');
  ok(/None of CARFAX's 5 records mentions it/.test(M.all), 'the timing belt row\'s Details say no record mentions it');
  ok(/40,000 mile service \(2027-03-03, 40,100 mi\)[\s\S]*Unconfirmed/.test(M.all), 'air filter, cabin filter, brake fluid: probably at the 40k service, unconfirmed');
  ok(/Kept on your PC and this device only/.test(M.t), 'says where the records are kept');
  ok(p.errs.length === 0, 'no errors ' + JSON.stringify(p.errs));
  /* with no history: no section, no CARFAX rows */
  const p2 = await open(false);
  await p2.evaluate(() => { V60.go('maint'); }); await p2.waitForTimeout(300);
  const M2 = await p2.evaluate(() => ({ t: document.getElementById('mtBody').innerText, has: V60_HISTORY.has(), oil: V60.lastFor('oil') }));
  ok(!M2.has && M2.oil === null && !/CARFAX/.test(M2.t), 'no history: no CARFAX section or rows');
  ok(p2.errs.length === 0, 'no errors without history ' + JSON.stringify(p2.errs));
  await b.close();
})();
