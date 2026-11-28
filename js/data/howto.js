/* Step-by-step player data (Kyle, 2026-11-28: "almost like building something from IKEA"). One drawing per step of the
   six first jobs in window.V60_DIY (diy.js), whose step text stays the source: the player shows it unchanged.
   Drawings are schematic, 358 x 380 (tall, for an upright phone), in the house line style (manual.css fg-* classes) and
   carry no words, only numbered markers. A moving part sits in a group with class "an a-..." (keyframes in howto.css);
   every group is drawn at the END of its move and the keyframes start it from its first position, so with reduced motion
   (no animation) the drawing shows the finished step. Rotating groups are never inside a transformed group, so their
   transform-origin is in drawing coordinates. Positions follow the job's own source where it gives one (jump-start ground
   point, p. 259 and core's bay map; fuse puller on the engine-bay lid; the short headlight pin nearest the grille; bolts
   crosswise); where it gives none the step says "drawn generically" in its note.
   Videos: outside links researched 2026-11-28 (pages read, videos not watched). window.V60_HOWTO_DATA */
(function () {
  var PI = Math.PI;
  function r(n) { return Math.round(n * 10) / 10; }
  function an(cls, ox, oy, inner) { return '<g class="an ' + cls + '"' + (ox == null ? "" : ' style="transform-origin:' + ox + "px " + oy + 'px"') + ">" + inner + "</g>"; }
  function mk(n, x, y) { return '<g class="ht-mk"><circle cx="' + x + '" cy="' + y + '" r="13"/><text x="' + x + '" y="' + r(y + 6) + '" text-anchor="middle">' + n + "</text></g>"; }
  function arr(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), bx = x2 - 12 * c, by = y2 - 12 * s;
    return '<path d="M' + r(x1) + " " + r(y1) + " L" + r(bx) + " " + r(by) + '" class="ht-ln"/><path d="M' + r(x2) + " " + r(y2) + " L" + r(bx - 6.5 * s) + " " + r(by + 6.5 * c) + " L" + r(bx + 6.5 * s) + " " + r(by - 6.5 * c) + ' Z" class="ht-ah"/>';
  }
  /* an arc arrow around (cx, cy), from angle a0 to a1 in degrees (screen angles: increasing = clockwise) */
  function arc(cx, cy, R, a0, a1) {
    var t0 = a0 * PI / 180, t1 = a1 * PI / 180, cw = a1 > a0, x0 = cx + R * Math.cos(t0), y0 = cy + R * Math.sin(t0), x1 = cx + R * Math.cos(t1), y1 = cy + R * Math.sin(t1);
    var tx = cw ? -Math.sin(t1) : Math.sin(t1), ty = cw ? Math.cos(t1) : -Math.cos(t1), px = -ty, py = tx;
    return '<path d="M' + r(x0) + " " + r(y0) + " A" + R + " " + R + " 0 " + (Math.abs(a1 - a0) > 180 ? 1 : 0) + " " + (cw ? 1 : 0) + " " + r(x1) + " " + r(y1) + '" class="ht-ln"/>' +
      '<path d="M' + r(x1 + tx * 7) + " " + r(y1 + ty * 7) + " L" + r(x1 - tx * 6 + px * 6.5) + " " + r(y1 - ty * 6 + py * 6.5) + " L" + r(x1 - tx * 6 - px * 6.5) + " " + r(y1 - ty * 6 - py * 6.5) + ' Z" class="ht-ah"/>';
  }
  function ring(x, y, R) { return '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" class="ht-hi"/>'; }
  function box(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="ht-hi"/>'; }
  function no(x, y, s) { return '<path d="M' + (x - s) + " " + (y - s) + " L" + (x + s) + " " + (y + s) + " M" + (x + s) + " " + (y - s) + " L" + (x - s) + " " + (y + s) + '" class="ht-no"/>'; }
  function yes(x, y, s) { return '<path d="M' + (x - s) + " " + y + " L" + r(x - s / 3) + " " + r(y + s * 0.7) + " L" + (x + s) + " " + r(y - s * 0.8) + '" class="ht-yes"/>'; }
  function power(x, y, R) { return '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" class="fg-part"/><path d="M' + x + " " + r(y - R * 0.62) + " L" + x + " " + r(y - R * 0.1) + " M" + r(x - R * 0.36) + " " + r(y - R * 0.42) + " A" + r(R * 0.55) + " " + r(R * 0.55) + " 0 1 0 " + r(x + R * 0.36) + " " + r(y - R * 0.42) + '" class="ht-ln2"/>'; }
  function burst(x, y, R) { var h = ""; for (var a = 0; a < 360; a += 45) { var t = a * PI / 180; h += "M" + r(x + R * Math.cos(t)) + " " + r(y + R * Math.sin(t)) + " L" + r(x + (R + 9) * Math.cos(t)) + " " + r(y + (R + 9) * Math.sin(t)) + " "; } return '<path d="' + h + '" class="ht-ln2"/>'; }

  /* ---------- the wheel, side on: tire r 86 standing on the ground at y 350; five bolts ---------- */
  var BA = [-90, -18, 54, 126, 198], ORDER = [0, 2, 4, 1, 3]; /* crosswise: each next bolt across from the last */
  function pt(a, R) { var t = a * PI / 180; return [r(179 + R * Math.cos(t)), r(264 + R * Math.sin(t))]; }
  var BODY = '<path d="M0 64 L358 64 L358 262 L282 262 A103 103 0 0 0 76 262 L0 262 Z" class="fg-body"/><path d="M0 120 L358 120 M330 64 L330 262" class="fg-thin"/><rect x="0" y="262" width="76" height="12" class="fg-part"/><rect x="282" y="262" width="76" height="12" class="fg-part"/>';
  function wheel(seq) {
    var h = '<circle cx="179" cy="264" r="86" class="fg-fill"/><circle cx="179" cy="264" r="56" class="fg-part"/><circle cx="179" cy="264" r="47" class="fg-glass"/><path d="';
    [-54, 18, 90, 162, 234].forEach(function (a) { var p = pt(a, 16), q = pt(a, 47); h += "M" + p[0] + " " + p[1] + " L" + q[0] + " " + q[1] + " "; });
    h += '" class="fg-thin"/><circle cx="179" cy="264" r="13" class="fg-part"/>';
    BA.forEach(function (a, i) {
      var b = pt(a, 27), k = ORDER.indexOf(i), m = pt(a, 71);
      h += seq ? an("a-s" + k, null, null, '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="6.5" class="ht-bolt"/>' + mk(k + 1, m[0], m[1])) : '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="6.5" class="fg-part"/>';
    });
    return h;
  }
  var GROUND = '<line x1="0" y1="350" x2="358" y2="350" class="ht-ground"/>';
  var SADDLE = '<rect x="304" y="274" width="28" height="8" class="fg-fill"/>';
  var JACK_BASE = '<path d="M292 350 L344 350 L338 336 L298 336 Z" class="fg-part"/><path d="M324 322 L354 322" class="ht-ln2"/>';
  /* the side of the car, from the manual's figure (358 x 196), moved down 110 */
  var SIDE = '<g transform="translate(0,110)"><line x1="0" y1="182" x2="358" y2="182" class="fg-ground"/><path d="M 16 150 L 14 118 Q 14 104 30 100 L 112 92 L 150 56 Q 154 52 162 52 L 296 50 Q 306 50 312 58 L 324 100 L 338 104 Q 346 108 346 120 L 344 150 Q 344 156 338 156 L 22 156 Q 16 156 16 150 Z" class="fg-body"/><polygon points="150,90 156,60 206,60 206,90" class="fg-glass"/><polygon points="212,90 212,60 262,60 262,90" class="fg-glass"/><polygon points="268,90 268,60 298,58 310,70 316,90" class="fg-glass"/><line x1="209" y1="92" x2="209" y2="152" class="fg-thin"/><line x1="265" y1="92" x2="265" y2="152" class="fg-thin"/><circle cx="84" cy="156" r="30" class="fg-arch"/><circle cx="84" cy="156" r="24" class="fg-fill"/><circle cx="84" cy="156" r="14" class="fg-part"/><circle cx="278" cy="156" r="30" class="fg-arch"/><circle cx="278" cy="156" r="24" class="fg-fill"/><circle cx="278" cy="156" r="14" class="fg-part"/></g>';

  var WHEEL = [
    { l: "Secure the car", svg: SIDE +
      an("a-blink", null, null, '<polygon points="306,274 306,292 330,292" class="fg-fill"/><polygon points="250,274 250,292 226,292" class="fg-fill"/>') +
      an("a-blink", null, null, '<path d="M179 20 L215 82 L143 82 Z M179 42 L197 72 L161 72 Z" class="ht-haz"/>') },
    { l: "Find the spare or the kit", note: "A cut-away of the cargo floor, drawn generically. Dashed means it may not be there: the spare is an accessory.", svg:
      '<path d="M0 40 L240 40 Q262 40 276 56 L330 128 Q340 140 340 156 L340 300 L0 300 Z" class="fg-body"/><path d="M40 300 A70 70 0 0 1 180 300" class="fg-thin"/><circle cx="110" cy="300" r="50" class="fg-fill"/><circle cx="110" cy="300" r="22" class="fg-part"/><line x1="0" y1="350" x2="358" y2="350" class="ht-ground"/>' +
      '<path d="M12 196 L200 196" class="fg-thin"/><path d="M204 202 L204 276 Q204 290 218 290 L314 290 Q328 290 328 276 L328 202" class="fg-thin"/>' +
      '<rect x="214" y="246" width="104" height="36" rx="12" class="fg-dash"/><path d="M240 264 h52" class="fg-dash"/><rect x="226" y="210" width="44" height="26" rx="3" class="fg-dash"/>' +
      an("a-r35", 200, 196, '<g transform="rotate(-35 200 196)"><rect x="200" y="190" width="126" height="10" class="fg-part"/></g>') + an("a-blink", null, null, box(208, 204, 116, 84)) },
    { l: "Loosen the bolts", svg: BODY + wheel(false) + GROUND +
      an("a-r30", 179, 237, '<g transform="rotate(-35 179 237)"><rect x="185" y="233" width="150" height="8" rx="3" class="fg-fill"/><rect x="296" y="229" width="44" height="16" rx="5" class="fg-part"/><circle cx="179" cy="237" r="11" class="fg-part"/></g>') +
      arc(179, 237, 150, -14, -52) },
    { l: "Jack it up", note: "Drawn generically: this does not show where your car's jack points are.", svg:
      GROUND + JACK_BASE + an("a-gy", null, null, '<rect x="312" y="256" width="12" height="80" class="fg-part"/>') +
      '<g transform="translate(0,-24)">' + an("a-y24", null, null, BODY + wheel(false) + SADDLE + an("a-blink", null, null, box(296, 238, 44, 50))) + "</g>" +
      arr(30, 300, 30, 250) },
    { l: "Swap the wheel", svg: GROUND + JACK_BASE + '<rect x="312" y="256" width="12" height="80" class="fg-part"/><g transform="translate(0,-24)">' + BODY + wheel(true) + SADDLE + "</g>" },
    { l: "Lower and tighten", svg: BODY + wheel(true) + GROUND +
      an("a-r-30", 179, 237, '<g transform="rotate(-25 179 237)"><rect x="185" y="234" width="168" height="6" rx="3" class="fg-fill"/><rect x="250" y="231" width="22" height="12" rx="2" class="fg-glass"/><rect x="318" y="230" width="40" height="14" rx="5" class="fg-part"/><circle cx="179" cy="237" r="11" class="fg-part"/></g>') +
      arc(179, 237, 168, -44, -12) },
    { l: "Spare pressure and the monitor", svg: BODY + wheel(false) + GROUND +
      '<rect x="203" y="300" width="8" height="18" rx="2" class="fg-fill" transform="rotate(-30 207 309)"/><path d="M276 170 C 276 236 232 262 211 300" class="ht-hose"/>' +
      '<circle cx="276" cy="122" r="48" class="fg-part"/><path d="M' + (function () { var h = ""; for (var a = 150; a <= 390; a += 30) { var t = a * PI / 180; h += "M" + r(276 + 38 * Math.cos(t)) + " " + r(122 + 38 * Math.sin(t)) + " L" + r(276 + 46 * Math.cos(t)) + " " + r(122 + 46 * Math.sin(t)) + " "; } return h.slice(1); })() + '" class="ht-ln2"/>' +
      an("a-r-60", 276, 122, '<path d="M276 122 L306 98" class="ht-needle"/>') + '<circle cx="276" cy="122" r="6" class="fg-fill"/>' +
      an("a-blink", null, null, '<path d="M58 96 Q50 128 64 140 L96 140 Q110 128 102 96 M64 140 v8 M96 140 v8 M80 102 v20 M80 130 v3" class="ht-sym"/>') }
  ];

  /* ---------- the jump-start: your engine bay at the top (from the front bumper, passenger side on the left, as in
     core's bay map from Volvo's overview), the helper battery below. The ground point: the outer screw on top of the
     right-hand (passenger side) engine mount, p. 259. ---------- */
  function term(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" class="fg-part"/>'; }
  function plus(x, y) { return '<path d="M' + (x - 6) + " " + y + " h12 M" + x + " " + (y - 6) + ' v12" class="ht-ln2"/>'; }
  function minus(x, y) { return '<path d="M' + (x - 6) + " " + y + ' h12" class="ht-ln2"/>'; }
  function screw(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" class="fg-part"/><path d="M' + (x - 3.5) + " " + y + " h7 M" + x + " " + (y - 3.5) + ' v7" class="fg-thin"/>'; }
  function clamp(x, y, dir, red) {
    var top = dir > 0 ? y + 2 : y - 24, jy = y + dir * 5, ty = y - dir * 1;
    return '<rect x="' + (x - 7) + '" y="' + top + '" width="14" height="22" rx="3" class="' + (red ? "ht-cr" : "ht-cb") + '"/><path d="M' + (x - 7) + " " + jy + " L" + (x - 3) + " " + ty + " M" + (x + 7) + " " + jy + " L" + (x + 3) + " " + ty + '" class="ht-ln2"/>';
  }
  var COVER = '<rect x="231" y="47" width="18" height="18" class="fg-glass"/>';
  function myBay(cover) {
    return '<rect x="44" y="0" width="270" height="12" class="fg-glass"/><path d="M20 12 L338 12 L350 222 L8 222 Z" class="fg-body"/>' +
      '<rect x="28" y="84" width="32" height="56" rx="6" class="fg-glass"/><rect x="34" y="150" width="54" height="30" rx="4" class="fg-part"/>' + screw(50, 165) + screw(72, 165) +
      '<rect x="100" y="36" width="112" height="146" rx="10" class="fg-part"/><rect x="110" y="46" width="92" height="126" rx="8" class="fg-glass"/>' +
      '<rect x="226" y="40" width="60" height="64" rx="3" class="fg-part"/>' + term(240, 56) + term(272, 56) + plus(240, 92) + minus(272, 92) + (cover ? COVER : "") +
      '<rect x="292" y="112" width="36" height="34" rx="3" class="fg-part"/><rect x="226" y="140" width="54" height="50" rx="6" class="fg-part"/><rect x="66" y="196" width="226" height="14" class="fg-glass"/>' +
      '<path d="M8 222 L350 222 L346 238 L12 238 Z" class="fg-part"/>';
  }
  var HELPER = '<path d="M24 276 L334 276 L330 286 L28 286 Z" class="fg-part"/><path d="M28 286 L330 286 L346 380 L12 380 Z" class="fg-dash"/><rect x="104" y="304" width="150" height="62" rx="3" class="fg-part"/>' + term(146, 320) + term(212, 320) + plus(146, 350) + minus(212, 350);
  var RED = '<path d="M146 296 C146 248 240 256 240 80" class="ht-wr"/>', BLACK = '<path d="M212 296 C212 244 50 256 50 189" class="ht-wb"/>';
  var RED_LOOSE = '<path d="M146 296 C146 276 170 262 196 260" class="ht-wr"/><rect x="196" y="253" width="22" height="14" rx="3" class="ht-cr"/>';
  var BLACK_LOOSE = '<path d="M212 296 C212 278 190 266 166 264" class="ht-wb"/><rect x="144" y="257" width="22" height="14" rx="3" class="ht-cb"/>';
  var OPEN_COVER = an("a-fx", 231, 56, COVER);
  var JUMP = [
    { l: "Ignition off, cars apart", note: "Your engine bay from the front bumper, passenger side on the left; the helper car's battery in front of it.", svg: myBay(true) + HELPER + an("a-blink", null, null, arr(60, 257, 60, 241) + arr(60, 257, 60, 273) + arr(298, 257, 298, 241) + arr(298, 257, 298, 273)) + power(179, 257, 13) },
    { l: "Red to the helper's plus", svg: myBay(true) + HELPER + RED_LOOSE + an("a-y-30", null, null, clamp(146, 320, -1, true)) + mk(1, 118, 296) },
    { l: "Red to your plus", svg: myBay(false) + OPEN_COVER + HELPER + RED + clamp(146, 320, -1, true) + an("a-y30L", null, null, clamp(240, 56, 1, true)) + mk(1, 118, 296) + mk(2, 208, 74) },
    { l: "Black to the helper's minus", svg: myBay(false) + OPEN_COVER + HELPER + RED + BLACK_LOOSE + clamp(146, 320, -1, true) + clamp(240, 56, 1, true) + an("a-y-30", null, null, clamp(212, 320, -1, false)) + mk(1, 118, 296) + mk(2, 208, 74) + mk(3, 240, 296) },
    { l: "Black to your ground point", note: "The ground point: the outer screw on top of the right-hand (passenger side) engine mount, Volvo's manual p. 259. Never your battery's negative terminal (crossed out).", svg:
      myBay(false) + OPEN_COVER + HELPER + RED + BLACK + clamp(146, 320, -1, true) + clamp(240, 56, 1, true) + clamp(212, 320, -1, false) + an("a-y30", null, null, clamp(50, 165, 1, false)) + an("a-blink", null, null, ring(50, 165, 13)) + no(272, 56, 10) +
      mk(1, 118, 296) + mk(2, 208, 74) + mk(3, 240, 296) + mk(4, 86, 202) },
    { l: "Start the helper, then yours", svg: myBay(false) + OPEN_COVER + HELPER + RED + BLACK + clamp(146, 320, -1, true) + clamp(240, 56, 1, true) + clamp(212, 320, -1, false) + clamp(50, 165, 1, false) +
      an("a-s0", null, null, power(296, 336, 16) + mk(1, 270, 336)) + an("a-s2", null, null, power(316, 40, 16) + mk(2, 316, 76)) },
    { l: "Black off first, then red", svg: myBay(false) + OPEN_COVER + HELPER + '<path d="M146 296 C146 254 240 262 240 110" class="ht-wr"/><path d="M212 296 C212 250 50 262 50 219" class="ht-wb"/>' + clamp(146, 320, -1, true) + clamp(212, 320, -1, false) +
      an("a-y-30", null, null, '<g transform="translate(0,30)">' + clamp(50, 165, 1, false) + "</g>") + an("a-y-30L", null, null, '<g transform="translate(0,30)">' + clamp(240, 56, 1, true) + "</g>") +
      arr(24, 176, 24, 214) + arr(262, 72, 262, 110) + mk(1, 86, 210) + mk(2, 208, 104) }
  ];

  /* ---------- wiper blades ---------- */
  function wArm(px, py, L, ang) { return '<g transform="translate(' + px + "," + py + ") rotate(" + ang + ')"><path d="M0 0 L' + L + ' 0" class="ht-arm"/><rect x="' + r(L * 0.28) + '" y="4" width="' + r(L * 0.74) + '" height="6" rx="2" class="fg-fill"/><circle r="6" class="fg-part"/></g>'; }
  var SHIELD1 = '<path d="M66 14 L292 14 L334 176 L24 176 Z" class="fg-glass"/><path d="M24 176 L334 176 L348 206 L10 206 Z" class="fg-body"/>';
  /* the blade on its arm, close up, along a line tilted 40 degrees; the blade group slides along the arm */
  var ARM_C = '<rect x="0" y="146" width="226" height="14" class="fg-part"/><path d="M222 153 L252 153 Q266 153 266 168 Q266 184 252 184 L240 184" class="ht-arm"/>';
  function bladeC(press) { var b = '<circle cx="240" cy="180" r="8" class="fg-glass"/>'; return '<rect x="198" y="164" width="84" height="32" rx="4" class="fg-part"/>' + (press ? an("a-press", null, null, b) : b) + '<rect x="40" y="196" width="360" height="14" rx="4" class="fg-fill"/><path d="M40 194 L400 194" class="fg-thin"/>'; }
  function side(x0, y0, x1, y1) { return '<path d="M' + x0 + " " + y0 + " L" + x1 + " " + y1 + " L" + (x1 + 12) + " " + (y1 + 6) + " L" + (x0 + 12) + " " + (y0 + 6) + ' Z" class="fg-glass"/>'; }
  var WIPERS = [
    { l: "Service position", note: "1 START/STOP twice, 2 the right stalk up, 3 the wipers stand up. Arms drawn generically.", svg: SHIELD1 +
      an("a-stand", 176, 182, wArm(176, 182, 140, 250)) + an("a-stand", 300, 182, wArm(300, 182, 120, 250)) +
      '<circle cx="150" cy="312" r="58" class="ht-wheelr"/><circle cx="150" cy="312" r="18" class="fg-part"/><path d="M92 312 L132 312 M168 312 L208 312 M150 330 L150 370" class="ht-ln2"/>' +
      an("a-stalk", 190, 300, '<path d="M190 300 L262 300" class="ht-stalk" transform="rotate(-18 190 300)"/>') + an("a-press2", null, null, power(306, 336, 20)) +
      mk(1, 306, 296) + mk(2, 286, 252) + mk(3, 334, 40) },
    { l: "Fold the arm out", svg: side(40, 350, 300, 40) + '<path d="M306 42 L358 38" class="fg-thin"/><path d="M0 362 L46 354" class="fg-body"/>' +
      an("a-r45", 70, 322, wArm(70, 322, 250, -95)) + arc(70, 322, 200, -58, -92) },
    { l: "Release the old blade", svg: '<g transform="rotate(-40 179 200)">' + ARM_C + an("a-x44", null, null, '<g transform="translate(-44,0)">' + bladeC(true) + "</g>") + arr(240, 96, 240, 146) + arr(150, 240, 90, 240) + "</g>" },
    { l: "Click the new blade in", svg: '<g transform="rotate(-40 179 200)">' + ARM_C + an("a-tug", null, null, bladeC()) + an("a-pop", null, null, burst(240, 180, 16)) + arr(90, 240, 150, 240) + "</g>" },
    { l: "Lay the arm back", svg: side(60, 230, 230, 20) + '<path d="M0 240 L66 234" class="fg-body"/>' + an("a-r-45", 82, 212, wArm(82, 212, 170, -51)) + arc(82, 212, 130, -94, -56) +
      '<line x1="0" y1="252" x2="358" y2="252" class="fg-ground"/><circle cx="40" cy="287" r="15" class="ht-wheelr"/><path d="M25 287 L55 287 M40 287 L40 302" class="ht-ln2"/><rect x="70" y="282" width="268" height="10" rx="3" class="fg-fill"/><rect x="70" y="332" width="212" height="10" rx="3" class="fg-fill"/>' },
    { l: "Return the wipers", svg: '<path d="M66 20 L292 20 L340 232 L18 232 Z" class="fg-glass"/><path d="M18 232 L340 232 L352 262 L6 262 Z" class="fg-body"/>' +
      an("a-park", 176, 240, wArm(176, 240, 140, 180)) + an("a-park", 300, 240, wArm(300, 240, 120, 180)) + an("a-press", null, null, power(179, 326, 26)) },
    { l: "The rear blade", note: "Drawn generically from the job's steps: angle the blade, then press it forward with your thumb.", svg:
      '<path d="M0 200 L300 200" class="ht-arm8"/><circle cx="300" cy="200" r="8" class="fg-part"/><rect x="200" y="204" width="20" height="16" rx="3" class="fg-part"/>' +
      an("a-r-30", 210, 214, '<g transform="rotate(30 210 214)"><rect x="60" y="216" width="280" height="12" rx="4" class="fg-fill"/></g>') + arc(210, 214, 120, 2, 28) + an("a-blink", null, null, arr(150, 330, 196, 236)) }
  ];

  /* ---------- headlight bulb: the housing from the front (grille on the left, the inner side), the short pin nearest the grille ---------- */
  var FE_BG = '<path d="M0 132 L358 100" class="fg-thin"/><rect x="0" y="160" width="58" height="150" class="fg-part"/><path d="M0 190 h58 M0 220 h58 M0 250 h58 M0 280 h58" class="fg-thin"/><path d="M0 316 L358 298 L358 380 L0 380 Z" class="fg-part"/>';
  var FE_H = '<path d="M66 182 L326 146 Q346 146 346 168 L340 246 Q336 266 314 268 L84 296 Q66 298 66 280 Z" class="fg-glass"/><circle cx="132" cy="240" r="30" class="fg-part"/><circle cx="132" cy="240" r="12" class="fg-glass"/><circle cx="232" cy="222" r="26" class="fg-part"/><circle cx="232" cy="222" r="10" class="fg-glass"/><path d="M290 186 L330 180 L328 204 L292 210 Z" class="fg-part"/>';
  var PINS = '<rect x="84" y="158" width="9" height="22" class="fg-part"/><circle cx="88.5" cy="156" r="7" class="fg-fill"/><rect x="314" y="112" width="9" height="36" class="fg-part"/><circle cx="318.5" cy="110" r="7" class="fg-fill"/>';
  function rays(x, y, R0, R1) { var h = ""; for (var a = 0; a < 360; a += 45) { var t = a * PI / 180; h += "M" + r(x + R0 * Math.cos(t)) + " " + r(y + R0 * Math.sin(t)) + " L" + r(x + R1 * Math.cos(t)) + " " + r(y + R1 * Math.sin(t)) + " "; } return h; }
  var BEAMS = '<path d="' + rays(132, 240, 36, 52) + rays(232, 222, 32, 46) + '" class="ht-beam"/>';
  var SE_H = '<path d="M44 130 L290 118 Q312 118 312 140 L306 190 Q302 204 288 204 L60 218 Q44 218 44 202 Z" class="fg-glass"/><circle cx="110" cy="168" r="22" class="fg-part"/><rect x="312" y="146" width="16" height="20" class="fg-part"/>';
  var BULB = [
    { l: "Everything off", svg: FE_BG + FE_H + PINS + an("a-fadeout", null, null, BEAMS) +
      an("a-x-60", null, null, '<rect x="270" y="24" width="52" height="28" rx="10" class="fg-part"/><circle cx="286" cy="38" r="4" class="fg-fill"/><circle cx="304" cy="38" r="4" class="fg-fill"/>') + arr(200, 66, 300, 66) },
    { l: "Pull the locking pins", svg: FE_BG + FE_H + an("a-y34", null, null, '<g transform="translate(0,-34)">' + PINS + "</g>") + arr(108, 176, 108, 126) + arr(298, 140, 298, 86) },
    { l: "Lift the housing out", note: "Seen from the side, the front of the car on the left. Rock the front and rear edges in turn (1, 2), then lift.", svg:
      '<path d="M0 150 L358 128" class="fg-thin"/><rect x="0" y="228" width="40" height="152" class="fg-part"/><path d="M44 180 L290 168 L306 240 L60 268 Z" class="fg-dash"/>' +
      an("a-rock", 178, 168, SE_H) + an("a-s0", null, null, arr(64, 118, 64, 80) + mk(1, 36, 92)) + an("a-s1", null, null, arr(292, 108, 292, 70) + mk(2, 322, 82)) },
    { l: "Unplug the connector", note: "Thumb on the clip, then pull the connector body, not the wires.", svg: '<rect x="10" y="60" width="140" height="280" rx="14" class="fg-glass"/><rect x="150" y="170" width="30" height="60" class="fg-part"/>' +
      an("a-x-44", null, null, '<g transform="translate(44,0)"><rect x="180" y="176" width="60" height="48" rx="4" class="fg-part"/><rect x="194" y="166" width="30" height="10" class="fg-fill"/><path d="M240 190 C290 190 320 150 400 150 M240 200 L400 200 M240 210 C290 210 320 250 400 250" class="ht-wire"/>' + an("a-blink", null, null, arr(209, 104, 209, 160)) + "</g>") +
      arr(190, 296, 290, 296) + no(334, 200, 10) },
    { l: "Open the large cover", note: "From behind the housing. Loosen each T20 screw 3 to 4 turns, leave them in, slide the cover aside.", svg:
      '<rect x="20" y="40" width="318" height="320" rx="20" class="fg-glass"/><circle cx="120" cy="150" r="34" class="fg-part"/><circle cx="120" cy="150" r="12" class="fg-glass"/><circle cx="240" cy="150" r="30" class="fg-part"/><circle cx="240" cy="150" r="10" class="fg-glass"/>' +
      an("a-aside", null, null, '<g transform="translate(0,150)"><rect x="60" y="40" width="240" height="220" rx="22" class="fg-part"/>' +
        [[84, 64], [276, 64], [84, 236], [276, 236]].map(function (p, i) { return an("a-s" + i, null, null, '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" class="ht-bolt"/><path d="M' + (p[0] - 4) + " " + p[1] + " h8 M" + p[0] + " " + (p[1] - 4) + ' v8" class="ht-ln2w"/>'); }).join("") + "</g>") + arr(330, 210, 330, 290) },
    { l: "Low beam (H11)", note: "Seen from the side: out straight, in again with the guide lug straight up.", svg:
      '<path d="M112 60 Q20 200 112 340" class="fg-thin"/><rect x="112" y="40" width="14" height="300" class="fg-part"/>' +
      an("a-outin", null, null, '<rect x="56" y="186" width="58" height="28" rx="12" class="fg-glass"/><rect x="126" y="170" width="10" height="60" class="fg-part"/><rect x="136" y="180" width="50" height="40" class="fg-part"/><rect x="160" y="220" width="26" height="40" class="fg-part"/><rect x="126" y="154" width="10" height="16" class="fg-fill"/>') +
      arr(131, 146, 131, 100) + an("a-pop", null, null, burst(131, 162, 18)) + arr(200, 300, 300, 300) },
    { l: "High beam (H9)", note: "From behind: 1 counterclockwise to remove, 2 clockwise to fit. The wide tab lets it fit only one way.", svg:
      '<rect x="30" y="40" width="300" height="300" rx="20" class="fg-glass"/><circle cx="179" cy="190" r="78" class="fg-part"/>' +
      an("a-twist", 179, 190, '<circle cx="179" cy="190" r="56" class="fg-glass"/>' + [[90, 30], [210, 18], [330, 18]].map(function (t) { return '<g transform="rotate(' + t[0] + ' 179 190)"><rect x="231" y="' + (190 - t[1] / 2) + '" width="18" height="' + t[1] + '" class="fg-part"/></g>'; }).join("") + '<rect x="149" y="176" width="60" height="28" rx="4" class="fg-fill"/>') +
      arc(179, 190, 112, -60, -120) + arc(179, 190, 112, 60, 120) + mk(1, 104, 74) + mk(2, 104, 306) },
    { l: "Refit and test", note: "The short pin goes nearest the grille (ringed).", svg: FE_BG + an("a-drop", null, null, FE_H) + an("a-dropL", null, null, PINS) + an("a-fadein", null, null, BEAMS) + ring(88.5, 166, 22) }
  ];

  /* ---------- cabin filter: Hella's sheet gives the order but no drawing, so the footwell is generic ---------- */
  var GEN = "Drawn generically from Hella's description, not from your car.";
  var GLOVE = '<rect x="110" y="20" width="236" height="78" rx="6" class="fg-part"/><rect x="200" y="54" width="56" height="8" rx="4" class="fg-fill"/>';
  var LOWER = '<rect x="120" y="100" width="220" height="34" class="fg-part"/><circle cx="300" cy="117" r="6" class="fg-glass"/>';
  var SHAFT = '<rect x="172" y="150" width="128" height="110" class="fg-glass"/>';
  var FLAP = '<rect x="180" y="158" width="112" height="94" class="fg-part"/><path d="M190 168 h92 M190 242 h92" class="fg-thin"/>';
  var FUSEB = '<rect x="190" y="176" width="86" height="64" class="fg-part"/><path d="M200 190 h66 M200 204 h66 M200 218 h66" class="fg-dash"/>';
  var FCOVER = '<rect x="186" y="172" width="94" height="72" class="fg-glass"/>';
  var CARPET = '<path d="M110 140 L358 140 L358 380 L110 380 Z" class="ht-carpet"/><path d="M120 170 h228 M120 200 h228 M120 230 h228" class="fg-thin"/>';
  var TUNNEL = '<path d="M0 60 L104 90 L110 380 L0 380 Z" class="fg-body"/>';
  var TRIM = '<rect x="52" y="150" width="50" height="150" rx="6" class="fg-part"/>';
  function filt(arrow) { return '<rect x="186" y="166" width="100" height="86" class="fg-part"/><path d="M194 172 L202 246 L210 172 L218 246 L226 172 L234 246 L242 172 L250 246 L258 172 L266 246 L274 172 L280 246" class="fg-thin"/>' + (arrow ? '<path d="M300 236 L300 184" class="ht-ln"/><path d="M300 176 L293 189 L307 189 Z" class="ht-ah"/>' : ""); }
  var CABIN = [
    { l: "How often", svg: '<rect x="79" y="130" width="200" height="120" class="fg-part"/><path d="M89 140 L101 240 L113 140 L125 240 L137 140 L149 240 L161 140 L173 240 L185 140 L197 240 L209 140 L221 240 L233 140 L245 240 L257 140 L269 240" class="fg-thin"/>' + an("a-spin", 179, 190, arc(179, 190, 150, -160, 140)) },
    { l: "Where it is", note: "From above, the front at the top: the passenger footwell is ringed. " + GEN, svg:
      '<path d="M40 14 L318 14 L338 56 L20 56 Z" class="fg-glass"/><path d="M20 56 L338 56 L338 110 L20 110 Z" class="fg-part"/><path d="M14 56 L14 380 M344 56 L344 380" class="fg-thin"/>' +
      '<ellipse cx="90" cy="118" rx="44" ry="10" class="fg-part"/><rect x="150" y="110" width="58" height="270" class="fg-glass"/><rect x="40" y="200" width="100" height="120" rx="16" class="fg-part"/><rect x="218" y="200" width="100" height="120" rx="16" class="fg-part"/>' +
      '<rect x="236" y="112" width="64" height="22" class="fg-dash"/>' + an("a-blink", null, null, box(214, 114, 112, 80)) },
    { l: "Tunnel trim off", note: GEN, svg: SHAFT + FLAP + FUSEB + FCOVER + LOWER + GLOVE + CARPET + TUNNEL + '<rect x="52" y="150" width="50" height="150" rx="6" class="fg-dash"/>' + an("a-x40", null, null, '<g transform="translate(-40,0)">' + TRIM + "</g>") + arr(80, 330, 24, 330) },
    { l: "Lower panel off", note: GEN, svg: SHAFT + FLAP + FUSEB + FCOVER + GLOVE + CARPET + TUNNEL + '<rect x="120" y="100" width="220" height="34" class="fg-dash"/>' +
      an("a-y-50", null, null, '<g transform="translate(0,50)">' + LOWER + "</g>") + an("a-blink", null, null, ring(300, 167, 14)) + arr(150, 140, 150, 186) },
    { l: "Carpet back, cover off", note: GEN, svg: SHAFT + FLAP + FUSEB + an("a-coveroff", null, null, '<g transform="translate(70,0)">' + FCOVER + "</g>") + GLOVE + '<rect x="120" y="100" width="220" height="34" class="fg-dash"/>' +
      an("a-y-90", null, null, '<g transform="translate(0,90)">' + CARPET + "</g>") + TUNNEL + arr(140, 250, 140, 300) },
    { l: "Set the fuse box aside", note: "Keep every connector attached. " + GEN, svg: SHAFT + FLAP + GLOVE + '<g transform="translate(0,90)">' + CARPET + "</g>" + TUNNEL +
      '<path d="M232 160 C232 120 140 200 150 250" class="ht-wire"/>' + an("a-aside2", null, null, '<g transform="translate(-80,70)">' + FUSEB + "</g>") + '<rect x="190" y="176" width="86" height="64" class="fg-dash"/>' },
    { l: "Old filter out", note: "Note which way it faces: the arrow on it is drawn generically. " + GEN, svg: SHAFT + an("a-x-130", null, null, '<g transform="translate(130,0)">' + FLAP + "</g>") + an("a-y-90L", null, null, '<g transform="translate(0,90)">' + filt(true) + "</g>") + GLOVE + TUNNEL + arr(150, 230, 150, 290) },
    { l: "New filter in", note: "The same way the old one faced, then everything back in reverse order. " + GEN, svg: SHAFT + an("a-y90", null, null, filt(true)) + '<rect x="180" y="158" width="112" height="94" class="fg-dash"/>' + GLOVE + TUNNEL + arr(150, 300, 150, 240) }
  ];

  /* ---------- fuses ---------- */
  function fuse(x, y, w, h, wire) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="fg-glass"/><rect x="' + r(x + w * 0.14) + '" y="' + (y + h) + '" width="' + r(w * 0.16) + '" height="' + r(h * 0.7) + '" class="fg-part"/><rect x="' + r(x + w * 0.7) + '" y="' + (y + h) + '" width="' + r(w * 0.16) + '" height="' + r(h * 0.7) + '" class="fg-part"/>' + (wire || ""); }
  function stripes(x, y, w, h) { return '<path d="M' + (x + 8) + " " + (y + h * 0.3) + " h" + (w - 16) + " M" + (x + 8) + " " + (y + h * 0.5) + " h" + (w - 16) + " M" + (x + 8) + " " + (y + h * 0.7) + " h" + (w - 16) + '" class="ht-ln2"/>'; }
  var FUSE = [
    { l: "Find the box", note: "From above, the front at the top: 1 engine bay, 2 under the glove compartment, 3 under the cargo floor, 4 the start/stop cold-zone box, dashed because the manual does not show exactly where it is in the engine bay.", svg:
      '<rect x="96" y="14" width="166" height="352" rx="44" class="fg-body"/><path d="M96 118 L262 118" class="fg-thin"/><path d="M110 122 L248 122 L240 152 L118 152 Z" class="fg-glass"/><path d="M118 300 L240 300 L248 322 L110 322 Z" class="fg-glass"/>' +
      an("a-s0", null, null, '<rect x="112" y="70" width="28" height="20" class="fg-fill"/><path d="M73 80 L112 80" class="ht-ln2"/>' + mk(1, 58, 80)) +
      an("a-s1", null, null, '<rect x="210" y="160" width="26" height="16" class="fg-fill"/><path d="M236 168 L287 168" class="ht-ln2"/>' + mk(2, 300, 168)) +
      an("a-s2", null, null, '<rect x="166" y="330" width="26" height="18" class="fg-fill"/><path d="M192 339 L287 339" class="ht-ln2"/>' + mk(3, 300, 339)) +
      an("a-s3", null, null, '<rect x="150" y="34" width="62" height="56" class="fg-dash"/><path d="M212 62 L287 62" class="ht-ln2"/>' + mk(4, 300, 62)) },
    { l: "Puller and map", note: "The engine-bay box with its lid open. The puller (ringed) clips under the lid; the map is the decal inside it.", svg:
      '<rect x="70" y="210" width="218" height="140" class="fg-part"/>' + (function () { var h = ""; for (var y = 232; y < 340; y += 34) for (var x = 86; x < 280; x += 24) h += '<rect x="' + x + '" y="' + y + '" width="14" height="22" class="fg-glass"/>'; return h; })() +
      an("a-flip", 179, 210, '<rect x="70" y="70" width="218" height="140" class="fg-glass"/>' + (function () { var h = ""; for (var y = 88; y < 192; y += 16) h += '<path d="M88 ' + y + ' h110" class="fg-thin"/>'; return h; })() + '<rect x="234" y="96" width="16" height="80" rx="3" class="fg-fill"/>' + an("a-blink", null, null, ring(242, 136, 30))) },
    { l: "Pull and look", note: "Close up from the side: a whole wire (left) and a broken one (right).", svg:
      '<rect x="40" y="130" width="278" height="56" class="fg-part"/>' + [60, 100, 140, 220, 260].map(function (x) { return '<rect x="' + x + '" y="104" width="24" height="26" rx="3" class="fg-glass"/>'; }).join("") +
      an("a-y50", null, null, '<g transform="translate(0,-50)"><rect x="180" y="104" width="24" height="26" rx="3" class="fg-glass"/><path d="M172 70 L172 120 M212 70 L212 120" class="ht-arm"/><path d="M172 70 L212 70" class="ht-arm"/></g>') + arr(244, 76, 244, 30) +
      fuse(40, 226, 90, 70, '<path d="M54 296 L54 266 Q85 236 116 266 L116 296" class="ht-wire"/>') + yes(160, 262, 16) +
      fuse(206, 226, 90, 70, '<path d="M220 296 L220 266 Q228 252 240 248 M282 296 L282 266 Q274 252 262 248" class="ht-wire"/>') + no(330, 262, 12) },
    { l: "Same color and amps", note: "The stripes stand for the fuse's color: the new one matches the old one in color and size.", svg:
      fuse(50, 50, 90, 80, stripes(50, 50, 90, 80)) + '<path d="M164 84 h30 M164 98 h30" class="ht-ln"/>' + fuse(218, 50, 90, 80, stripes(218, 50, 90, 80)) +
      '<rect x="60" y="300" width="238" height="60" class="fg-part"/><rect x="166" y="296" width="26" height="8" class="fg-fill"/>' + an("a-y-60", null, null, '<rect x="166" y="262" width="26" height="34" rx="3" class="fg-glass"/>' + stripes(166, 262, 26, 34)) + arr(140, 210, 140, 268) }
  ];

  /* ---------- tool drawings for "Before you start" (64 x 64) ---------- */
  var TOOLS = {
    torque: '<rect x="6" y="29" width="48" height="6" rx="3" class="fg-fill"/><circle cx="10" cy="32" r="7" class="fg-part"/><rect x="40" y="27" width="18" height="10" rx="3" class="fg-part"/><rect x="24" y="28" width="8" height="8" class="fg-glass"/>',
    breaker: '<rect x="12" y="29" width="46" height="6" rx="3" class="fg-fill"/><rect x="4" y="24" width="14" height="16" rx="3" class="fg-part"/><circle cx="11" cy="32" r="3" class="fg-fill"/>',
    cables: '<path d="M10 20 C10 50 54 14 54 44" class="ht-wr"/><path d="M18 20 C18 56 46 22 46 44" class="ht-wb"/><rect x="5" y="8" width="10" height="14" rx="2" class="ht-cr"/><rect x="13" y="8" width="10" height="14" rx="2" class="ht-cb"/><rect x="49" y="44" width="10" height="14" rx="2" class="ht-cr"/><rect x="41" y="44" width="10" height="14" rx="2" class="ht-cb"/>',
    torx: '<rect x="6" y="26" width="24" height="12" rx="5" class="fg-part"/><rect x="30" y="30" width="26" height="4" class="fg-fill"/><path d="M56 26 L60 32 L56 38" class="ht-ln2"/>',
    gloves: '<path d="M18 58 L18 30 Q18 22 22 22 L22 12 Q22 8 26 8 Q29 8 29 12 L29 22 L30 8 Q30 4 34 4 Q37 4 37 8 L37 22 L38 10 Q38 6 42 6 Q45 6 45 10 L45 34 L50 26 Q53 22 56 25 Q58 28 55 32 L46 50 L46 58 Z" class="fg-part"/>',
    gauge: '<circle cx="24" cy="30" r="16" class="fg-part"/><path d="M24 30 L32 20" class="ht-ln2"/><path d="M38 34 L58 46" class="ht-arm"/>',
    light: '<rect x="18" y="26" width="34" height="12" rx="3" class="fg-part"/><path d="M18 22 L8 16 L8 48 L18 42 Z" class="fg-glass"/><path d="M4 22 L0 18 M4 42 L0 46 M3 32 L-2 32" class="ht-ln2"/>',
    meter: '<rect x="14" y="4" width="36" height="56" rx="4" class="fg-part"/><rect x="20" y="10" width="24" height="14" class="fg-glass"/><circle cx="32" cy="38" r="8" class="fg-part"/><path d="M32 38 L36 33" class="ht-ln2"/>',
    charger: '<rect x="6" y="18" width="34" height="28" rx="4" class="fg-part"/><path d="M14 30 h18" class="ht-ln2"/><path d="M40 32 C52 32 50 50 60 50" class="ht-wb"/>',
    any: '<path d="M14 50 L36 28 M40 12 a10 10 0 1 0 12 12 l-6 -2 l-2 -6 Z" class="ht-arm"/>'
  };

  var CCK = "https://www.carcarekiosk.com/video/";
  window.V60_HOWTO_DATA = {
    tools: TOOLS,
    jobs: {
      "j-wheel": { steps: WHEEL,
        check: ["Firm, level ground for the jack.", "Under the cargo floor: a spare wheel or the tire sealing kit (spare p. 302, kit p. 320).", "A torque wrench that reaches 103 lb-ft (140 Nm)."],
        videos: [["Change a flat tire", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/tires_and_wheels/change_a_flat_tire", "2015 V60 T5 2.0 L"], ["Use your jack to raise the car", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/jack_up_car/use_your_jack_to_raise_your_car", "2015 V60 T5 2.0 L"]] },
      "j-jump": { steps: JUMP,
        check: ["Jumper cables, or a jump pack.", "Find your ground point first: the outer screw on top of the right-hand (passenger side) engine mount."],
        videos: [["Jump-start", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/battery/jump_start", "2015 V60 T5 2.0 L", "Check the ground point against Volvo's, p. 259."]] },
      "j-wipers": { steps: WIPERS,
        check: ["The new blades. The driver's blade is the longer one."],
        videos: [["Replace the front wiper blades", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/windshield_wiper_blade_front/replace_wiper_blades", "2015 V60 T5 2.0 L"], ["Replace the rear wiper blade", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/windshield_wiper_blade_rear/replace_wiper_blade", "2015 V60 T5 2.0 L"]] },
      "j-bulb": { steps: BULB,
        check: ["The right bulb: H11 for low beam, H9 for high beam.", "Gloves, so your fingers never touch the bulb glass.", "A T20 Torx driver for the cover screws."],
        videos: [["Headlight bulb", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/lights/headlight", "2015 V60 T5 2.0 L", "This page mentions xenon (HID) lights; Volvo says xenon bulbs are workshop only."]] },
      "j-cabin": { steps: CABIN,
        check: ["The new filter. Check the part number with Volvo parts before buying."],
        videos: [["Replace the cabin air filter", CCK + "2016_Volvo_V60_T5_2.0L_4_Cyl._Turbo/air_filter_cabin/replace", "2016 V60 T5 2.0 L"]] },
      "j-fuse": { steps: FUSE,
        check: ["A spare fuse of the same color and amperage as the one you are checking."],
        videos: [["Replace an engine bay fuse", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/fuse_engine/replace", "2015 V60 T5 2.0 L"], ["Replace an interior fuse", CCK + "2015_Volvo_V60_T5_2.0L_4_Cyl._Turbo/fuse_interior/replace", "2015 V60 T5 2.0 L"]] }
    }
  };
})();
