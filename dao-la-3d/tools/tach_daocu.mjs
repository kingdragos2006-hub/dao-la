// ===== Tách đạo cụ đất nặn từ lưới thú có sẵn trong luoi/*.js (theo bảng KICH-BAN.md) =====
// Chạy: node dao-la-3d/tools/tach_daocu.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MeshoptSimplifier as MS } from 'meshoptimizer';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const LUOI_DIR = path.resolve(DIR, '../luoi');
const { min, max, round } = Math;
const kep = (v, a, b) => v < a ? a : v > b ? b : v;

function docLuoi(id) {
  const txt = fs.readFileSync(path.join(LUOI_DIR, id + '.js'), 'utf8');
  const LUOI = {};
  new Function('LUOI', txt)(LUOI);
  return LUOI[id];
}

function boVun(V, T, minV = 20) {
  const n = V.length;
  const par = new Int32Array(n);
  for (let i = 0; i < n; i++) par[i] = i;
  const find = x => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
  const uni = (a, b) => { a = find(a); b = find(b); if (a !== b) par[a] = b; };
  for (let i = 0; i < T.length; i += 3) { uni(T[i], T[i + 1]); uni(T[i + 1], T[i + 2]); }
  const cnt = new Map();
  for (let i = 0; i < n; i++) { const r = find(i); cnt.set(r, (cnt.get(r) || 0) + 1); }
  const maxC = Math.max(0, ...cnt.values());
  const lim = Math.min(minV, Math.floor(maxC * .5));
  const map = new Int32Array(n).fill(-1);
  const V2 = [], T2 = [];
  for (let i = 0; i < T.length; i += 3) {
    const a = T[i], b = T[i + 1], c = T[i + 2];
    if ((cnt.get(find(a)) || 0) < lim) continue;
    for (const q of [a, b, c]) {
      if (map[q] < 0) { map[q] = V2.length; V2.push(V[q]); }
      T2.push(map[q]);
    }
  }
  return { V: V2, T: T2 };
}

function goiLuoi(id, V, T) {
  const n = V.length;
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const v of V) for (let i = 0; i < 3; i++) { lo[i] = min(lo[i], v[i]); hi[i] = max(hi[i], v[i]); }
  // đặt lại gốc toạ độ: X, Z về giữa, Y đáy về 0
  const cx = (lo[0] + hi[0]) / 2, cy = lo[1], cz = (lo[2] + hi[2]) / 2;
  for (const v of V) { v[0] -= cx; v[1] -= cy; v[2] -= cz; }
  const lo2 = [lo[0] - cx, 0, lo[2] - cz], hi2 = [hi[0] - cx, hi[1] - cy, hi[2] - cz];
  const s = max(hi2[0] - lo2[0], hi2[1] - lo2[1], hi2[2] - lo2[2]) || 1;
  const b = Buffer.alloc(n * 20);
  V.forEach((v, i) => {
    const o = i * 20;
    for (let j = 0; j < 3; j++) b.writeUInt16LE(kep(round((v[j] - lo2[j]) / s * 65535), 0, 65535), o + j * 2);
    b[o + 6] = v[15]; b[o + 7] = v[10];
    for (let j = 0; j < 3; j++) b.writeInt8(kep(v[3 + j], -127, 127), o + 8 + j);
    b[o + 11] = v[9];
    for (let j = 0; j < 3; j++) b[o + 12 + j] = v[6 + j];
    b[o + 15] = v[11];
    b[o + 16] = 0; b[o + 17] = 0; b[o + 18] = 0;
  });
  const to = n > 65535;
  const ib = Buffer.alloc(T.length * (to ? 4 : 2));
  T.forEach((t, i) => to ? ib.writeUInt32LE(t, i * 4) : ib.writeUInt16LE(t, i * 2));
  return {
    id, n, t: T.length / 3, to: to ? 1 : 0,
    lo: lo2.map(v => +v.toFixed(5)), hi: hi2.map(v => +v.toFixed(5)), s: +s.toFixed(6),
    xuong: [['goc', -1, 0, 0, 0]],
    diem: { cao: +(hi2[1]).toFixed(3), tam: [0, +(hi2[1] / 2).toFixed(3), 0], beo: +(max(hi2[0] - lo2[0], hi2[2] - lo2[2]) / 2).toFixed(3) },
    v: b.toString('base64'), i: ib.toString('base64'),
  };
}

async function tach(raId, nguonId, opts) {
  const g = docLuoi(nguonId);
  const vb = Buffer.from(g.v, 'base64'), ib = Buffer.from(g.i, 'base64');
  const boneNames = g.xuong.map(x => x[0]);
  const keepSet = new Set();
  if (opts.giu) {
    for (const bn of opts.giu) { const idx = boneNames.indexOf(bn); if (idx >= 0) keepSet.add(idx); }
  } else {
    const bo = new Set(opts.bo || []);
    bo.add('nham');
    boneNames.forEach((bn, idx) => { if (!bo.has(bn)) keepSet.add(idx); });
  }
  const n = g.n, m = g.t * 3;
  const keepV = new Uint8Array(n);
  const P = new Float32Array(n * 3), Vraw = new Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * 20;
    const x = vb.readUInt16LE(o) / 65535 * g.s + g.lo[0];
    const y = vb.readUInt16LE(o + 2) / 65535 * g.s + g.lo[1];
    const z = vb.readUInt16LE(o + 4) / 65535 * g.s + g.lo[2];
    const k1 = vb[o + 16], k2 = vb[o + 17], w2 = vb[o + 18];
    const kMain = w2 > 128 ? k2 : k1;
    if (keepSet.has(kMain) || (opts.ca && (keepSet.has(k1) || keepSet.has(k2)))) keepV[i] = 1;
    P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
    Vraw[i] = [x, y, z, vb.readInt8(o + 8), vb.readInt8(o + 9), vb.readInt8(o + 10), vb[o + 12], vb[o + 13], vb[o + 14], vb[o + 11], vb[o + 7], vb[o + 15], 0, 0, 0, vb[o + 6]];
  }
  const T0 = [], map0 = new Int32Array(n).fill(-1), V0 = [];
  for (let i = 0; i < m; i += 3) {
    const a = g.to ? ib.readUInt32LE(i * 4) : ib.readUInt16LE(i * 2);
    const b = g.to ? ib.readUInt32LE((i + 1) * 4) : ib.readUInt16LE((i + 1) * 2);
    const c = g.to ? ib.readUInt32LE((i + 2) * 4) : ib.readUInt16LE((i + 2) * 2);
    if (keepV[a] && keepV[b] && keepV[c]) {
      for (const q of [a, b, c]) {
        if (map0[q] < 0) { map0[q] = V0.length; V0.push(Vraw[q]); }
        T0.push(map0[q]);
      }
    }
  }
  if (!T0.length) throw new Error('Rỗng khi tách ' + raId + ' từ ' + nguonId);
  let { V, T } = boVun(V0, T0, 20);
  const targetT = opts.tam || 2200;
  if (T.length / 3 > targetT * 1.15) {
    const pArr = new Float32Array(V.length * 3);
    const atArr = new Float32Array(V.length * 4);
    for (let i = 0; i < V.length; i++) {
      pArr[i * 3] = V[i][0]; pArr[i * 3 + 1] = V[i][1]; pArr[i * 3 + 2] = V[i][2];
      atArr[i * 4] = V[i][3] / 127; atArr[i * 4 + 1] = V[i][4] / 127; atArr[i * 4 + 2] = V[i][5] / 127; atArr[i * 4 + 3] = V[i][9] / 255;
    }
    const [r] = MS.simplifyWithAttributes(new Uint32Array(T), pArr, 3, atArr, 4, [.06, .06, .06, .05], null, targetT * 3, 0.06, []);
    const map1 = new Int32Array(V.length).fill(-1), V1 = [], T1 = [];
    for (let i = 0; i < r.length; i++) {
      const q = r[i];
      if (map1[q] < 0) { map1[q] = V1.length; V1.push(V[q]); }
      T1.push(map1[q]);
    }
    V = V1; T = T1;
  }
  const out = goiLuoi(raId, V, T);
  fs.writeFileSync(path.join(LUOI_DIR, raId + '.js'), `LUOI[${JSON.stringify(raId)}] = ${JSON.stringify(out)};\n`);
  console.log(raId.padEnd(14), '<-', nguonId.padEnd(9), 'đỉnh', String(out.n).padStart(5), 'tam giác', String(out.t).padStart(5), 'KB', Math.round((out.v.length + out.i.length) / 1024));
}

const DS = [
  ['dc_trau',      'ngheo1', { bo: ['lasen', 'khoen'], tam: 4600 }],
  ['dc_luoicay',   'ngheo2', { giu: ['cay'], tam: 2000 }],
  ['dc_non',       'co1',    { giu: ['non', 'quaiT', 'quaiP'], tam: 2200 }],
  ['dc_ganh',      'co2',    { giu: ['ganh', 'thungT', 'thungP'], tam: 2400 }],
  ['dc_bia',       'rua',    { giu: ['bia'], tam: 1800 }],
  ['dc_bangvang',  'rua1',   { giu: ['bia'], tam: 1800 }],
  ['dc_thap',      'rua2',   { giu: ['bia', 'tang2', 'tang3'], tam: 2400 }],
  ['dc_trongdong', 'lac1',   { giu: ['trong', 'sao'], tam: 2200 }],
  ['dc_denlong',   'den2',   { bo: ['tayT', 'tayP', 'chanT', 'chanP'], tam: 2400 }],
  ['dc_maicheo',   'thung',  { giu: ['que'], tam: 1600 }],
  ['dc_thung',     'thung',  { giu: ['than'], tam: 2200 }],
  ['dc_caybeo',    'thung2', { giu: ['sao', 'treo', 'treo2'], tam: 2200 }],
  ['dc_but',       'muc1',   { giu: ['but', 'but2'], tam: 1800 }],
  ['dc_giaydo',    'muc1',   { giu: ['lienT'], tam: 1500 }],
  ['dc_vinuong',   'muc2',   { giu: ['gian'], tam: 2000 }],
  ['dc_mattroi',   'muc2',   { giu: ['nang'], tam: 1600 }],
  ['dc_chuoi',     'chuoi1', { giu: ['than', 'cuong'], tam: 1800 }],
  ['dc_kem',       'chuoi2', { giu: ['than', 'que'], tam: 1800 }],
  ['dc_laphuong',  'trau1',  { giu: ['canhT', 'canhP'], tam: 1800 }],
  ['dc_cotloa',    'loa1',   { giu: ['than', 'dau', 'mom', 'to'], tam: 2200 }],
  ['dc_banhkhuc',  'loa2',   { giu: ['banhT', 'banhP', 'banhS'], tam: 2000 }],
  ['dc_quatmo',    'mocau1', { giu: ['quatT'], tam: 1800 }],
  ['dc_aotoi',     'mocau2', { giu: ['non', 'ao1', 'ao2', 'ao3'], tam: 2400 }],
  ['dc_thot',      'coi',    { giu: ['thot', 'can'], tam: 1800 }],
  ['dc_chay',      'coi2',   { giu: ['chayT'], tam: 1600 }],
  ['dc_banhchung', 'chung',  { giu: ['than', 'no'], tam: 2000 }],
  ['dc_khoanh',    'chung2', { giu: ['than'], tam: 1800 }],
  ['dc_ao',        'phoi',   { giu: ['ao'], tam: 1800 }],
  ['dc_kep',       'phoi',   { giu: ['noT'], tam: 1400 }],
  ['dc_gau',       'gieng',  { giu: ['gau', 'day'], tam: 1800 }],
  ['dc_trang',     'gieng',  { giu: ['trang'], tam: 1600 }],
  ['dc_nutban',    'phich',  { giu: ['nut'], tam: 1400 }],
  ['dc_quevoi',    'voi',    { giu: ['que', 'voi'], tam: 1800 }],
  ['dc_tengiay',   'dieu2',  { giu: ['than', 'duoi'], tam: 2000 }],
  ['dc_rom',       'rom',    { giu: ['lop1', 'lop2', 'lop3', 'lop4', 'lop5'], tam: 2200 }],
  ['dc_ga',        'rom',    { giu: ['ga', 'gadau'], tam: 1800 }],
];

await MS.ready;
const CHON = process.argv.slice(2);
for (const [ra, ng, o] of DS) if (!CHON.length || CHON.includes(ra)) await tach(ra, ng, o);
console.log('Xong tách', DS.length, 'đạo cụ đất nặn.');
