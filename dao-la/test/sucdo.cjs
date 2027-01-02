// Đo sức mạnh trang bị: hai đội y hệt nhau (cùng 3 con, cấp 16, tiến hoá), chỉ một bên cả đội đeo đủ bộ đồ 3 món.
// Đích: bậc 2 cấp 0 dưới 65%; bậc 5 cấp 12 dưới 80%; bậc cao hơn thắng rõ hơn bậc thấp.
// node test/sucdo.cjs [số trận mỗi mốc, mặc định 800] [cấp, mặc định 16]
const fs = require('fs'), vm = require('vm'), path = require('path');
const SRC = process.env.SRC ? path.resolve(process.env.SRC) + '/' : path.join(__dirname, '../src/');
const ctx = { console, Math };
vm.createContext(ctx);
let e = fs.readFileSync(SRC + 'engine.js', 'utf8').replace(/\b(this|b)\.(ghi|push)\(/g, '0&&$1.$2(');
vm.runInContext(
  '(function(){' +
  ['data', 'data2', 'data3', 'skills', 'van', 'van_lua', 'van_nuoc', 'van_co', 'van_dien', 'van_dat', 'van_gio', 'kit', 'kit26'].map(f => fs.readFileSync(SRC + f + '.js', 'utf8')).join('\n') +
  e + '\n' +
  fs.readFileSync(SRC + 'progress.js', 'utf8') +
  ';this.X={SPECIES,SP_IDS,SLOT,SETS,QUAL,LINE,GEAR_CAP,SUB_CAP,Battle,rngFrom,rollSub,mocGear,nangGear}}).call(this)',
  ctx
);
const X = ctx.X;
const { SPECIES, SP_IDS, SLOT, SETS, QUAL, Battle, rngFrom, rollSub, mocGear } = X;
const LON = SP_IDS.flatMap(i => SPECIES[i].mot ? [[i, 0]] : [[i, 1], [i, 2]]);
const BO_IDS = Object.keys(SETS), SLOTS = Object.keys(SLOT);
const N = Math.max(800, +process.argv[2] || 800), LV = +process.argv[3] || 16;

function taoBo(q, lv, r) {
  const bo = BO_IDS[Math.floor(r() * BO_IDS.length)];
  return SLOTS.map((o, idx) => {
    const mains = SLOT[o].mains, main = mains[Math.floor(r() * mains.length)];
    const g = { id: idx + 1, o, bo, q, lv, main, sub: [], m: 0 };
    for (let i = 1; i < q && g.sub.length < X.SUB_CAP; i++) {
      const s = rollSub(g, r);
      if (s) g.sub.push(s);
    }
    mocGear(g, r);
    return g;
  });
}

function bocDoi(r) {
  const o = [];
  while (o.length < 3) {
    const f = LON[Math.floor(r() * LON.length)];
    if (!o.some(x => x[0] === f[0])) o.push(f);
  }
  return o;
}

function dau(doi, gA, gB, seed) {
  const mk = (gs) => doi.map(([id, evo], i) => ({ id, lv: LV, evo, gears: gs ? gs[i] : [] }));
  const b = new Battle([mk(gA), mk(gB)], rngFrom(seed));
  let k = 0;
  while (b.next()) { b.auto(0); b.take(); if (++k > 900) return 0; }
  return b.over;
}

// Đo một mốc: bên đeo đồ (q, lv) đấu cùng đội không đồ (hoặc đeo q2, lv2), đổi trái phải đều nhau
function doMoc(q1, lv1, q2, lv2, hat) {
  const r = rngFrom(hat);
  let w = 0, tot = 0;
  for (let i = 0; i < N; i++) {
    const d = bocDoi(r);
    const g1 = [0, 1, 2].map(() => taoBo(q1, lv1, r));
    const g2 = q2 ? [0, 1, 2].map(() => taoBo(q2, lv2, r)) : null;
    const swap = i & 1;
    const k = dau(d, swap ? g2 : g1, swap ? g1 : g2, hat * 7919 + i * 31 + 7);
    if (k) { tot++; if (k === (swap ? 2 : 1)) w++; }
  }
  return { p: (w / Math.max(1, tot)) * 100, w, tot };
}

const maxQ = Math.max(...Object.keys(QUAL).map(Number));
const r2 = doMoc(2, 0, 0, 0, 101);
const r3 = doMoc(3, 6, 0, 0, 202);
const rMax = doMoc(maxQ, X.GEAR_CAP, 0, 0, 303);
const rCaoThap = doMoc(maxQ, 6, 2, 6, 404);
const rBacKe = doMoc(Math.min(maxQ, 4), 6, 2, 6, 505);

console.log(`Sức đồ (${N} trận/mốc, cấp ${LV}, maxQ=${maxQ}):`);
console.log(`  bậc 2 +0  vs trần: ${r2.p.toFixed(1)}% (đích < 65%)`);
console.log(`  bậc 3 +6  vs trần: ${r3.p.toFixed(1)}%`);
console.log(`  bậc ${maxQ} +${X.GEAR_CAP} vs trần: ${rMax.p.toFixed(1)}% (đích < 80%)`);
console.log(`  bậc ${maxQ} +6  vs bậc 2 +6: ${rCaoThap.p.toFixed(1)}% (đích > 55%)`);
console.log(`  bậc 4 +6  vs bậc 2 +6: ${rBacKe.p.toFixed(1)}% (đích > 53%)`);

let bad = 0;
if (r2.p >= 65) { console.log('HỎNG: bậc 2 +0 thắng quá 65% (' + r2.p.toFixed(1) + '%)'); bad++; }
if (rMax.p >= 80) { console.log('HỎNG: bậc ' + maxQ + ' +' + X.GEAR_CAP + ' thắng quá 80% (' + rMax.p.toFixed(1) + '%)'); bad++; }
if (rMax.p <= r3.p || r3.p <= r2.p) { console.log('HỎNG: bậc cao không thắng nhiều hơn bậc thấp'); bad++; }
if (rCaoThap.p <= 55) { console.log('HỎNG: bậc ' + maxQ + ' không hơn rõ bậc 2 (' + rCaoThap.p.toFixed(1) + '%)'); bad++; }
if (rBacKe.p <= 53) { console.log('HỎNG: bậc 4 không hơn rõ bậc 2 (' + rBacKe.p.toFixed(1) + '%)'); bad++; }
process.exit(bad ? 1 : 0);
