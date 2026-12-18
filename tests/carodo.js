/* The car's own odometer (2026-12-18, Kyle: "Can it read my odometer"). Plain Node: bridge/auto.js against a pretend car
   that, like his, does not list the standard item (01 A6). Checks Volvo's data item DD01 is read from the body computer,
   the next module is tried when it refuses, a lower figure than last time is ignored, a car that has none is asked once a
   day, the adapter is always set back up, and only reads are sent. Skips when the bridge's packages are missing. */
const fs = require('fs'), os = require('os'), path = require('path');
const { pathToFileURL } = require('url');
function ok(c, m) { if (!c) { console.log('FAIL', m); process.exitCode = 1; } else console.log(' ok', m); }
(async () => {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'v60odo-')); process.env.V60_DATA = data;
  const { onStart, CAR } = await import(pathToFileURL(path.join(__dirname, '..', 'bridge', 'auto.js')).href);
  const { carWrite } = await import(pathToFileURL(path.join(__dirname, '..', 'bridge', 'lib.js')).href);
  if (!CAR.startsWith(data)) { console.log('FAIL the test must not touch the real data folder'); process.exitCode = 1; return; }
  const OBD = { '0100': '7E8 06 41 00 BE 3F A8 13', '0120': '7E8 06 41 20 80 00 80 00', '0101': '7E8 06 41 01 00 07 E5 00', '0121': '7E8 04 41 21 00 00', '0131': '7E8 04 41 31 01 2C' };
  const run = async (odo) => {
    const sent = []; let to = null, restored = 0;
    const text = await onStart(async (name, a) => {
      if (name === 'car_restore') { restored++; to = null; return { text: 'done' }; }
      sent.push(a.command); let raw = OBD[a.command] || 'NO DATA';
      if (/^AT/.test(a.command)) { raw = 'OK'; if (/^ATSH/.test(a.command)) to = a.command.slice(4); }
      if (a.command === '22DD01') raw = odo[to] || 'NO DATA';
      return { text: `sent ${a.command}\nraw: ${raw} \\r\\r` };
    });
    return { text, sent, restored, car: JSON.parse(fs.readFileSync(CAR, 'utf8')) };
  };
  const km = (mod, n) => `${mod} 06 62 DD 01 ${[n >> 16, (n >> 8) & 255, n & 255].map((x) => x.toString(16).toUpperCase().padStart(2, '0')).join(' ')}`;
  let r = await run({ 726: km('72E', 147358) });
  ok(r.car.odometer.miles === 91564 && r.car.odometer.from === '726', 'the body computer\'s 147,358 km is 91,564 miles');
  ok(/91564 mi/.test(r.text) && /first time/.test(r.text), 'the first reading asks Claude to have Kyle compare it with the dash');
  ok(r.restored === 1 && r.sent.indexOf('22DD01') > r.sent.indexOf('0A'), 'read last, and the adapter set back up once');
  ok(!r.sent.some((c) => carWrite(c)), 'nothing sent could change the car');
  r = await run({ 726: km('72E', 147400) });
  ok(r.car.odometer.km === 147400 && !/first time/.test(r.text), 'the next start updates it');
  r = await run({ 726: km('72E', 90000) });
  ok(r.car.odometer.km === 147400 && r.car.odoNone && r.restored === 1, 'a figure below the last one is ignored');
  r = await run({ 726: km('72E', 147500) });
  ok(!r.sent.includes('22DD01') && r.restored === 0, 'after no usable answer the car is not asked again that day');
  fs.rmSync(CAR);
  r = await run({ 726: '72E 03 7F 22 31', '7E0': km('7E8', 147500) });
  ok(r.car.odometer.km === 147500 && r.car.odometer.from === '7E0', 'when the body computer refuses, the engine computer is asked');
  fs.rmSync(CAR);
  r = await run({});
  ok(!r.car.odometer && r.restored === 1 && /did not give its odometer/.test(r.text), 'a car with none: says so, adapter set back up');
  fs.rmSync(data, { recursive: true, force: true });
})();
