// The PC's drive report and Trends pages (bridge/drives.js): every chart says what it shows, what this drive's
// numbers say, and how to read it; a voltage read error (under 5 V) is left out. Plain Node, no browser.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { pathToFileURL } = require('url');

let fails = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

(async () => {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'v60drv-'));
  process.env.V60_DATA = data;
  fs.mkdirSync(path.join(data, 'drives'), { recursive: true });
  // three made-up drives (a trend line needs three points): a cold start, 5 minutes of idle (lean), 4 minutes of cruise at 40 mph, one 0.03 V misread
  const drive = (id, t0, idleStft) => {
    const lines = [];
    for (let i = 0; i < 540; i++) {
      const idle = i < 300, v = {
        '0C': idle ? [12, 128] : [23, 0], '0D': [idle ? 0 : 64], '04': [idle ? 50 : 60], '05': [Math.min(130, 60 + Math.floor(i / 2))],
        '06': [idle ? 128 + idleStft : 128], '07': [idle ? 158 : 140], '10': idle ? [1, 0] : [4, 0], '0F': [62], '42': i === 400 ? [0, 34] : [55, 120],
      };
      lines.push(JSON.stringify({ t: t0 + i * 1000, v }));
    }
    fs.writeFileSync(path.join(data, 'drives', id + '.jsonl'), lines.join('\n'));
  };
  drive('20261201-080000', Date.UTC(2026, 11, 1, 14), 40);
  drive('20261201-180000', Date.UTC(2026, 11, 2, 0), 35);
  drive('20261202-080000', Date.UTC(2026, 11, 2, 14), 30);
  const D = await import(pathToFileURL(path.join(__dirname, '..', 'bridge', 'drives.js')).href);
  ok(D.rebuildAll() === 3, 'every drive rebuilt');
  const html = fs.readFileSync(path.join(data, 'drives', '20261202-080000.html'), 'utf8');
  const charts = (html.match(/<section class="ch">/g) || []).length;
  ok(charts >= 6, 'the report draws its charts (' + charts + ')');
  ok((html.match(/<p class="what">/g) || []).length === charts, 'every chart says what it shows');
  ok((html.match(/<summary>How to read it<\/summary>/g) || []).length === charts, 'every chart has a How to read it fold');
  ok((html.match(/<b>This drive:<\/b>/g) || []).length === charts, 'every chart reads this drive\'s numbers');
  ok(/at warm idle the computer added \+\d+\.\d% in total \(outside the green band\)/.test(html), 'fuel trims: the idle total and the band in words');
  ok(/Idle is far higher than cruise/.test(html), 'fuel trims: the idle-versus-cruise pattern is named');
  ok(/green band: ±10%/.test(html) && /minutes into the drive/.test(html), 'the band and the time axis are labelled');
  ok(!/0\.0–14\.2|volts: 0\.0/.test(html) && /volts: 14\.2 to 14\.2/.test(html), 'a 0.03 V read error is left out of the volts card and chart');
  ok(/not a Volvo figure/.test(html) && /general OBD-II practice/.test(html), 'rules of thumb are marked as not Volvo\'s');
  // Trends, through the route
  const body = await new Promise((r) => D.route({ url: '/drives/trends', method: 'GET', headers: {} }, { writeHead() {}, end: r }, {}));
  const t = String(body);
  ok((t.match(/<b>Across your drives:<\/b>/g) || []).length === 5, 'Trends: each chart reads across the drives');
  ok(/drives, oldest to newest/.test(t) && /latest \(3 drives\)/.test(t), 'Trends: the bottom axis says what a point is');
  ok(/12\.6 to 15\.2 V, the app&#39;s alert limits/.test(t), 'Trends: the voltage chart is framed by the app\'s alert limits');
  fs.rmSync(data, { recursive: true, force: true });
  console.log(fails ? fails + ' failed' : 'all passed');
  process.exitCode = fails ? 1 : 0;
})();
